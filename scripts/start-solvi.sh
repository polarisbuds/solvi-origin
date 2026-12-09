#!/bin/bash

set -euo pipefail

COMPOSE_FILE="/srv/solvi/docker-compose.prod.yml"
PROJECT_DIR="/srv/solvi"
LOG_FILE="/var/log/solvi-cron.log"

DOW=$(date +%u)   # 1=月曜 ～ 7=日曜
HOUR=$(date +%H) # 00～23

# 平日 08:00～21:59 のみ起動
if [ "$DOW" -le 5 ] && [ "$HOUR" -ge 8 ] && [ "$HOUR" -lt 22 ]; then
    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Starting Solvi" >> "$LOG_FILE"

    cd "$PROJECT_DIR"
    /usr/bin/docker compose -f "$COMPOSE_FILE" up -d >> "$LOG_FILE" 2>&1
else
    echo "$(date '+%Y-%m-%d %H:%M:%S') [INFO] Outside business hours. Skip startup." >> "$LOG_FILE"
fi
