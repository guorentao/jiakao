#!/bin/bash
# GitHub 推送脚本

cd /home/admin/openclaw/workspace/driving-school

echo "📤 正在推送代码到 GitHub..."

# 配置 Git 使用 HTTPS
git config --global credential.helper store

# 推送
git push -u origin main

echo "✅ 推送完成！"
