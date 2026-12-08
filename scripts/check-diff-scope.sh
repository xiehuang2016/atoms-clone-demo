#!/usr/bin/env bash
# 检查 Git 改动是否超出任务允许路径。
set -euo pipefail

task_id="${1:-}"
if [[ -z "$task_id" && -f .harness/current-task ]]; then
  task_id="$(tr -d '[:space:]' < .harness/current-task)"
fi
task_env=".harness/tasks/$task_id/task.env"
[[ -f "$task_env" ]] || { echo "找不到任务档案：$task_env" >&2; exit 2; }
# shellcheck source=/dev/null
source "$task_env"

changed="$(
  {
    git diff --name-only HEAD 2>/dev/null || true
    git ls-files --others --exclude-standard 2>/dev/null || true
  } | sort -u
)"

violations=0
while IFS= read -r file; do
  [[ -n "$file" ]] || continue
  allowed=0

  case "$file" in
    ".harness/tasks/$task_id/"*|".harness/evidence/$task_id/"*|".harness/current-task")
      allowed=1
      ;;
  esac

  if [[ "$allowed" -eq 0 ]]; then
    for path in "${ALLOWED_PATHS[@]}"; do
      case "$file" in
        "$path"*) allowed=1; break ;;
      esac
    done
  fi

  if [[ "$allowed" -eq 0 ]]; then
    echo "[BLOCK] 超出任务范围：$file" >&2
    violations=$((violations + 1))
  fi
done <<< "$changed"

if [[ "$violations" -gt 0 ]]; then
  echo "范围守卫失败：$violations 个越界改动。" >&2
  exit 2
fi

echo "范围守卫通过"
