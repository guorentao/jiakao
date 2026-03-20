# 驾考培训系统 - 部署指南

## 📋 部署方式

### 方式一：Docker 部署（推荐）

#### 1. 准备工作
```bash
# 安装 Docker 和 Docker Compose
curl -fsSL https://get.docker.com | bash
sudo systemctl enable docker
sudo systemctl start docker
```

#### 2. 启动服务
```bash
cd driving-school
docker-compose up -d
```

#### 3. 查看状态
```bash
docker-compose ps
docker-compose logs -f
```

#### 4. 访问服务
- 网页端：http://localhost
- 管理后台：http://localhost/admin
- API: http://localhost/api

---

### 方式二：手动部署

#### 1. 环境要求
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Nginx

#### 2. 安装依赖
```bash
# 后端
cd server && npm install

# 网页端
cd ../web && npm install && npm run build

# 管理后台
cd ../admin && npm install && npm run build
```

#### 3. 配置数据库
```bash
# 创建数据库
psql -U postgres
CREATE DATABASE driving_school;
\q

# 运行初始化脚本
psql -U postgres -d driving_school < server/db/init.sql
```

#### 4. 配置环境变量
```bash
cd server
cp .env.example .env
# 编辑 .env 文件，配置数据库连接
```

#### 5. 启动服务
```bash
# 后端
cd server && npm start

# 网页端 (使用 Nginx 托管 dist 目录)
# 管理后台 (使用 Nginx 托管 dist 目录)
```

#### 6. 配置 Nginx
参考 `deploy.sh` 脚本中的 Nginx 配置

---

### 方式三：云服务器部署

#### 阿里云/腾讯云 ECS

1. **购买服务器**
   - 配置：2 核 4G 起步
   - 系统：Ubuntu 22.04 LTS

2. **安装环境**
```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 安装 PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# 安装 Redis
sudo apt install -y redis-server

# 安装 Nginx
sudo apt install -y nginx
```

3. **部署代码**
```bash
# 上传代码或使用 git clone
git clone <your-repo> driving-school
cd driving-school

# 运行部署脚本
chmod +x deploy.sh
sudo ./deploy.sh production
```

4. **配置域名和 SSL**
```bash
# 使用 Let's Encrypt 免费证书
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 🔧 运维命令

### 查看日志
```bash
# Docker 方式
docker-compose logs -f server

# Systemd 方式
sudo journalctl -u driving-school-server -f
```

### 重启服务
```bash
# Docker 方式
docker-compose restart

# Systemd 方式
sudo systemctl restart driving-school-server
```

### 备份数据
```bash
# 备份 PostgreSQL
pg_dump -U postgres driving_school > backup.sql

# 备份 Redis
redis-cli BGSAVE
cp /var/lib/redis/dump.rdb backup-redis.rdb
```

### 恢复数据
```bash
# 恢复 PostgreSQL
psql -U postgres driving_school < backup.sql
```

---

## 📊 性能优化

### 数据库优化
```sql
-- 创建索引
CREATE INDEX idx_questions_subject ON questions(subject);
CREATE INDEX idx_questions_chapter ON questions(chapter);
CREATE INDEX idx_users_phone ON users(phone);
```

### Redis 缓存
```javascript
// 缓存热门题目
await redis.setex(`question:${id}`, 3600, JSON.stringify(question));
```

### Nginx 缓存
```nginx
# 静态资源缓存
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## 🆘 故障排查

### 后端无法启动
```bash
# 检查端口占用
sudo lsof -i :3000

# 查看日志
sudo journalctl -u driving-school-server -n 100
```

### 数据库连接失败
```bash
# 检查 PostgreSQL 状态
sudo systemctl status postgresql

# 测试连接
psql -U postgres -d driving_school -c "SELECT 1"
```

### Nginx 报错
```bash
# 检查配置
sudo nginx -t

# 重新加载
sudo systemctl reload nginx
```

---

## 📞 技术支持

遇到问题？
- 查看日志
- 检查配置文件
- 重启服务
- 联系技术支持
