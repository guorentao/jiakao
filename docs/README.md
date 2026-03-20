# 万通驾考 - 项目文档

## 项目概述

万通驾考是专业驾照考试培训平台，支持网页、Android、iOS 三端，提供科目一、科目四的题库练习、模拟考试、错题本、视频课程等功能。

### 核心优势

- **1070 道真题** - 覆盖最新交规题库
- **智能练习** - AI 算法精准推荐薄弱点
- **视频教学** - 科目二/三实操视频
- **数据同步** - 多端学习进度实时同步
- **VIP 服务** - 专属解析、考前押题

## 项目结构

```
driving-school/
├── web/              # React 网页端 (Vite + Tailwind)
├── mobile/           # React Native 移动端 (Expo)
├── server/           # Node.js 后端 API (Express)
├── admin/            # React 管理后台 (Ant Design)
└── docs/             # 文档
```

## 快速开始

### 1. 后端服务

```bash
cd server
npm install
cp .env.example .env
# 修改 .env 中的数据库配置
npm run dev
```

后端服务将运行在 http://localhost:3000

### 2. 网页端

```bash
cd web
npm install
npm run dev
```

网页端将运行在 http://localhost:5173

### 3. 移动端

```bash
cd mobile
npm install
npm start
# 按提示选择 iOS 或 Android
```

### 4. 管理后台

```bash
cd admin
npm install
npm run dev
```

管理后台将运行在 http://localhost:5174

## API 接口

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息

### 题库相关
- `GET /api/questions` - 获取题目列表
- `GET /api/questions/:id` - 获取单题详情
- `GET /api/questions/random` - 随机获取题目

### 考试相关
- `POST /api/exams/start` - 开始考试
- `POST /api/exams/:id/submit` - 提交答案
- `GET /api/exams/:id/result` - 获取考试结果

### 用户相关
- `GET /api/users/:id/progress` - 获取学习进度
- `POST /api/users/:id/progress` - 更新学习进度
- `GET /api/users/:id/wrong-questions` - 获取错题本

## 技术栈

### 前端
- React 18
- React Router
- Tailwind CSS (网页端)
- React Native + Expo (移动端)
- Ant Design (管理后台)
- Zustand (状态管理)

### 后端
- Node.js
- Express
- PostgreSQL (数据库)
- Redis (缓存)
- JWT (认证)

## 数据库设计

### users 表
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(20) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  nickname VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### questions 表
```sql
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  subject INTEGER NOT NULL, -- 1 或 4
  chapter VARCHAR(100),
  type VARCHAR(20), -- single/multiple
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  answer VARCHAR(10) NOT NULL,
  explanation TEXT
);
```

### exam_records 表
```sql
CREATE TABLE exam_records (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  subject INTEGER NOT NULL,
  score INTEGER,
  passed BOOLEAN,
  started_at TIMESTAMP,
  completed_at TIMESTAMP
);
```

## 下一步开发计划

1. **Phase 1** - 题库系统完善
   - [ ] 接入真实题库数据
   - [ ] 题目导入导出功能
   - [ ] 题目搜索功能

2. **Phase 2** - 用户系统完善
   - [ ] 完整的登录注册流程
   - [ ] 学习进度同步
   - [ ] 错题本功能

3. **Phase 3** - 考试功能
   - [ ] 完整的模拟考试流程
   - [ ] 答题界面
   - [ ] 成绩统计

4. **Phase 4** - 增值服务
   - [ ] VIP 会员系统
   - [ ] 视频课程
   - [ ] 离线下载

## 许可证

MIT License
