#!/bin/bash
# 本地环境连接测试脚本
set -e

echo "Testing PostgreSQL connection..."
if pg_isready -h localhost -p 5432 -U mixer_dev > /dev/null 2>&1; then
  echo "  ✓ PostgreSQL is ready"
else
  echo "  ✗ PostgreSQL is not ready (run: docker compose up -d)"
  exit 1
fi

echo "Testing Redis connection..."
if redis-cli -h localhost -p 6379 ping > /dev/null 2>&1; then
  echo "  ✓ Redis is ready"
else
  echo "  ✗ Redis is not ready (run: docker compose up -d)"
  exit 1
fi

echo "All connections OK."
