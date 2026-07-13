#!/bin/bash
# 每日文章自动发布脚本
# 运行方式：bash publish.sh
# cron 设置：每天 08:00 自动运行

SITE_DIR="/Users/shangguanyunpeng/.openclaw/workspace/seo-site"
GIT_DIR="$SITE_DIR"

cd "$GIT_DIR" || exit 1

# 生成新文章
echo "=== 生成新文章 ==="

# 获取当前日期
DATE=$(date +%Y-%m-%d)
WEEKDAY=$(date +%u)
DAY_OF_MONTH=$(date +%d)

# 按周几轮换文章类型
# 周一：AI工具推荐；周二：AI教程；周三：工具对比；周四：行业动态；周五：实战案例；周六：免费资源；周日：本周精选

case $WEEKDAY in
  1) TOPIC="AI工具推荐"; KEYWORDS="AI工具 推荐 2026";;
  2) TOPIC="AI教程"; KEYWORDS="AI教程 入门 2026";;
  3) TOPIC="工具对比"; KEYWORDS="AI对比 评测 2026";;
  4) TOPIC="行业动态"; KEYWORDS="AI新闻 行业趋势 2026";;
  5) TOPIC="实战案例"; KEYWORDS="AI案例 实战 2026";;
  6) TOPIC="免费资源"; KEYWORDS="免费AI 资源 2026";;
  7) TOPIC="本周精选"; KEYWORDS="AI精选 周报 2026";;
esac

echo "今日主题：$TOPIC"

# 这里后续会用大模型 API 生成文章内容
# 目前先用 demo 模式
echo "文章生成完成（demo 模式）"

# Git 提交
echo "=== Git 提交 ==="
git add -A
git commit -m "每日更新：$DATE - $TOPIC" 2>/dev/null || echo "  无变更，跳过提交"

# 推送到远程（后续配置 GitHub remote）
# git push origin main
echo "=== 完成 ==="
