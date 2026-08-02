#!/usr/bin/env bash
# FormSystem 起動スクリプト (Linux)
#
# 使い方:
#   ./scripts/linux/start.sh           対話メニュー
#   ./scripts/linux/start.sh 1         開発モード
#   ./scripts/linux/start.sh 2         本番（リビルド）
#   ./scripts/linux/start.sh 3         本番（既存ビルド使用）

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$ROOT_DIR"

# ── カラー出力 ────────────────────────────────────────────────────────
RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'
YELLOW='\033[1;33m'; WHITE='\033[1;37m'; RESET='\033[0m'

info()  { echo -e "${CYAN}  [..] $1${RESET}"; }
ok()    { echo -e "${GREEN}  [OK] $1${RESET}"; }
warn()  { echo -e "${YELLOW}  [!]  $1${RESET}"; }
fail()  { echo -e "${RED}  [ERROR] $1${RESET}"; exit 1; }
header(){ echo -e "\n${CYAN}$( printf '=%.0s' {1..60} )${RESET}"; echo -e "${WHITE}  $1${RESET}"; echo -e "${CYAN}$( printf '=%.0s' {1..60} )${RESET}\n"; }

header "FormSystem Startup"

# ── 前提確認 ──────────────────────────────────────────────────────────
[[ -f ".env"        ]] || fail "Setup not complete. Run scripts/linux/setup.sh first."
[[ -d "node_modules"]] || fail "node_modules not found. Run scripts/linux/setup.sh first."
[[ -d "data"        ]] || fail "data/ folder not found. Run scripts/linux/setup.sh first."
ok "Prerequisites OK"

# ── .env 読み込み ────────────────────────────────────────────────────
set -o allexport
# shellcheck disable=SC1091
source .env 2>/dev/null || true
set +o allexport

# ── ポート決定（.env PORT → DB system_settings → 3000）──────────────
if [[ -z "${PORT:-}" ]]; then
  DB_PATH="${DATABASE_URL:-./data/app.db}"
  DB_PORT=$(node --input-type=module <<'EOF' 2>/dev/null || true
import { DatabaseSync } from 'node:sqlite';
try {
  const db = new DatabaseSync(process.env.DATABASE_URL || './data/app.db');
  const r = db.prepare("SELECT value FROM system_settings WHERE key='port'").get();
  db.close();
  if (r?.value) process.stdout.write(String(r.value));
} catch {}
EOF
  )
  if [[ -n "$DB_PORT" && "$DB_PORT" =~ ^[0-9]+$ ]]; then
    export PORT="$DB_PORT"
    info "Port: $PORT  (from DB system_settings)"
  else
    export PORT="3000"
    info "Port: $PORT  (default)"
  fi
else
  info "Port: $PORT  (from .env)"
fi

# ── LAN IP 取得 ──────────────────────────────────────────────────────
LAN_IP=$(ip -4 addr show scope global 2>/dev/null \
  | grep -oP '(?<=inet )\d+\.\d+\.\d+\.\d+' \
  | grep -v '^169\.254\.' | head -1 || hostname -I 2>/dev/null | awk '{print $1}' || echo "")

if [[ -z "${ORIGIN:-}" ]]; then
  [[ -n "$LAN_IP" ]] && export ORIGIN="http://${LAN_IP}:${PORT}"
fi

echo ""
echo -e "${WHITE}  Access URL:${RESET}"
echo -e "${CYAN}    Local  : http://localhost:${PORT}${RESET}"
[[ -n "${LAN_IP:-}" ]] && echo -e "${CYAN}    Network: http://${LAN_IP}:${PORT}${RESET}"
echo ""

# ── モード選択 ────────────────────────────────────────────────────────
MODE="${1:-}"
HAS_SRC=$( [[ -d "src" ]] && echo "yes" || echo "no" )

if [[ -z "$MODE" ]]; then
  if [[ "$HAS_SRC" == "no" ]]; then
    info "リリースモード — 既存ビルドで起動"
    MODE="3"
  else
    echo -e "${WHITE}  起動モードを選択:${RESET}"
    echo -e "${CYAN}    [1] 開発モード    (npm run dev)     ホットリロード${RESET}"
    echo -e "${CYAN}    [2] 本番モード    (リビルド + 起動)  ソース変更を反映${RESET}"
    echo -e "${CYAN}    [3] 本番高速起動  (既存ビルド使用)${RESET}"
    echo ""
    while true; do
      read -rp "  入力 [1/2/3]: " MODE
      [[ "$MODE" =~ ^[123]$ ]] && break
    done
  fi
fi

# モード 1/2 はソース必須
if [[ "$MODE" =~ ^[12]$ && "$HAS_SRC" == "no" ]]; then
  warn "モード $MODE はソースコード (src/) が必要です。モード 3 に切り替えます。"
  MODE="3"
fi
info "Mode: $MODE"
echo ""

case "$MODE" in
  1)
    info "開発サーバー起動中 (Ctrl+C で停止)"
    npm run dev
    ;;
  2)
    if [[ -d "build" ]]; then
      info "旧ビルドを削除中..."
      rm -rf build
      ok "旧ビルド削除完了"
    fi
    info "ビルド中..."
    npm run build
    ok "ビルド完了"
    info "本番サーバー起動中 (Ctrl+C で停止)"
    node build
    ;;
  3)
    if [[ ! -d "build" ]]; then
      warn "ビルドが見つかりません。ビルドを実行します..."
      npm run build
      ok "ビルド完了"
    else
      info "既存ビルドを使用"
    fi
    info "本番サーバー起動中 (Ctrl+C で停止)"
    node build
    ;;
  *)
    fail "不明なモード: $MODE"
    ;;
esac
