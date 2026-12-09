#!/bin/bash

set -euo pipefail

COMPOSE_FILE="/srv/solvi/docker-compose.prod.yml"
PROJECT_DIR="/srv/solvi"
LOG_FILE="/var/log/solvi-cron.log"
BACKUP_DIR="/backup"
DOCKER="/usr/bin/docker"

DOW=$(date +%u)   # 1=月曜 ～ 7=日曜

# 平日のみ停止とバックアップ（実行時刻は Cron で制御）
if [ "$DOW" -le 5 ]; then
    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Stopping Solvi" >> "$LOG_FILE"

    cd "$PROJECT_DIR"

    # 整合性を保つため、コンテナを一度停止
    $DOCKER compose -f "$COMPOSE_FILE" down >> "$LOG_FILE" 2>&1

    STAMP=$(date +%Y%m%d)
    ARCHIVE="${BACKUP_DIR}/solvi-${STAMP}.tar.gz"

    sudo mkdir -p "$BACKUP_DIR"

    STAGE=$(mktemp -d)
    trap 'sudo rm -rf "$STAGE"' EXIT

    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Backup started: ${ARCHIVE}" >> "$LOG_FILE"

    $DOCKER run --rm \
        -v solvi-postgresql-prod-volume:/volume:ro \
        -v "$STAGE":/backup \
        alpine tar cf /backup/postgresql.tar -C /volume .
    $DOCKER run --rm \
        -v solvi-redis-prod-volume:/volume:ro \
        -v "$STAGE":/backup \
        alpine tar cf /backup/redis.tar -C /volume .

    sudo tar cf "$STAGE/uploads.tar" -C /srv/solvi/uploads .
    sudo tar cf "$STAGE/logs.tar" -C /srv/solvi/logs .

    sudo tar czf "$ARCHIVE" -C "$STAGE" \
        postgresql.tar redis.tar uploads.tar logs.tar

    CUTOFF=$(date -d '6 days ago' +%Y%m%d)
    for f in "${BACKUP_DIR}"/solvi-*.tar.gz; do
        [ -e "$f" ] || continue
        base=$(basename "$f")
        if [[ "$base" =~ ^solvi-([0-9]{8})\.tar\.gz$ ]]; then
            file_date="${BASH_REMATCH[1]}"
            if [ "$file_date" -lt "$CUTOFF" ]; then
                sudo rm -f "$f"
                echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Removed old backup: $base" >> "$LOG_FILE"
            fi
        fi
    done

    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Backup completed: ${ARCHIVE}" >> "$LOG_FILE"
else
    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Weekend. Skip stop and backup." >> "$LOG_FILE"
fi
