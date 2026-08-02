#!/usr/bin/env bash
# プロジェクト全体を tar.gz 圧縮します（フルバックアップ）
#
# 実行: ./scripts/linux/create-backup.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$ROOT_DIR"

CYAN='\033[0;36m'; GREEN='\033[0;32m'; GRAY='\033[0;37m'; RESET='\033[0m'

DATE=$(date '+%Y%m%d-%H%M')
ARCHIVE="FormSystem-full-${DATE}.tar.gz"

echo ""
echo -e "${CYAN}  フルバックアップ作成: ${ARCHIVE}${RESET}"
echo -e "${GRAY}  対象: ${ROOT_DIR}${RESET}"
echo -e "${GRAY}  除外: *.tar.gz, .claude/, logs/${RESET}"
echo ""

tar -czf "${ROOT_DIR}/${ARCHIVE}" \
  --exclude='./*.tar.gz' \
  --exclude='./.claude' \
  --exclude='./logs' \
  -C "$(dirname "$ROOT_DIR")" \
  "$(basename "$ROOT_DIR")"

SIZE=$(du -sh "${ROOT_DIR}/${ARCHIVE}" | cut -f1)
echo -e "${GREEN}  完了: ${ROOT_DIR}/${ARCHIVE}  (${SIZE})${RESET}"
echo ""
