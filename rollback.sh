#!/usr/bin/env bash
set -euo pipefail

REPO="/home/hai/portfolio-nguyen-duy-cuong"
TARGET="v2"
CONFIRM="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="${2:-}"
      shift 2
      ;;
    --confirm-restore)
      CONFIRM="true"
      shift
      ;;
    -h|--help)
      echo "Su dung: bash rollback.sh [--target v2|v1|original] [--confirm-restore]"
      exit 0
      ;;
    *)
      echo "Tham so khong hop le: $1" >&2
      exit 1
      ;;
  esac
done

case "$TARGET" in
  original)
    BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356"
    EXPECTED_HEAD="c44a7378f1ad15bfc3ed9605058d023e557e1e2a"
    TAG_NAME="backup-pre-upgrade-20261229-225356"
    ;;
  v1)
    BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211"
    EXPECTED_HEAD="53b5c39c3145fa74332e4d4f178d25a2aa239f17"
    TAG_NAME="checkpoint-v1-20261229-232211"
    ;;
  v2)
    BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426"
    EXPECTED_HEAD="cc2d033c25738b6042c81504a85ab9c3e03e7798"
    TAG_NAME="checkpoint-v2-20261229-234426"
    ;;
  *)
    echo "LOI: --target phai la 'v2', 'v1' hoac 'original'" >&2
    exit 1
    ;;
esac

if [[ ! -d "$REPO" || "$REPO" == "/" || ! -d "$BACKUP" || ! -r "$BACKUP" ]]; then
  echo "LOI: Duong dan khong hop le hoac khong doc duoc backup: $BACKUP" >&2
  exit 1
fi

ACTUAL_HEAD="$(git -C "$BACKUP" rev-parse HEAD)"
FILE_COUNT="$(find "$BACKUP" -type f | wc -l)"
SIZE_HR="$(du -sh "$BACKUP" | awk '{print $1}')"
TS="$(date +%Y%m%d-%H%M%S)"
SAVED_CUR="${REPO}-before-rollback-${TS}"

echo "=== KE HOACH ROLLBACK ($TARGET) ==="
echo "Repository hien tai : $REPO"
echo "Backup nguon        : $BACKUP"
echo "Backup Git HEAD     : $ACTUAL_HEAD (ky vong: $EXPECTED_HEAD)"
echo "Git tag phuc hoi    : $TAG_NAME"
echo "So tep trong backup : $FILE_COUNT"
echo "Dung luong backup   : $SIZE_HR"
echo

[[ "$ACTUAL_HEAD" == "$EXPECTED_HEAD" ]] || { echo "CANH BAO: HEAD khac ky vong!" >&2; exit 2; }

if [[ "$CONFIRM" != "true" ]]; then
  echo "[DRY-RUN] Khong co thay doi nao duoc thuc hien."
  echo "Neu chay voi --target $TARGET --confirm-restore:"
  echo "  1. Doi ten $REPO -> $SAVED_CUR"
  echo "  2. Khoi phuc tu $BACKUP/ bang rsync -aHAX --numeric-ids"
  echo "  3. Xac minh so tep va Git HEAD (khong tu dong push)."
  exit 0
fi

mv "$REPO" "$SAVED_CUR"
mkdir -p "$REPO"
rsync -aHAX --numeric-ids "$BACKUP/" "$REPO/"
echo "=== HOAN TAT KHOI PHUC ($TARGET) ==="
echo "Ban truoc rollback: $SAVED_CUR"
echo "So tep: $(find "$REPO" -type f | wc -l) / $FILE_COUNT"
echo "Git HEAD: $(git -C "$REPO" rev-parse HEAD)"
