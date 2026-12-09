#!/bin/bash

set -euo pipefail

COMPOSE_FILE="/srv/solvi/docker-compose.prod.yml"
PROJECT_DIR="/srv/solvi"
UPLOADS_DIR="/srv/solvi/uploads"
LOGS_DIR="/srv/solvi/logs"
BACKUP_DIR="/backup"
DOCKER="/usr/bin/docker"

usage() {
    cat <<'EOF'
Usage:
  restore-solvi.sh <archive|YYYYMMDD> [-y]

  archive   /backup/solvi-YYYYMMDD.tar.gz などバックアップファイルのパス
  YYYYMMDD  /backup/solvi-YYYYMMDD.tar.gz を指定

Options:
  -y        確認プロンプトをスキップする
EOF
}

log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] $*"
}

restore_volume() {
    local volume_name="$1"
    local tar_name="$2"
    $DOCKER run --rm \
        -v "${volume_name}":/volume \
        -v "$STAGE":/backup:ro \
        alpine sh -c "find /volume -mindepth 1 -delete && tar xf /backup/${tar_name} -C /volume"
}

restore_bind_dir() {
    local target_dir="$1"
    local tar_path="$2"
    sudo mkdir -p "$target_dir"
    sudo find "$target_dir" -mindepth 1 -delete
    sudo tar xf "$tar_path" -C "$target_dir"
}

ARCHIVE=""
ASSUME_YES=false

while [ $# -gt 0 ]; do
    case "$1" in
        -y|--yes)
            ASSUME_YES=true
            shift
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        -*)
            echo "Unknown option: $1" >&2
            usage >&2
            exit 1
            ;;
        *)
            if [ -n "$ARCHIVE" ]; then
                echo "Too many arguments." >&2
                usage >&2
                exit 1
            fi
            ARCHIVE="$1"
            shift
            ;;
    esac
done

if [ -z "$ARCHIVE" ]; then
    usage >&2
    exit 1
fi

if [[ "$ARCHIVE" =~ ^[0-9]{8}$ ]]; then
    ARCHIVE="${BACKUP_DIR}/solvi-${ARCHIVE}.tar.gz"
fi

if [ ! -f "$ARCHIVE" ]; then
    echo "Backup archive not found: $ARCHIVE" >&2
    exit 1
fi

if [ "$ASSUME_YES" != true ]; then
    echo "Restore target: $ARCHIVE"
    echo "This will stop Solvi and overwrite volumes and bind mounts."
    read -r -p "Continue? [y/N] " answer
    case "$answer" in
        y|Y|yes|YES) ;;
        *)
            echo "Aborted."
            exit 1
            ;;
    esac
fi

log "Stopping Solvi"
cd "$PROJECT_DIR"
$DOCKER compose -f "$COMPOSE_FILE" down

STAGE=$(mktemp -d)
trap 'sudo rm -rf "$STAGE"' EXIT

log "Extracting archive"
sudo tar xzf "$ARCHIVE" -C "$STAGE"

for required in postgresql.tar redis.tar uploads.tar logs.tar; do
    if [ ! -f "$STAGE/$required" ]; then
        echo "Invalid backup archive: missing $required" >&2
        exit 1
    fi
done

log "Restoring PostgreSQL volume"
restore_volume solvi-postgresql-prod-volume postgresql.tar

log "Restoring Redis volume"
restore_volume solvi-redis-prod-volume redis.tar

log "Restoring uploads"
restore_bind_dir "$UPLOADS_DIR" "$STAGE/uploads.tar"

log "Restoring application logs"
restore_bind_dir "$LOGS_DIR" "$STAGE/logs.tar"

log "Restore completed: $ARCHIVE"
log "Start services manually when ready: docker compose -f $COMPOSE_FILE up -d"
