#!/usr/bin/env bash
# 最小実行環境を tar.gz 圧縮します
# ソースコード・開発ファイルを除いた実行に必要なファイルのみを含みます
#
# 実行: ./scripts/linux/create-release.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$ROOT_DIR"

CYAN='\033[0;36m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; GRAY='\033[0;37m'; RESET='\033[0m'

DATE=$(date '+%Y%m%d')
ARCHIVE="FormSystem-${DATE}.tar.gz"

# ── ビルド確認 ────────────────────────────────────────────────────────
if [[ ! -f "build/index.js" ]]; then
  echo -e "${YELLOW}  [WARN] build/ が見つかりません。ビルドを実行します...${RESET}"
  npm run build || { echo -e "\033[0;31m  [ERROR] ビルドに失敗しました。${RESET}"; exit 1; }
fi

# ── 含めるアイテム ────────────────────────────────────────────────────
INCLUDES=(
  build
  node_modules
  polyfills
  drizzle
  drizzle.config.ts
  tsconfig.json
  scripts
  tools
  操作説明書
  環境構築.md
  package.json
  package-lock.json
  .env.example
)

echo ""
echo -e "${CYAN}  リリース ZIP 作成: ${ARCHIVE}${RESET}"
echo ""

# data/ プレースホルダー込みで一時ディレクトリを作成して tar
TMPDIR=$(mktemp -d)
trap 'rm -rf "$TMPDIR"' EXIT

mkdir -p "${TMPDIR}/FormSystem/data"
touch "${TMPDIR}/FormSystem/data/.gitkeep"

for ITEM in "${INCLUDES[@]}"; do
  SRC="${ROOT_DIR}/${ITEM}"
  if [[ -e "$SRC" ]]; then
    cp -a "$SRC" "${TMPDIR}/FormSystem/"
    echo -e "${GREEN}  [+] ${ITEM}${RESET}"
  else
    echo -e "${GRAY}  [SKIP] ${ITEM} (見つかりません)${RESET}"
  fi
done

tar -czf "${ROOT_DIR}/${ARCHIVE}" -C "$TMPDIR" FormSystem

SIZE=$(du -sh "${ROOT_DIR}/${ARCHIVE}" | cut -f1)
echo ""
echo -e "${CYAN}  完了: ${ROOT_DIR}/${ARCHIVE}  (${SIZE})${RESET}"
echo ""
echo "  展開後の初回セットアップ:"
echo "    1. FormSystem/ フォルダを任意の場所に配置"
echo "    2. .env.example を .env にコピーして編集"
echo "    3. ./scripts/linux/setup.sh を実行（DB初期化・管理者作成）"
echo "    4. ./scripts/linux/start.sh を実行"
echo ""
