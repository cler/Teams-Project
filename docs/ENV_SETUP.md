# 环境变量配置指南

## 后端环境变量配置

在 `backend` 目录下创建 `.env` 文件，包含以下配置：

```env
# ==========================================
# Team Sync Backend Environment Variables
# ==========================================

# Database Configuration
# MongoDB connection string
MONGODB_URL=mongodb://localhost:27017/team-sync
# For MongoDB Atlas, use:
# MONGODB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/team-sync?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# Session & Cookie Configuration
# Generate strong random strings for production
COOKIE_KEY=your-super-secret-cookie-key-change-this-in-production
SESSION_SECRET=your-super-secret-session-key-change-this-in-production

# Google OAuth Configuration (Optional)
# Get credentials from: https://console.cloud.google.com/
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Frontend URL
# Used for CORS and redirects
CLIENT_URL=http://localhost:5173
```

## 前端环境变量配置

在 `client` 目录下创建 `.env` 文件，包含以下配置：

```env
# ==========================================
# Team Sync Frontend Environment Variables
# ==========================================

# Backend API URL
# Development
VITE_API_BASE_URL=http://localhost:5000/api

# Production (uncomment and update for production)
# VITE_API_BASE_URL=https://your-api-domain.com/api
```

## 配置说明

### 后端配置项

| 变量名 | 说明 | 是否必需 | 默认值 |
|--------|------|----------|--------|
| `MONGODB_URL` | MongoDB 数据库连接字符串 | ✅ 必需 | - |
| `PORT` | 后端服务端口 | ❌ 可选 | 5000 |
| `NODE_ENV` | 运行环境 | ❌ 可选 | development |
| `COOKIE_KEY` | Cookie 加密密钥 | ✅ 必需 | - |
| `SESSION_SECRET` | Session 密钥 | ✅ 必需 | - |
| `GOOGLE_CLIENT_ID` | Google OAuth 客户端 ID | ❌ 可选（如需 Google 登录） | - |
| `GOOGLE_CLIENT_SECRET` | Google OAuth 客户端密钥 | ❌ 可选（如需 Google 登录） | - |
| `GOOGLE_CALLBACK_URL` | Google OAuth 回调 URL | ❌ 可选（如需 Google 登录） | - |
| `CLIENT_URL` | 前端应用 URL | ✅ 必需 | - |

### 前端配置项

| 变量名 | 说明 | 是否必需 | 默认值 |
|--------|------|----------|--------|
| `VITE_API_BASE_URL` | 后端 API 基础 URL | ✅ 必需 | - |

## MongoDB 配置

### 本地 MongoDB

1. 安装 MongoDB：
   ```bash
   # macOS
   brew install mongodb-community
   
   # Ubuntu
   sudo apt-get install mongodb
   
   # Windows
   # 下载安装：https://www.mongodb.com/try/download/community
   ```

2. 启动 MongoDB：
   ```bash
   # macOS/Linux
   mongod --dbpath /path/to/data
   
   # Windows
   "C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
   ```

3. 使用本地连接字符串：
   ```env
   MONGODB_URL=mongodb://localhost:27017/team-sync
   ```

### MongoDB Atlas（云端）

1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 创建免费集群
3. 配置网络访问（添加你的 IP 地址或 0.0.0.0/0 允许所有）
4. 创建数据库用户
5. 获取连接字符串：
   ```env
   MONGODB_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/team-sync?retryWrites=true&w=majority
   ```

## Google OAuth 配置（可选）

如果需要启用 Google 登录功能：

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目或选择现有项目
3. 启用 Google+ API
4. 创建 OAuth 2.0 凭据：
   - 应用类型：Web 应用
   - 授权重定向 URI：`http://localhost:5000/api/auth/google/callback`
5. 获取客户端 ID 和密钥
6. 配置环境变量：
   ```env
   GOOGLE_CLIENT_ID=你的客户端ID.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=你的客户端密钥
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```

## 生产环境配置

### 安全建议

1. **使用强密钥**：
   ```bash
   # 生成随机密钥
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **使用 HTTPS**：
   ```env
   CLIENT_URL=https://your-domain.com
   GOOGLE_CALLBACK_URL=https://api.your-domain.com/api/auth/google/callback
   ```

3. **设置正确的 NODE_ENV**：
   ```env
   NODE_ENV=production
   ```

4. **MongoDB 安全**：
   - 启用认证
   - 使用强密码
   - 限制网络访问

5. **CORS 配置**：
   在生产环境中，确保只允许你的前端域名访问 API。

## 环境变量验证

启动应用前，可以验证环境变量是否正确配置：

```bash
# 后端
cd backend
node -e "require('dotenv').config(); console.log('MONGODB_URL:', process.env.MONGODB_URL ? '已配置' : '未配置'); console.log('COOKIE_KEY:', process.env.COOKIE_KEY ? '已配置' : '未配置');"

# 前端
cd client
node -e "console.log('VITE_API_BASE_URL:', process.env.VITE_API_BASE_URL || '未配置');"
```

## 常见问题

### 1. MongoDB 连接失败

**错误**: `MongooseServerSelectionError: connect ECONNREFUSED`

**解决方案**:
- 检查 MongoDB 是否正在运行
- 验证连接字符串是否正确
- 检查防火墙设置

### 2. CORS 错误

**错误**: `Access to XMLHttpRequest blocked by CORS policy`

**解决方案**:
- 检查 `CLIENT_URL` 是否正确配置
- 确保前端和后端 URL 匹配

### 3. Google OAuth 失败

**错误**: `redirect_uri_mismatch`

**解决方案**:
- 检查 Google Console 中的重定向 URI 配置
- 确保 `GOOGLE_CALLBACK_URL` 与 Google Console 中的配置完全匹配

### 4. Session 问题

**错误**: 登录后立即退出

**解决方案**:
- 检查 `COOKIE_KEY` 和 `SESSION_SECRET` 是否配置
- 清除浏览器 Cookie
- 确保前后端在相同域名或配置了正确的 CORS 凭据

## 参考资源

- [MongoDB 连接字符串文档](https://www.mongodb.com/docs/manual/reference/connection-string/)
- [Google OAuth 2.0 文档](https://developers.google.com/identity/protocols/oauth2)
- [Vite 环境变量文档](https://vitejs.dev/guide/env-and-mode.html)

