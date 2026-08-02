#!/usr/bin/env bash
# FormSystem 環境構築スクリプト (Linux)
#
# 実行:
#   chmod +x scripts/linux/setup.sh
#   ./scripts/linux/setup.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$ROOT_DIR"

RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'
YELLOW='\033[1;33m'; WHITE='\033[1;37m'; GRAY='\033[0;37m'; RESET='\033[0m'

header()  { echo -e "\n${CYAN}$( printf '=%.0s' {1..64} )${RESET}"; echo -e "${WHITE}  $1${RESET}"; echo -e "${CYAN}$( printf '=%.0s' {1..64} )${RESET}\n"; }
section() { echo -e "\n${CYAN}  [$1]${RESET}"; echo -e "${GRAY}  $( printf -- '-%.0s' {1..48} )${RESET}"; }
ok()      { echo -e "${GREEN}    [OK]   $1${RESET}"; }
skip()    { echo -e "${YELLOW}    [SKIP] $1${RESET}"; }
info()    { echo -e "${GRAY}    [INFO] $1${RESET}"; }
fail()    { echo -e "\n${RED}    [ERROR] $1${RESET}\n"; exit 1; }

header "WEBフォーム生成システム  環境構築"

# ── STEP 1: 前提確認 ──────────────────────────────────────────────────
section "STEP 1: 前提条件の確認"

NODE_VER=$(node --version 2>/dev/null || true)
if [[ -z "$NODE_VER" ]]; then
  fail "Node.js が見つかりません。https://nodejs.org/ からインストールしてください。"
fi
NODE_MAJOR=$(echo "$NODE_VER" | sed 's/^v\([0-9]*\).*/\1/')
if (( NODE_MAJOR < 22 )); then
  fail "Node.js 22.5 以上が必要です（node:sqlite が必要）。現在: $NODE_VER"
fi
ok "Node.js $NODE_VER"

NPM_VER=$(npm --version 2>/dev/null || true)
[[ -z "$NPM_VER" ]] && fail "npm が見つかりません。Node.js を再インストールしてください。"
ok "npm v$NPM_VER"

# ── STEP 2: npm install ───────────────────────────────────────────────
section "STEP 2: パッケージのインストール"

if [[ -d "node_modules" ]]; then
  skip "node_modules は既に存在します"
  info "パッケージは同梱済みのため npm install は不要です"
else
  info "npm install を実行中…"
  npm install || fail "npm install に失敗しました。ネットワーク接続と Node.js バージョンを確認してください。"
fi
ok "パッケージインストール完了"

# ── STEP 3: .env 作成 ─────────────────────────────────────────────────
section "STEP 3: 環境変数ファイルの設定"

[[ -f ".env.example" ]] || fail ".env.example が見つかりません。"

if [[ ! -f ".env" ]]; then
  cp .env.example .env
  ok ".env を .env.example からコピーしました"

  # SESSION_SECRET を生成（openssl または /dev/urandom）
  if command -v openssl &>/dev/null; then
    SECRET=$(openssl rand -base64 32 | tr '+/' '-_' | tr -d '=')
  else
    SECRET=$(head -c 32 /dev/urandom | base64 | tr '+/' '-_' | tr -d '=' | head -c 43)
  fi
  sed -i "s|^SESSION_SECRET=.*|SESSION_SECRET=${SECRET}|" .env
  ok "SESSION_SECRET を自動生成して .env に書き込みました"
  echo -e "${GRAY}    生成値: ${SECRET:0:8}…（先頭8文字のみ表示）${RESET}"
else
  skip ".env はすでに存在します（上書きしません）"
  if grep -q 'SESSION_SECRET=replace-with' .env 2>/dev/null; then
    echo -e "${YELLOW}    [WARNING] SESSION_SECRET が初期値のままです。.env を編集してください。${RESET}"
  fi
fi

