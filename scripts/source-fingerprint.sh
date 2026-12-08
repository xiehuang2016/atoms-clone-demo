#!/usr/bin/env bash
# 计算源码指纹，用于判断验证证据是否过期。
set -euo pipefail
find . -type f \
  -not -path './.git/*' \
  -not -path './node_modules/*' \
  -not -path './dist/*' \
  -not -path './coverage/*' \
  -not -path './playwright-report/*' \
  -not -path './test-results/*' \
  -not -path './.harness/evidence/*' \
  -not -name '.DS_Store' \
  -print | sort | xargs shasum -a 256 | shasum -a 256 | awk '{print $1}'
