#!/usr/bin/env bash
# FormSystem systemd サービス管理スクリプト (Linux)
#
# 使い方:
#   ./scripts/linux/service.sh                対話メニュー
#   ./scripts/linux/service.sh install        インストール＋起動
#   ./scripts/linux/service.sh uninstall      削除
#   ./scripts/linux/service.sh start          起動
#   ./scripts/linux/service.sh stop           停止
#   ./scripts/linux/service.sh restart        再起動
#   ./scripts/linux/service.sh status         状態確認＋ログ

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$ROOT_DIR"

RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'
YELLOW='\033[1;33m'; WHITE='\033[1;37m'; GRAY='\033[0;37m'; RESET='\033[0m'

SERVICE_NAME="form-system"
UNIT_FILE="/etc/systemd/system/${SERVICE_NAME}.service"
LOG_DIR="${ROOT_DIR}/logs"

header()  { echo -e "\n${CYAN}$( printf '=%.0s' {1..60} )${RESET}"; echo -e "${WHITE}  $1${RESET}"; echo -e "${CYAN}$( printf '=%.0s' {1..60} )${RESET}\n"; }
ok()      { echo -e "${GREEN}  [OK] $1${RESET}"; }
info()    { echo -e "${CYAN}  [..] $1${RESET}"; }
warn()    { echo -e "${YELLOW}  [!]  $1${RESET}"; }
fail()    { echo -e "${RED}  [ERROR] $1${RESET}"; exit 1; }

require_root() {
  [[ $EUID -eq 0 ]] || fail "このコマンドは root 権限が必要です。sudo で実行してください。"
}

# ── install ──────────────────────────────────────────────────────────
do_install() {
  require_root
  header "Install Service"

  [[ -f ".env"         ]] || fail "Setup not complete. Run scripts/linux/setup.sh first."
  [[ -d "node_modules" ]] || fail "node_modules not found."
  [[ -d "data"         ]] || fail "data/ not found."

  # ビルド
  if [[ ! -f "build/index.js" ]]; then
    info "ビルド中..."
    npm run build
    ok "ビルド完了"
  else
    info "既存ビルドを使用"
  fi

  NODE_PATH=$(command -v node)
  USER_NAME="${SUDO_USER:-$(whoami)}"

  # ポート決定
  PORT_VAL=$(grep -oP '^PORT=\K.*' .env 2>/dev/null || echo "3000")
  [[ -z "$PORT_VAL" ]] && PORT_VAL="3000"

  # LAN IP
  LAN_IP=$(ip -4 addr show scope global 2>/dev/null \
    | grep -oP '(?<=inet )\d+\.\d+\.\d+\.\d+' \
    | grep -v '^169\.254\.' | head -1 || echo "")
  ORIGIN_VAL=$(grep -oP '^ORIGIN=\K.*' .env 2>/dev/null || echo "")
  if [[ -z "$ORIGIN_VAL" && -n "$LAN_IP" ]]; then
    ORIGIN_VAL="http://${LAN_IP}:${PORT_VAL}"
  fi

  mkdir -p "$LOG_DIR"

  # unit ファイル生成
  cat > "$UNIT_FILE" <<EOF
[Unit]
Description=FormSystem Web Application
After=network.target

[Service]
Type=simple
User=${USER_NAME}
WorkingDirectory=${ROOT_DIR}
ExecStart=${NODE_PATH} build
Restart=always
RestartSec=5
StandardOutput=append:${LOG_DIR}/service-stdout.log
StandardError=append:${LOG_DIR}/service-stderr.log
EnvironmentFile=${ROOT_DIR}/.env
Environment=NODE_ENV=production
Environment=PORT=${PORT_VAL}
${ORIGIN_VAL:+Environment=ORIGIN=${ORIGIN_VAL}}

[Install]
WantedBy=multi-user.target
EOF

  systemctl daemon-reload
  systemctl enable "$SERVICE_NAME"
  systemctl start  "$SERVICE_NAME"

  ok "サービス登録完了"
  echo ""
  echo -e "${WHITE}  Access URLs:${RESET}"
  echo -e "${CYAN}    http://localhost:${PORT_VAL}${RESET}"
  [[ -n "$LAN_IP" ]] && echo -e "${CYAN}    http://${LAN_IP}:${PORT_VAL}${RESET}"
  echo ""
  echo -e "${GRAY}  次回起動時に自動起動します。${RESET}"
  echo -e "${GRAY}  停止: sudo ./scripts/linux/service.sh stop${RESET}"
}

# ── uninstall ────────────────────────────────────────────────────────
do_uninstall() {
  require_root
  header "Uninstall Service"
  systemctl stop    "$SERVICE_NAME" 2>/dev/null || true
  systemctl disable "$SERVICE_NAME" 2>/dev/null || true
  [[ -f "$UNIT_FILE" ]] && rm "$UNIT_FILE"
  systemctl daemon-reload
  ok "サービスを削除しました"
}

# ── start / stop / restart ───────────────────────────────────────────
do_start()   { require_root; systemctl start   "$SERVICE_NAME"; ok "Started"; }
do_stop()    { require_root; systemctl stop    "$SERVICE_NAME"; ok "Stopped"; }
do_restart() { require_root; systemctl restart "$SERVICE_NAME"; ok "Restarted"; }

# ── status ───────────────────────────────────────────────────────────
do_status() {
  header "Status"
  systemctl status "$SERVICE_NAME" --no-pager 2>/dev/null || echo "  Not installed."
  echo ""
  STDOUT_LOG="${LOG_DIR}/service-stdout.log"
  STDERR_LOG="${LOG_DIR}/service-stderr.log"
  if [[ -f "$STDOUT_LOG" ]]; then
    echo -e "${GRAY}  stdout (last 20 lines):${RESET}"
    tail -20 "$STDOUT_LOG" | sed 's/^/  | /'
    echo ""
  fi
  if [[ -f "$STDERR_LOG" ]]; then
    ERRLINES=$(tail -10 "$STDERR_LOG" | grep -v '^\s*$' || true)
    if [[ -n "$ERRLINES" ]]; then
      echo -e "${YELLOW}  stderr (last 10 lines):${RESET}"
      echo "$ERRLINES" | sed 's/^/  | /'
      echo ""
    fi
  fi
}

# ── メニュー ─────────────────────────────────────────────────────────
ACTION="${1:-}"

header "FormSystem Service Manager"

if [[ -z "$ACTION" ]]; then
  echo -e "${CYAN}  [1] install    サービスをインストール（ビルド＋登録＋自動起動）${RESET}"
  echo -e "${CYAN}  [2] uninstall  サービスを削除${RESET}"
  echo -e "${CYAN}  [3] start      起動${RESET}"
  echo -e "${CYAN}  [4] stop       停止${RESET}"
  echo -e "${CYAN}  [5] restart    再起動${RESET}"
  echo -e "${CYAN}  [6] status     状態確認＋ログ${RESET}"
  echo ""
  read -rp "  入力 [1-6]: " CHOICE
  case "$CHOICE" in
    1) ACTION="install"   ;;
    2) ACTION="uninstall" ;;
    3) ACTION="start"     ;;
    4) ACTION="stop"      ;;
    5) ACTION="restart"   ;;
    6) ACTION="status"    ;;
    *) fail "不明な選択: $CHOICE" ;;
  esac
fi

case "$ACTION" in
  install)   do_install   ;;
  uninstall) do_uninstall ;;
  start)     do_start     ;;
  stop)      do_stop      ;;
  restart)   do_restart   ;;
  status)    do_status    ;;
  *)         fail "不明なアクション: $ACTION" ;;
esac
