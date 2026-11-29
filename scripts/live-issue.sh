#!/usr/bin/env bash
# Открывает (или дополняет) задачу в GitHub, если проверка живого сайта упала; закрывает её, когда сайт снова работает.
# Использование: scripts/live-issue.sh fail|pass  (нужны GH_TOKEN и GITHUB_REPOSITORY; отчёт — live-check-report.md)
set -euo pipefail
TITLE="Сайт Академии недоступен: автоматическая проверка"
RUN="${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID:-0}"
num=$(gh issue list --repo "$GITHUB_REPOSITORY" --state open --search "\"$TITLE\" in:title" --json number --jq '.[0].number // empty')
body=$(printf '%s\n\nЗапуск проверки: %s\n' "$(cat live-check-report.md 2>/dev/null || echo 'Отчёт не создан: проверка не запустилась.')" "$RUN")
if [ "$1" = "fail" ]; then
  if [ -n "$num" ]; then gh issue comment "$num" --repo "$GITHUB_REPOSITORY" --body "$body"
  else gh issue create --repo "$GITHUB_REPOSITORY" --title "$TITLE" --body "$body"; fi
elif [ -n "$num" ]; then
  gh issue comment "$num" --repo "$GITHUB_REPOSITORY" --body "Сайт снова работает. $RUN"
  gh issue close "$num" --repo "$GITHUB_REPOSITORY" --reason completed
fi
