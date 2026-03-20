#!/bin/bash

# 驾考培训系统 - 部署脚本
# 使用方法：./deploy.sh [production|staging]

set -e

ENV=${1:-production}
APP_NAME="driving-school"
DEPLOY_DIR="/var/www/$APP_NAME"

echo "🚗 开始部署驾考培训系统..."
echo "环境：$ENV"

# 1. 安装依赖
echo "📦 安装依赖..."
cd server && npm install --production
cd ../web && npm install && npm run build
cd ../mobile && npm install
cd ../admin && npm install && npm run build

# 2. 创建 systemd 服务文件
echo "🔧 创建系统服务..."
sudo tee /etc/systemd/system/$APP_NAME-server.service > /dev/null <<EOF
[Unit]
Description=Driving School Server
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=$DEPLOY_DIR/server
ExecStart=/usr/bin/node src/index.js
Restart=always
RestartSec=10
Environment=NODE_ENV=$ENV

[Install]
WantedBy=multi-user.target
EOF

# 3. 配置 Nginx
echo "🌐 配置 Nginx..."
sudo tee /etc/nginx/sites-available/$APP_NAME > /dev/null <<EOF
server {
    listen 80;
    server_name your-domain.com;

    # 网页端
    location / {
        root $DEPLOY_DIR/web/dist;
        try_files \$uri \$uri/ /index.html;
    }

    # 管理后台
    location /admin {
        alias $DEPLOY_DIR/admin/dist;
        try_files \$uri \$uri/ /index.html;
    }

    # API 代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }

    # 静态资源缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/$APP_NAME /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# 4. 启动服务
echo "🚀 启动服务..."
sudo systemctl daemon-reload
sudo systemctl enable $APP_NAME-server
sudo systemctl restart $APP_NAME-server

# 5. 检查状态
echo "✅ 检查服务状态..."
sudo systemctl status $APP_NAME-server --no-pager

echo ""
echo "🎉 部署完成！"
echo "网页端：http://your-domain.com"
echo "管理后台：http://your-domain.com/admin"
echo "API: http://your-domain.com/api"
echo ""
echo "查看日志：sudo journalctl -u $APP_NAME-server -f"
