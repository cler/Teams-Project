# 快速开始指南

5 分钟内启动 Team Sync 应用！

## 📋 前提条件

确保已安装：

- ✅ Node.js 18+ ([下载](https://nodejs.org/))
- ✅ pnpm ([安装](https://pnpm.io/installation))
- ✅ MongoDB 6+ (本地或 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

## 🚀 快速启动（5 步）

### 步骤 1: 克隆项目

```bash
git clone <your-repository-url>
cd task-project
```

### 步骤 2: 配置后端

```bash
cd backend

# 安装依赖
pnpm install

# 创建 .env 文件
cat > .env << 'EOF'
MONGODB_URL=mongodb://localhost:27017/team-sync
PORT=5000
NODE_ENV=development
COOKIE_KEY=dev-cookie-key-change-in-production
SESSION_SECRET=dev-session-secret-change-in-production
CLIENT_URL=http://localhost:5173
EOF

# 启动后端服务
pnpm dev
```

✅ 后端服务现在运行在 `http://localhost:5000`

### 步骤 3: 配置前端（新终端）

```bash
cd client

# 安装依赖
pnpm install

# 创建 .env 文件
echo "VITE_API_BASE_URL=http://localhost:5000/api" > .env

# 启动前端服务
pnpm dev
```

✅ 前端应用现在运行在 `http://localhost:5173`

### 步骤 4: 访问应用

在浏览器中打开：`http://localhost:5173`

### 步骤 5: 注册账号

1. 点击 "Sign up" 链接
2. 填写注册信息
3. 登录应用
4. 创建工作空间
5. 开始使用！

## 🎉 完成！

你现在已经成功运行了 Team Sync 应用。

## 🔧 使用 MongoDB Atlas（推荐）

如果没有本地 MongoDB，可以使用免费的 MongoDB Atlas：

### 1. 创建账号

访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) 并注册

### 2. 创建集群

- 选择 "Free" 套餐
- 选择最近的区域
- 创建集群

### 3. 配置网络访问

- 点击 "Network Access"
- 添加 IP 地址：`0.0.0.0/0`（允许所有，仅用于开发）

### 4. 创建数据库用户

- 点击 "Database Access"
- 创建新用户（记住用户名和密码）

### 5. 获取连接字符串

- 点击 "Connect"
- 选择 "Connect your application"
- 复制连接字符串
- 替换 `<password>` 为你的密码

### 6. 更新 .env

```bash
cd backend
nano .env
```

更新 MONGODB_URL：
```env
MONGODB_URL=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/team-sync?retryWrites=true&w=majority
```

## 🎨 启用 Google 登录（可选）

### 1. 创建 Google OAuth 凭据

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目
3. 启用 Google+ API
4. 创建 OAuth 2.0 凭据
5. 添加重定向 URI：`http://localhost:5000/api/auth/google/callback`

### 2. 更新后端 .env

```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

### 3. 重启后端服务

```bash
# 在 backend 目录
pnpm dev
```

现在可以使用 Google 账号登录了！

## 📝 常用命令

### 后端

```bash
cd backend

# 开发模式（热重载）
pnpm dev

# 构建
pnpm build

# 生产模式
pnpm start

# 代码检查
pnpm lint
```

### 前端

```bash
cd client

# 开发模式
pnpm dev

# 构建
pnpm build

# 预览构建结果
pnpm preview

# 代码检查
pnpm lint
```

## 🐛 常见问题

### 问题 1: MongoDB 连接失败

**错误**: `MongooseServerSelectionError`

**解决方案**:
```bash
# 检查 MongoDB 是否运行
mongosh

# 如果未运行，启动 MongoDB
mongod --dbpath /path/to/data

# 或使用 MongoDB Atlas（推荐）
```

### 问题 2: 端口被占用

**错误**: `EADDRINUSE: address already in use`

**解决方案**:
```bash
# 查找占用端口的进程
# macOS/Linux
lsof -i :5000

# Windows
netstat -ano | findstr :5000

# 结束进程或更改端口
```

### 问题 3: pnpm 未找到

**错误**: `pnpm: command not found`

**解决方案**:
```bash
# 安装 pnpm
npm install -g pnpm

# 或使用 npm 代替
npm install
npm run dev
```

### 问题 4: 前端无法连接后端

**错误**: CORS 或 网络错误

**解决方案**:
1. 确保后端正在运行
2. 检查前端 `.env` 中的 `VITE_API_BASE_URL`
3. 检查后端 `.env` 中的 `CLIENT_URL`

### 问题 5: Session 登录失败

**错误**: 登录后立即退出

**解决方案**:
1. 清除浏览器 Cookie
2. 确保 `COOKIE_KEY` 和 `SESSION_SECRET` 已配置
3. 检查浏览器控制台的错误信息

## 📚 下一步

现在你已经成功运行了应用，可以：

1. 📖 阅读 [API 文档](./API.md) 了解接口
2. 🎨 自定义界面和功能
3. 🚀 查看 [部署指南](./DEPLOYMENT.md) 发布到生产环境
4. 🤝 阅读 [贡献指南](../CONTRIBUTING.md) 参与开发

## 💡 开发技巧

### 推荐的 VS Code 扩展

- ESLint
- Prettier
- TypeScript Vue Plugin (Volar)
- Tailwind CSS IntelliSense
- MongoDB for VS Code

### 调试

**后端**:
```bash
# 使用 inspector
cd backend
pnpm dev --inspect

# 然后在 Chrome 中打开
chrome://inspect
```

**前端**:
- 使用浏览器开发者工具
- React DevTools
- TanStack Query DevTools（已内置）

### 数据库管理工具

- [MongoDB Compass](https://www.mongodb.com/products/compass) - 官方 GUI 工具
- [Studio 3T](https://studio3t.com/) - 专业工具
- [Robo 3T](https://robomongo.org/) - 轻量级工具

## 🎯 测试账号（开发用）

第一次运行时，你需要注册一个新账号：

```
Email: your-email@example.com
Password: YourPassword123!
```

然后：
1. 创建工作空间
2. 创建项目
3. 创建任务
4. 邀请团队成员（使用邀请码）

## 📞 获取帮助

遇到问题？

1. 检查 [常见问题](#-常见问题)
2. 搜索 [Issues](https://github.com/your-username/task-project/issues)
3. 提交新的 Issue
4. 查看完整文档：[docs/README.md](./README.md)

---

<div align="center">
  <p>🎉 祝你使用愉快！</p>
  <p>如果觉得项目有帮助，请给我们一个 ⭐️</p>
</div>

