#!/usr/bin/env bash
set -euo pipefail

REPO="/home/hai/portfolio-nguyen-duy-cuong"
TARGET="v1"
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
      echo "Su dung: bash rollback.sh [--target v1|original] [--confirm-restore]"
      echo "Mac dinh chi chay dry-run (khong thay doi tep nao)."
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
  *)
    echo "LOI: --target phai la 'v1' hoac 'original' (nhan duoc: $TARGET)" >&2
    exit 1
    ;;
esac

if [[ ! -d "$REPO" || "$REPO" == "/" ]]; then
  echo "LOI: Duong dan repository khong hop le: $REPO" >&2
  exit 1
fi
if [[ ! -d "$BACKUP" || ! -r "$BACKUP" ]]; then
  echo "LOI: Khong tim thay hoac khong doc duoc backup: $BACKUP" >&2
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

if [[ "$ACTUAL_HEAD" != "$EXPECTED_HEAD" ]]; then
  echo "CANH BAO: HEAD backup khac ky vong! Huy thao tac." >&2
  exit 2
fi

if [[ "$CONFIRM" != "true" ]]; then
  echo "[DRY-RUN] Khong co thay doi nao duoc thuc hien."
  echo "Neu chay voi --target $TARGET --confirm-restore, script se:"
  echo "  1. Doi ten $REPO -> $SAVED_CUR (bao toan ban hien tai, khong xoa)."
  echo "  2. Sao chep nguyen trang tu $BACKUP/ -> $REPO/ bang rsync -aHAX --numeric-ids."
  echo "  3. Xac minh so tep va HEAD sau khoi phuc."
  echo "  4. Khong tu dong git push hay thay doi remote."
  exit 0
fi

mv "$REPO" "$SAVED_CUR"
mkdir -p "$REPO"
rsync -aHAX --numeric-ids "$BACKUP/" "$REPO/"

RESTORED_COUNT="$(find "$REPO" -type f | wc -l)"
RESTORED_HEAD="$(git -C "$REPO" rev-parse HEAD)"

echo "=== HOAN TAT KHOI PHUC ($TARGET) ==="
echo "Ban truoc rollback da luu tai: $SAVED_CUR"
echo "So tep khoi phuc: $RESTORED_COUNT / $FILE_COUNT"
echo "Git HEAD sau khoi phuc: $RESTORED_HEAD"
echo "Khong thuc hien git push. Hay kiem tra truoc khi thao tac remote."
