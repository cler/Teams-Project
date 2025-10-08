# 部署指南

本文档介绍如何将 Team Sync 应用部署到生产环境。

## 📋 部署前准备

### 1. 检查清单

- [ ] 已完成本地开发和测试
- [ ] 已配置生产环境变量
- [ ] 已准备 MongoDB 数据库（推荐 MongoDB Atlas）
- [ ] 已准备域名和 SSL 证书
- [ ] 已设置 CI/CD（可选）

### 2. 环境要求

- Node.js >= 18.0.0
- MongoDB >= 6.0.0
- Nginx 或其他反向代理（推荐）
- SSL 证书（推荐 Let's Encrypt）

## 🚀 部署方式

### 方式一：传统服务器部署（VPS/云主机）

#### 1. 服务器准备

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 安装 pnpm
npm install -g pnpm

# 安装 PM2（进程管理器）
npm install -g pm2

# 安装 Nginx
sudo apt install -y nginx

# 安装 certbot（SSL 证书）
sudo apt install -y certbot python3-certbot-nginx
```

#### 2. 克隆项目

```bash
cd /var/www
sudo git clone <your-repository-url> team-sync
cd team-sync
sudo chown -R $USER:$USER /var/www/team-sync
```

#### 3. 部署后端

```bash
cd backend

# 安装依赖
pnpm install --prod

# 创建 .env 文件
nano .env
```

配置生产环境变量：
```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/team-sync
PORT=5000
NODE_ENV=production
COOKIE_KEY=<生成的强随机密钥>
SESSION_SECRET=<生成的强随机密钥>
CLIENT_URL=https://your-domain.com
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>
GOOGLE_CALLBACK_URL=https://api.your-domain.com/api/auth/google/callback
```

```bash
# 构建项目
pnpm build

# 使用 PM2 启动
pm2 start dist/index.js --name team-sync-api
pm2 save
pm2 startup
```

#### 4. 部署前端

```bash
cd ../client

# 安装依赖
pnpm install --prod

# 创建 .env 文件
nano .env
```

配置生产环境变量：
```env
VITE_API_BASE_URL=https://api.your-domain.com/api
```

```bash
# 构建项目
pnpm build

# 构建产物在 dist 目录
```

#### 5. 配置 Nginx

创建 Nginx 配置文件：

```bash
sudo nano /etc/nginx/sites-available/team-sync
```

添加以下配置：

```nginx
# API 服务器配置
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

# 前端应用配置
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/team-sync/client/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss application/rss+xml font/truetype font/opentype application/vnd.ms-fontobject image/svg+xml;

    # 缓存静态资源
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/team-sync /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. 配置 SSL 证书

```bash
# 为 API 域名申请证书
sudo certbot --nginx -d api.your-domain.com

# 为前端域名申请证书
sudo certbot --nginx -d your-domain.com

# 设置自动续期
sudo certbot renew --dry-run
```

#### 7. 配置防火墙

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

#### 8. 验证部署

访问 `https://your-domain.com` 查看应用是否正常运行。

### 方式二：Docker 部署

#### 1. 创建 Dockerfile（后端）

在 `backend` 目录创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine

WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制依赖文件
COPY package.json pnpm-lock.yaml ./

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建
RUN pnpm build

# 暴露端口
EXPOSE 5000

# 启动应用
CMD ["node", "dist/index.js"]
```

#### 2. 创建 Dockerfile（前端）

在 `client` 目录创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制依赖文件
COPY package.json pnpm-lock.yaml ./

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建参数
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# 构建
RUN pnpm build

# 生产阶段 - 使用 Nginx
FROM nginx:alpine

# 复制构建产物
COPY --from=build /app/dist /usr/share/nginx/html

# 复制 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

在 `client` 目录创建 `nginx.conf`：

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss application/rss+xml font/truetype font/opentype application/vnd.ms-fontobject image/svg+xml;
}
```

#### 3. 创建 docker-compose.yml

在项目根目录创建：

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URL=${MONGODB_URL}
      - NODE_ENV=production
      - COOKIE_KEY=${COOKIE_KEY}
      - SESSION_SECRET=${SESSION_SECRET}
      - CLIENT_URL=${CLIENT_URL}
      - GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID}
      - GOOGLE_CLIENT_SECRET=${GOOGLE_CLIENT_SECRET}
      - GOOGLE_CALLBACK_URL=${GOOGLE_CALLBACK_URL}
    restart: unless-stopped
    networks:
      - team-sync-network

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile
      args:
        - VITE_API_BASE_URL=${VITE_API_BASE_URL}
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
    networks:
      - team-sync-network

networks:
  team-sync-network:
    driver: bridge
