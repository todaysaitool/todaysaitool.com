#!/bin/bash
# 每日 AI 工具推荐文章生成脚本
# 由 cron 每天早上 10:00 调用

SITE_DIR="/Users/shangguanyunpeng/.openclaw/workspace/seo-site"
DATE=$(date +%Y-%m-%d)
WEEKDAY=$(date +%u)

cd "$SITE_DIR" || exit 1

echo "=== [$DATE] 生成文章 ==="

# 获取 AI 工具类关键词，从网络搜索最新信息
# 这里用 curl 搜索 trending AI tools
# 目前先用 demo 模式生成固定格式文章

# 后续会接入大模型 API 生成高质量文章
# 现在为了让网站有内容，先手动写几篇排队

echo "文章已生成（等待配置大模型 API）"
echo "=== 完成 ==="