# ── STEP 4: data ディレクトリ作成 ─────────────────────────────────────
section "STEP 4: データディレクトリの準備"

if [[ ! -d "data" ]]; then
  mkdir -p data
  ok "data/ ディレクトリを作成しました"
else
  skip "data/ はすでに存在します"
fi

if [[ -f ".gitignore" ]] && ! grep -q 'data/\*\.db' .gitignore; then
  printf '\ndata/*.db\ndata/backups/\n' >> .gitignore
  ok ".gitignore に data/*.db を追記しました"
fi

# ── STEP 5: DB マイグレーション確認 ────────────────────────────────────
section "STEP 5: データベースマイグレーションの確認"

if [[ ! -d "drizzle/migrations" ]]; then
  fail "drizzle/migrations が見つかりません。リリース ZIP が不完全か壊れています。開発環境（src/ を含む）で npm run db:generate を実行し、drizzle/migrations を含めて ZIP を作り直してください。"
else
  ok "drizzle/migrations を確認しました（マイグレーション適用は次のステップで実行されます）"
fi

# ── STEP 6: 初期管理者ユーザー作成 ────────────────────────────────────
section "STEP 6: 初期管理者ユーザーの作成"

echo ""
echo -e "${WHITE}  システムの管理者アカウントを設定します。${RESET}"
echo ""

# ユーザーID 入力
while true; do
  read -rp "  管理者ユーザーID: " ADMIN_USER
  ADMIN_USER="${ADMIN_USER// /}"
  if [[ -z "$ADMIN_USER" ]]; then
    echo -e "${YELLOW}    ユーザーIDを入力してください${RESET}"
  elif [[ ! "$ADMIN_USER" =~ ^[a-zA-Z0-9_-]+$ ]]; then
    echo -e "${YELLOW}    半角英数字・アンダースコア・ハイフンのみ使用できます${RESET}"
  else
    break
  fi
done

# パスワード入力（マスクあり・確認あり）
while true; do
  read -rsp "  パスワード（8文字以上）: " ADMIN_PASS; echo ""
  if (( ${#ADMIN_PASS} < 8 )); then
    echo -e "${YELLOW}    パスワードは8文字以上にしてください${RESET}"
    continue
  fi
  read -rsp "  パスワード（確認）: " ADMIN_PASS2; echo ""
  if [[ "$ADMIN_PASS" != "$ADMIN_PASS2" ]]; then
    echo -e "${YELLOW}    パスワードが一致しません。再入力してください${RESET}"
  else
    break
  fi
done

echo ""
info "npm run seed を実行中…"
SEED_PASS="$ADMIN_PASS" npm run seed -- "$ADMIN_USER" \
  || fail "管理者ユーザーの作成に失敗しました。ユーザーID「${ADMIN_USER}」が既に存在する可能性があります。"
ok "管理者ユーザー「${ADMIN_USER}」を作成しました"

# ── 完了 ──────────────────────────────────────────────────────────────
echo ""
echo -e "${GREEN}$( printf '=%.0s' {1..64} )${RESET}"
echo -e "${GREEN}  セットアップ完了！${RESET}"
echo -e "${GREEN}$( printf '=%.0s' {1..64} )${RESET}"
echo ""
if [[ -d "src" ]]; then
  echo -e "${WHITE}  ▶ 開発サーバーの起動:${RESET}   npm run dev"
  echo -e "${WHITE}  ▶ ブラウザでアクセス:${RESET}   http://localhost:5173"
  echo -e "${WHITE}  ▶ 本番ビルド:${RESET}           npm run build  →  node build"
else
  echo -e "${WHITE}  ▶ サーバーの起動:${RESET}       ./scripts/linux/start.sh"
fi
echo ""
echo -e "${WHITE}  ▶ ログイン情報:${RESET}"
echo -e "      ユーザーID : ${ADMIN_USER}"
echo -e "      パスワード : （設定したもの）"
echo ""