```

#### 4. 创建 .env 文件

在项目根目录创建 `.env`：

```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/team-sync
COOKIE_KEY=your-cookie-key
SESSION_SECRET=your-session-secret
CLIENT_URL=https://your-domain.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=https://api.your-domain.com/api/auth/google/callback
VITE_API_BASE_URL=https://api.your-domain.com/api
```

#### 5. 构建和运行

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

### 方式三：Vercel + Railway 部署

#### 1. 部署后端到 Railway

1. 访问 [Railway](https://railway.app/)
2. 点击 "New Project"
3. 选择 "Deploy from GitHub repo"
4. 选择你的仓库
5. 选择 `backend` 目录
6. 配置环境变量
7. 部署

#### 2. 部署前端到 Vercel

1. 访问 [Vercel](https://vercel.com/)
2. 导入 Git 仓库
3. 配置：
   - Framework Preset: Vite
   - Root Directory: client
   - Build Command: `pnpm build`
   - Output Directory: `dist`
4. 添加环境变量：
   ```
   VITE_API_BASE_URL=https://your-railway-api.railway.app/api
   ```
5. 部署

## 🔧 部署后配置

### 1. 数据库索引

连接到 MongoDB，创建必要的索引：

```javascript
// 在 MongoDB shell 或 Compass 中执行
use team-sync

// 任务索引
db.tasks.createIndex({ workspace: 1, projectId: 1 })
db.tasks.createIndex({ taskCode: 1 }, { unique: true })
db.tasks.createIndex({ status: 1 })
db.tasks.createIndex({ priority: 1 })
db.tasks.createIndex({ dueDate: 1 })

// 项目索引
db.projects.createIndex({ workspaceId: 1 })

// 工作空间索引
db.workspaces.createIndex({ inviteCode: 1 }, { unique: true })

// 成员索引
db.members.createIndex({ workspaceId: 1, userId: 1 }, { unique: true })
```

### 2. 监控和日志

#### 使用 PM2 监控

```bash
# 查看进程状态
pm2 status

# 查看日志
pm2 logs team-sync-api

# 监控
pm2 monit

# 重启
pm2 restart team-sync-api

# 查看详细信息
pm2 info team-sync-api
```

#### 配置日志轮转

```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### 3. 备份策略

#### MongoDB 备份

```bash
# 创建备份脚本
nano /home/user/backup-mongodb.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/home/user/backups/mongodb"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

mongodump --uri="mongodb+srv://username:password@cluster.mongodb.net/team-sync" --out="$BACKUP_DIR/backup_$DATE"

# 保留最近7天的备份
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} +
```

```bash
chmod +x /home/user/backup-mongodb.sh

# 添加到 crontab（每天凌晨2点备份）
crontab -e
0 2 * * * /home/user/backup-mongodb.sh
```

## 🔍 故障排查

### 常见问题

#### 1. 502 Bad Gateway

**原因**: 后端服务未运行或端口配置错误

**解决**:
```bash
pm2 status
pm2 logs team-sync-api
```

#### 2. CORS 错误

**原因**: 环境变量 `CLIENT_URL` 配置错误

**解决**: 检查后端 `.env` 文件中的 `CLIENT_URL`

#### 3. 数据库连接失败

**原因**: MongoDB URL 错误或网络问题

**解决**: 
- 检查 `MONGODB_URL`
- 验证 MongoDB Atlas 的 IP 白名单

#### 4. 静态资源 404

**原因**: Nginx 配置错误

**解决**: 检查 Nginx 配置中的 `root` 路径

### 查看日志

```bash
# Nginx 日志
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# PM2 日志
pm2 logs

# 系统日志
sudo journalctl -xe
```

## 📊 性能优化

### 1. Nginx 优化

在 Nginx 配置中添加：

```nginx
# 启用 HTTP/2
listen 443 ssl http2;

# 启用 Brotli 压缩（如果安装）
brotli on;
brotli_comp_level 6;

# 连接优化
keepalive_timeout 65;
keepalive_requests 100;

# 缓冲区优化
client_body_buffer_size 128k;
client_max_body_size 10m;
```

### 2. Node.js 优化

```bash
# 增加内存限制
pm2 start dist/index.js --name team-sync-api --max-memory-restart 500M

# 使用集群模式
pm2 start dist/index.js --name team-sync-api -i max
```

### 3. MongoDB 优化

- 创建适当的索引
- 使用连接池
- 启用查询缓存

## 🔐 安全建议

1. **使用强密码和密钥**
2. **启用 HTTPS**
3. **配置防火墙**
4. **定期更新依赖**
5. **限制 API 请求速率**
6. **配置安全头**：

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
```

## 📚 参考资源

- [PM2 文档](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [Nginx 文档](https://nginx.org/en/docs/)
- [Docker 文档](https://docs.docker.com/)
- [MongoDB Atlas 文档](https://docs.atlas.mongodb.com/)
- [Let's Encrypt 文档](https://letsencrypt.org/docs/)

---

如有部署问题，请查看[故障排查](#-故障排查)章节或提交 Issue。

