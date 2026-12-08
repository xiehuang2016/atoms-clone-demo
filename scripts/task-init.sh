#!/usr/bin/env bash
# 创建通用 Harness 任务档案：目标、风险级别、允许路径与交付模板。
# 用法：bash scripts/task-init.sh <task-id> <low|medium|high> "<goal>" [allowed-path...]
set -euo pipefail

if [[ "$#" -lt 3 ]]; then
  echo "用法：bash scripts/task-init.sh <task-id> <low|medium|high> \"<goal>\" [allowed-path...]" >&2
  exit 2
fi

task_id="$1"
risk_level="$2"
goal="$3"
shift 3
allowed_paths=("$@")

# 校验任务 ID，避免任务路径包含不受控字符。
if [[ ! "$task_id" =~ ^[A-Za-z0-9._-]+$ ]]; then
  echo "任务 ID 只能包含字母、数字、点、下划线和短横线。" >&2
  exit 2
fi

case "$risk_level" in
  low|medium|high) ;;
  *) echo "风险级别只能是 low、medium 或 high。" >&2; exit 2 ;;
esac

if [[ "${#allowed_paths[@]}" -eq 0 ]]; then
  allowed_paths=("src" "tests" "specs" "docs")
fi

task_dir=".harness/tasks/$task_id"
evidence_dir=".harness/evidence/$task_id"
mkdir -p "$task_dir" "$evidence_dir"

# 生成任务边界文件；Harness 自身产物默认允许，避免验证证据被误判越界。
{
  echo "TASK_ID=\"$task_id\""
  echo "RISK_LEVEL=\"$risk_level\""
  echo "GOAL=\"$goal\""
  echo "ALLOWED_PATHS=("
  for path in "${allowed_paths[@]}"; do
    printf '  "%s"\n' "$path"
  done
  echo "  \".harness/tasks/$task_id\""
  echo "  \".harness/evidence/$task_id\""
  echo "  \".harness/current-task\""
  echo ")"
} > "$task_dir/task.env"

cat > "$task_dir/delivery.md" <<'MD'
# 交付说明

## 目标

## 变更范围

## 验证证据

## 风险与遗留

## 交付结论
MD

printf '%s\n' "$task_id" > .harness/current-task
bash scripts/context-brief.sh "$task_id"

echo "任务档案已创建：$task_dir"
echo "当前任务：$task_id"
