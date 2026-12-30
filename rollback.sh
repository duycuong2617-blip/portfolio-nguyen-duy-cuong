#!/usr/bin/env bash
set -euo pipefail

REPO="/home/hai/portfolio-nguyen-duy-cuong"
TARGET="v5"
CONFIRM="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) TARGET="${2:-}"; shift 2 ;;
    --confirm-restore) CONFIRM="true"; shift ;;
    -h|--help) echo "Su dung: bash rollback.sh [--target v5|v3|v2|v1|original] [--confirm-restore]"; exit 0 ;;
    *) echo "Tham so khong hop le: $1" >&2; exit 1 ;;
  esac
done

case "$TARGET" in
  original) BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356"; EXPECTED="c44a7378f1ad15bfc3ed9605058d023e557e1e2a"; TAG="backup-pre-upgrade-20261229-225356" ;;
  v1) BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211"; EXPECTED="53b5c39c3145fa74332e4d4f178d25a2aa239f17"; TAG="checkpoint-v1-20261229-232211" ;;
  v2) BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426"; EXPECTED="cc2d033c25738b6042c81504a85ab9c3e03e7798"; TAG="checkpoint-v2-20261229-234426" ;;
  v3) BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v3-20261230-075304"; EXPECTED="65b45f1c21d79034e5d036db82ecd5cfa101a1d5"; TAG="checkpoint-v3-20261230-075304" ;;
  v5) BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v5-20261230-075725"; EXPECTED="65b45f1c21d79034e5d036db82ecd5cfa101a1d5"; TAG="checkpoint-v5-20261230-075725 (15c217b)" ;;
  *) echo "LOI: --target phai la v5|v3|v2|v1|original" >&2; exit 1 ;;
esac

[[ -d "$BACKUP" && -r "$BACKUP" ]] || { echo "LOI: Khong doc duoc backup: $BACKUP" >&2; exit 1; }
ACTUAL="$(git -C "$BACKUP" rev-parse HEAD)"
[[ "$ACTUAL" == "$EXPECTED" ]] || { echo "CANH BAO: HEAD khac ky vong! ($ACTUAL != $EXPECTED)" >&2; exit 2; }
COUNT="$(find "$BACKUP" -type f | wc -l)"
SIZE="$(du -sh "$BACKUP" | awk '{print $1}')"
SAVED="${REPO}-before-rollback-$(date +%Y%m%d-%H%M%S)"

echo "=== KE HOACH ROLLBACK ($TARGET) ==="
echo "Backup : $BACKUP ($COUNT tep, $SIZE)"
echo "Commit : $ACTUAL (tag: $TAG)"
if [[ "$CONFIRM" != "true" ]]; then
  echo "[DRY-RUN] Khong co thay doi nao duoc thuc hien."
  exit 0
fi
mv "$REPO" "$SAVED"
mkdir -p "$REPO"
rsync -aHAX --numeric-ids "$BACKUP/" "$REPO/"
echo "Da khoi phuc $TARGET. Ban cu luu tai: $SAVED"
