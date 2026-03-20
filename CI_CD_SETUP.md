# 🔄 万通驾考 - GitHub 自动部署指南

## 方式一：Cloudflare Pages 连接 GitHub（推荐⭐）

### 步骤 1：推送代码到 GitHub

```bash
cd /home/admin/openclaw/workspace/driving-school

# 添加远程仓库
git remote add origin https://github.com/guorentao/jiakao.git

# 推送代码
git push -u origin main
```

**如果遇到认证问题：**

1. 在 GitHub 创建 Personal Access Token：
   - 打开：https://github.com/settings/tokens
   - 点击 **"Generate new token (classic)"**
   - 勾选权限：`repo` (Full control of private repositories)
   - 点击 **"Generate token"**
   - 复制 Token（类似 `ghp_xxxxxxxxxxxx`）

2. 使用 Token 推送：
```bash
git push https://guorentao:YOUR_TOKEN@github.com/guorentao/jiakao.git main
```

---

### 步骤 2：在 Cloudflare 连接 GitHub

1. 打开：https://dash.cloudflare.com/?to=/:account/pages

2. 点击 **"Connect to Git"**

3. 授权 Cloudflare 访问 GitHub（如果还没授权）

4. 选择仓库：`guorentao/jiakao`

5. 点击 **"Begin setup"**

6. **填写构建配置：**
   ```
   Framework preset: Vite
   Build command: cd web && npm install && npm run build
   Build output directory: web/dist
   Root directory: (留空)
   ```

7. 点击 **"Save and Deploy"**

---

### 步骤 3：验证自动部署

1. 在本地修改任意文件（比如 README.md）
2. 提交并推送：
   ```bash
   git add -A
   git commit -m "test: 验证自动部署"
   git push
   ```
3. 打开 Cloudflare Pages 查看部署状态
4. 等待 1-2 分钟，网站自动更新！

---

## 方式二：使用 wrangler 命令部署（备选）

### 配置 wrangler.toml

在 `web/` 目录创建 `wrangler.toml`：

```toml
name = "wantong-driving-test"
compatibility_date = "2024-01-01"

[site]
bucket = "./dist"
```

### 部署命令

```bash
cd web
npm run build
wrangler pages deploy dist --project-name=wantong-driving-test
```

---

## 🎯 后端 Workers 自动部署

### 创建 .github/workers/deploy.yml

```yaml
name: Deploy Worker

on:
  push:
    branches: [ main ]
    paths:
      - 'server/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Deploy to Cloudflare Workers
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          workingDirectory: 'server'
          command: 'deploy'
```

### 添加 GitHub Secrets

1. 打开：https://github.com/guorentao/jiakao/settings/secrets/actions
2. 添加 Secret：
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: 你的 Cloudflare API Token

---

## ✅ 验证清单

- [ ] 代码已推送到 GitHub
- [ ] Cloudflare Pages 已连接仓库
- [ ] 首次自动部署成功
- [ ] 修改代码后自动触发部署
- [ ] 网站正常访问

---

## 📊 部署架构

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   GitHub    │────▶│ Cloudflare Pages │────▶│  全球 CDN 节点  │
│  代码仓库   │     │   自动构建部署    │     │  (275+ 城市)    │
└─────────────┘     └──────────────────┘     └─────────────────┘
                           │
                           ▼
                    ┌──────────────────┐
                    │  Cloudflare D1   │
                    │   (数据库)       │
                    └──────────────────┘
                           ▲
                           │
                    ┌──────────────────┐
                    │ Cloudflare Worker│
                    │   (后端 API)      │
                    └──────────────────┘
```

---

## 💡 提示

- 每次 push 到 `main` 分支都会触发自动部署
- 可以在 Cloudflare 后台查看部署历史
- 支持回滚到任意历史版本
- 可以设置预览部署（preview deployments）
