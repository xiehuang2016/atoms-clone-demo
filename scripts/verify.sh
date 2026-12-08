#!/usr/bin/env bash
# 统一验证入口：格式、Lint、类型、测试、构建，并输出证据账本。
set -euo pipefail

task_id="${1:-}"
echo "== format:check =="
pnpm format:check
echo "== lint =="
pnpm lint
echo "== typecheck =="
pnpm typecheck
echo "== test =="
pnpm test
echo "== build =="
pnpm build

scope_status="not-applicable"
if [[ -n "$task_id" ]]; then
  echo "== scope check =="
  bash scripts/check-diff-scope.sh "$task_id"
  scope_status="passed"

  echo "== evidence ledger =="
  fingerprint="$(bash scripts/source-fingerprint.sh)"
  timestamp="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  mkdir -p ".harness/evidence/$task_id"
  cat > ".harness/evidence/$task_id/evidence.json" <<JSON
{
  "task_id": "$task_id",
  "created_at": "$timestamp",
  "source_fingerprint": "$fingerprint",
  "format": "passed",
  "lint": "passed",
  "typecheck": "passed",
  "tests": "passed",
  "build": "passed",
  "scope": "$scope_status"
}
JSON
fi

echo "verify OK"
