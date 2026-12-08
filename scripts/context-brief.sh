#!/usr/bin/env bash
# 生成只包含执行所需信息的任务上下文简报。
set -euo pipefail

task_id="${1:-}"
if [[ -z "$task_id" && -f .harness/current-task ]]; then
  task_id="$(tr -d '[:space:]' < .harness/current-task)"
fi
task_env=".harness/tasks/$task_id/task.env"
[[ -f "$task_env" ]] || { echo "找不到任务档案：$task_env" >&2; exit 2; }
# shellcheck source=/dev/null
source "$task_env"

risk_label="${RISK_LEVEL:-unknown}"
goal_text="${GOAL:-未填写}"

cat > ".harness/tasks/$task_id/context.md" <<MD
# 上下文简报：$task_id

## 任务

- 目标：$goal_text
- 风险级别：$risk_label

## 允许改动范围

$(for path in "${ALLOWED_PATHS[@]}"; do printf -- '- %s\n' "$path"; done)

## 执行纪律

- 先读 AGENTS.md 与相关 spec。
- 只改允许路径内文件。
- 完成后运行 pnpm verify。
- 交付说明必须写入任务目录。
MD

echo "上下文简报已生成：.harness/tasks/$task_id/context.md"
