# Team Sync - 团队协作与任务管理系统

<div align="center">
  <img src="./docs/screenshots/workspace-dashboard-page.png" alt="Team Sync Dashboard" width="800"/>
  
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
  [![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

## 📋 项目简介

Team Sync 是一个现代化的团队协作与任务管理平台，旨在帮助团队更高效地组织项目、管理任务和协作。系统提供了完整的工作空间管理、项目管理、任务跟踪和成员权限控制功能。

### ✨ 核心特性

- 🏢 **多工作空间管理** - 支持创建和管理多个工作空间，每个工作空间独立运作
- 📊 **项目管理** - 在工作空间内创建和管理多个项目，支持自定义 Emoji 图标
- ✅ **任务管理** - 完整的任务生命周期管理，支持任务状态、优先级、截止日期
- 👥 **成员协作** - 邀请团队成员加入工作空间，分配任务给成员
- 🔐 **权限控制** - 基于角色的权限系统（Owner、Admin、Member）
- 📈 **数据分析** - 实时的任务统计和项目分析面板
- 🔍 **高级筛选** - 支持按状态、优先级、负责人、截止日期等多维度筛选
- 🎨 **现代化 UI** - 基于 shadcn/ui 和 TailwindCSS 的精美界面
- 🔒 **安全认证** - 支持邮箱密码登录和 Google OAuth 登录
- 📱 **响应式设计** - 完美适配桌面端和移动端

## 🎯 功能模块

### 工作空间（Workspace）
- ✅ 创建/编辑/删除工作空间
- ✅ 工作空间成员管理
- ✅ 成员角色变更
- ✅ 邀请链接生成
- ✅ 工作空间统计面板

### 项目（Project）
- ✅ 项目创建与编辑
- ✅ 项目列表分页加载
- ✅ 项目分析数据
- ✅ 自定义项目图标（Emoji）
- ✅ 项目删除

### 任务（Task）
- ✅ 任务创建与编辑
- ✅ 任务状态管理（TODO、In Progress、Completed）
- ✅ 任务优先级（Low、Medium、High）
- ✅ 任务分配
- ✅ 截止日期设置
- ✅ 任务筛选与搜索
- ✅ 任务表格视图

### 用户管理
- ✅ 用户注册与登录
- ✅ Google OAuth 登录
- ✅ 用户资料管理
- ✅ 权限控制

## 🛠️ 技术栈

### 后端技术

| 技术 | 说明 | 版本 |
|------|------|------|
| Node.js | JavaScript 运行环境 | 18+ |
| TypeScript | 类型安全的 JavaScript | 5.x |
| Express.js | Web 应用框架 | 4.x |
| MongoDB | NoSQL 数据库 | 6.x |
| Mongoose | MongoDB ODM | 8.x |
| Passport | 身份认证中间件 | 0.7.x |
| Zod | 数据验证库 | 3.x |
| bcryptjs | 密码加密 | 2.x |
| cookie-session | 会话管理 | 2.x |

### 前端技术

| 技术 | 说明 | 版本 |
|------|------|------|
| React | UI 框架 | 18.x |
| TypeScript | 类型安全 | 5.x |
| Vite | 构建工具 | 5.x |
| React Router | 路由管理 | 6.x |
| TanStack Query | 数据管理 | 5.x |
| TailwindCSS | CSS 框架 | 3.x |
| shadcn/ui | UI 组件库 | Latest |
| Zustand | 状态管理 | 4.x |
| React Hook Form | 表单管理 | 7.x |
| Axios | HTTP 客户端 | 1.x |
| Lucide React | 图标库 | Latest |

## 📦 项目结构

```
task-project/
├── backend/                 # 后端项目
│   ├── src/
│   │   ├── @types/         # TypeScript 类型定义
│   │   ├── config/         # 配置文件（数据库、认证等）
│   │   ├── controllers/    # 控制器层
│   │   ├── enums/          # 枚举定义
│   │   ├── middlewares/    # 中间件
│   │   ├── models/         # Mongoose 模型
│   │   ├── routes/         # 路由定义
│   │   ├── services/       # 业务逻辑层
│   │   ├── utils/          # 工具函数
│   │   ├── validation/     # Zod 验证模式
│   │   └── index.ts        # 应用入口
│   ├── package.json
│   └── tsconfig.json
│
├── client/                  # 前端项目
│   ├── src/
│   │   ├── components/     # React 组件
│   │   │   ├── asidebar/  # 侧边栏组件
│   │   │   ├── resuable/  # 可复用组件
│   │   │   ├── ui/        # shadcn/ui 组件
│   │   │   └── workspace/ # 工作空间相关组件
│   │   ├── context/        # React Context
│   │   ├── hooks/          # 自定义 Hooks
│   │   │   └── api/       # API Hooks
│   │   ├── layout/         # 布局组件
│   │   ├── lib/            # 工具库
│   │   ├── page/           # 页面组件
│   │   ├── routes/         # 路由配置
│   │   ├── types/          # TypeScript 类型
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── docs/                    # 文档
│   └── screenshots/        # 截图
└── README.md               # 项目说明
```

## 🚀 快速开始

> 💡 **新手？** 查看 [5 分钟快速开始指南](./docs/QUICK_START.md) 快速运行应用！

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0（推荐）或 npm
- MongoDB >= 6.0.0

### 安装步骤

#### 1. 克隆项目

```bash
git clone <your-repository-url>
cd task-project
```

#### 2. 安装后端依赖

```bash
cd backend
pnpm install
# 或使用 npm
npm install
```

#### 3. 配置后端环境变量

在 `backend` 目录下创建 `.env` 文件：

```env
# 数据库配置
MONGODB_URL=mongodb://localhost:27017/team-sync
# 或使用 MongoDB Atlas
# MONGODB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/team-sync

# 服务器配置
PORT=5000
NODE_ENV=development

# 会话密钥
COOKIE_KEY=your-super-secret-cookie-key-here
SESSION_SECRET=your-super-secret-session-key-here

# Google OAuth (可选)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# 前端地址
CLIENT_URL=http://localhost:5173
```

#### 4. 启动后端服务

```bash
# 开发模式（带热重载）
pnpm dev

# 或生产模式
pnpm build
pnpm start
```

后端服务将运行在 `http://localhost:5000`

#### 5. 安装前端依赖

打开新的终端窗口：

```bash
cd client
pnpm install
# 或使用 npm
npm install
```

#### 6. 配置前端环境变量

在 `client` 目录下创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

#### 7. 启动前端服务

```bash
pnpm dev
# 或使用 npm
npm run dev
```

前端应用将运行在 `http://localhost:5173`

### 🎉 访问应用

打开浏览器访问 `http://localhost:5173`

首次访问需要注册账号或使用 Google 登录。

> 📚 **需要更详细的指引？** 查看 [完整快速开始指南](./docs/QUICK_START.md)

## 📸 应用截图

### 1. 工作空间 Dashboard
![工作空间 Dashboard](./docs/screenshots/workspace-dashboard-page.png)
*工作空间首页，展示任务统计（总任务数、逾期任务、已完成任务、进行中任务）和最近项目列表*

### 2. 用户认证

<div align="center">
  <img src="./docs/screenshots/login-page.png" alt="登录页面" width="400"/>
  <img src="./docs/screenshots/sign-up-page.png" alt="注册页面" width="400"/>
</div>

*支持邮箱密码登录和 Google OAuth 登录，完善的用户注册流程*

### 3. 创建工作空间
![创建工作空间](./docs/screenshots/create-workspace-page.png)
*创建新的工作空间，配置工作空间名称和描述*

### 4. 项目管理
![项目页面](./docs/screenshots/project-page.png)
*项目详情页面，展示项目任务统计和任务列表，支持任务筛选*

### 5. 任务管理
![任务管理](./docs/screenshots/task-page.png)
*任务管理页面，支持按状态、优先级、负责人等多维度筛选任务*

### 6. 团队成员管理
![团队成员](./docs/screenshots/member-team-page.png)
*工作空间成员管理，支持角色分配和权限控制*

### 7. 工作空间设置
![工作空间设置](./docs/screenshots/workspace-setting.png)
*工作空间设置页面，管理工作空间基本信息和邀请码*

### 8. Google OAuth 登录
![Google 登录](./docs/screenshots/google-auth-page.png)
*支持使用 Google 账号快速登录*

## 📖 文档

完整的项目文档，请访问 [docs/README.md](./docs/README.md)

### 快速链接

- 📘 [快速开始指南](./docs/QUICK_START.md) - 5 分钟内运行应用
- 🔧 [环境配置指南](./docs/ENV_SETUP.md) - 详细的环境变量配置
- 📡 [API 文档](./docs/API.md) - 完整的 API 接口文档
- 🚀 [部署指南](./docs/DEPLOYMENT.md) - 生产环境部署步骤
- 🤝 [贡献指南](./CONTRIBUTING.md) - 如何参与项目开发

## 🔧 开发指南

### 数据库初始化

首次运行时，系统会自动创建默认角色（Owner、Admin、Member）。

### API 端点

后端 API 路由：

```
# 认证
POST   /api/auth/register          # 用户注册
POST   /api/auth/login             # 用户登录
GET    /api/auth/logout            # 用户登出
GET    /api/auth/google            # Google OAuth 登录

# 用户
GET    /api/user/me                # 获取当前用户信息

# 工作空间
POST   /api/workspace/create       # 创建工作空间
GET    /api/workspace/all          # 获取所有工作空间
GET    /api/workspace/:id          # 获取工作空间详情
PUT    /api/workspace/:id/update   # 更新工作空间
DELETE /api/workspace/:id/delete   # 删除工作空间
GET    /api/workspace/analytics/:id # 工作空间统计

# 成员
GET    /api/member/:workspaceId/all          # 获取成员列表
POST   /api/member/:workspaceId/role/change  # 变更成员角色
POST   /api/member/invite/workspace/:inviteCode/join  # 加入工作空间

# 项目
POST   /api/project/workspace/:workspaceId/create      # 创建项目
GET    /api/project/workspace/:workspaceId/all         # 获取项目列表
GET    /api/project/:workspaceId/workspace/:projectId  # 获取项目详情
PUT    /api/project/:workspaceId/workspace/:projectId/update  # 更新项目
DELETE /api/project/:workspaceId/workspace/:projectId/delete  # 删除项目
GET    /api/project/:workspaceId/workspace/:projectId/analytics # 项目统计

# 任务
POST   /api/task/project/:workspaceId/workspace/:projectId/create  # 创建任务
GET    /api/task/workspace/:workspaceId/all                        # 获取任务列表
PUT    /api/task/:taskId/project/:projectId/workspace/:workspaceId/update  # 更新任务
DELETE /api/task/:taskId/workspace/:workspaceId/delete             # 删除任务
```

### 权限说明

| 角色 | 权限 |
|------|------|
| **Owner** | 拥有所有权限，包括删除工作空间、管理所有成员 |
| **Admin** | 可以创建/编辑/删除项目和任务，管理普通成员 |
| **Member** | 可以查看项目和任务，编辑自己创建的任务 |

### 任务状态

- `TODO` - 待办
- `IN_PROGRESS` - 进行中
- `COMPLETED` - 已完成

### 任务优先级

- `LOW` - 低优先级
- `MEDIUM` - 中优先级
- `HIGH` - 高优先级

## 🧪 测试

```bash
# 后端测试
cd backend
pnpm test

# 前端测试
cd client
pnpm test
```

## 📝 构建部署

### 后端构建

```bash
cd backend
pnpm build
# 构建输出到 dist 目录

# 生产环境运行
NODE_ENV=production pnpm start
```

### 前端构建

```bash
cd client
pnpm build
# 构建输出到 dist 目录

# 预览构建结果
pnpm preview
```

### Docker 部署（可选）

```bash
# 构建 Docker 镜像
docker-compose build

# 启动服务
docker-compose up -d
```

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。


