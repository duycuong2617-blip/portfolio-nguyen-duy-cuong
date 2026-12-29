#!/usr/bin/env bash
set -euo pipefail

REPO="/home/hai/portfolio-nguyen-duy-cuong"
BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356"
EXPECTED_TAG="backup-pre-upgrade-20261229-225356"
EXPECTED_COMMIT="c44a7378f1ad15bfc3ed9605058d023e557e1e2a"
MODE="dry-run"

if [[ "${1:-}" == "--confirm-restore" ]]; then
  MODE="restore"
elif [[ -n "${1:-}" && "${1:-}" != "--dry-run" ]]; then
  echo "Tham so khong hop le: $1"
  echo "Cach dung: bash rollback.sh [--dry-run | --confirm-restore]"
  exit 2
fi

# Validate paths
if [[ ! -d "$BACKUP" || ! -r "$BACKUP" ]]; then
  echo "LOI: Khong tim thay hoac khong doc duoc thu muc backup: $BACKUP"
  exit 1
fi
if [[ ! -d "$BACKUP/.git" ]]; then
  echo "LOI: Thu muc backup thieu .git: $BACKUP/.git"
  exit 1
fi
if [[ ! -e "$REPO" ]]; then
  echo "CANH BAO: Thu muc repo hien tai khong ton tai: $REPO"
fi

BACKUP_HEAD="$(git -C "$BACKUP" rev-parse HEAD)"
echo "=== KE HOACH ROLLBACK ($MODE) ==="
echo "Repository hien tai : $REPO"
echo "Backup nguon        : $BACKUP"
echo "Backup Git HEAD     : $BACKUP_HEAD (ky vong: $EXPECTED_COMMIT)"
echo "Git tag phuc hoi    : $EXPECTED_TAG"
echo "So tep trong backup : $(find "$BACKUP" -type f | wc -l)"
echo "Dung luong backup   : $(du -sh "$BACKUP" | awk '{print $1}')"
echo ""

if [[ "$BACKUP_HEAD" != "$EXPECTED_COMMIT" ]]; then
  echo "LOI: Commit HEAD cua backup khong khop ky vong!"
  exit 1
fi

for req in 2.docx 3.docx 4.docx 5.pdf 6.pdf index.html styles.css app.js 1; do
  if [[ ! -e "$BACKUP/$req" ]]; then
    echo "LOI: Thieu tai nguyen bat buoc trong backup: $req"
    exit 1
  fi
done

STAMP="$(date +%Y%m%d-%H%M%S)"
SAVED_REPO="${REPO}-before-rollback-${STAMP}"

if [[ "$MODE" == "dry-run" ]]; then
  echo "[DRY-RUN] Khong co thay doi nao duoc thuc hien."
  echo "Neu chay voi --confirm-restore, script se:"
  echo "  1. Doi ten $REPO -> $SAVED_REPO (khong xoa ban nang cap)."
  echo "  2. Sao chep nguyen trang tu $BACKUP/ -> $REPO/ bang rsync -aHAX."
  echo "  3. Xac minh so tep va HEAD sau khoi phuc."
  echo "  4. Khong tu dong git push hay thay doi remote."
  exit 0
fi

echo "Bat dau phuc hoi..."
if [[ -e "$REPO" ]]; then
  mv "$REPO" "$SAVED_REPO"
  echo "Da bao toan phien ban hien tai tai: $SAVED_REPO"
fi
rsync -aHAX --numeric-ids "$BACKUP/" "$REPO/"
echo "Da khoi phuc $REPO tu $BACKUP"
echo "So tep sau khoi phuc: $(find "$REPO" -type f | wc -l)"
echo "Git HEAD sau khoi phuc: $(git -C "$REPO" rev-parse HEAD)"
echo "Hoan tat! (Khong tu dong push/thay doi remote.)"
