# 📸 应用截图说明

本目录包含 Team Sync 应用的所有界面截图。

## 📁 截图文件列表

### 核心功能截图

| 文件名 | 说明 | 在 README 中使用 |
|--------|------|-----------------|
| `workspace-dashboard-page.png` | 工作空间 Dashboard 主页面 | ✅ 是 |
| `login-page.png` | 用户登录页面 | ✅ 是 |
| `sign-up-page.png` | 用户注册页面 | ✅ 是 |
| `create-workspace-page.png` | 创建工作空间对话框 | ✅ 是 |
| `project-page.png` | 项目详情和任务管理页面 | ✅ 是 |
| `task-page.png` | 任务列表和筛选页面 | ✅ 是 |
| `member-team-page.png` | 团队成员管理页面 | ✅ 是 |
| `workspace-setting.png` | 工作空间设置页面 | ✅ 是 |
| `google-auth-page.png` | Google OAuth 登录页面 | ✅ 是 |
| `logout-page.png` | 登出确认页面 | ❌ 否 |

## 🎯 截图内容说明

### 1. workspace-dashboard-page.png
**功能**: 工作空间首页
**包含元素**:
- 左侧边栏（工作空间切换、项目列表）
- 顶部导航栏
- 任务统计卡片（Total Task、Overdue Task、Completed Task、In Progress Task）
- Recent Projects 列表
- 项目创建按钮

### 2. login-page.png
**功能**: 用户登录
**包含元素**:
- "Welcome back" 标题
- 邮箱输入框
- 密码输入框
- "Login with Google" 按钮
- "Forgot your password?" 链接
- "Sign up" 注册链接

### 3. sign-up-page.png
**功能**: 用户注册
**包含元素**:
- 注册表单（姓名、邮箱、密码）
- "Sign up" 按钮
- "Already have an account?" 登录链接

### 4. create-workspace-page.png
**功能**: 创建新工作空间
**包含元素**:
- "Let's build a Workspace" 标题
- 工作空间名称输入框
- 工作空间描述文本框（可选）
- "Create Workspace" 按钮
- 右侧装饰图片

### 5. project-page.png
**功能**: 项目详情页面
**包含元素**:
- 项目标题和 Emoji
- 项目编辑按钮
- 任务统计卡片（Total Task、Overdue Task、Completed Task）
- 任务筛选器（Status、Priority、Assigned To）
- 任务表格（Title、Assigned To、Due Date、Status、Priority）
- 分页控件

### 6. task-page.png
**功能**: 任务管理页面
**包含元素**:
- 任务搜索框
- 任务筛选器
- 任务表格
- 任务状态标签
- 任务优先级标签
- 任务操作按钮（三点菜单）

### 7. member-team-page.png
**功能**: 团队成员管理
**包含元素**:
- 成员列表
- 成员头像
- 成员名称和邮箱
- 角色下拉选择器（Owner、Admin、Member）
- 角色变更功能

### 8. workspace-setting.png
**功能**: 工作空间设置
**包含元素**:
- 工作空间名称编辑
- 工作空间描述编辑
- 邀请码显示
- 保存按钮
- 删除工作空间按钮

### 9. google-auth-page.png
**功能**: Google OAuth 登录
**包含元素**:
- Google 登录确认页面
- 用户账号选择
- 权限授权说明

### 10. logout-page.png
**功能**: 登出确认（未在 README 中使用）
**包含元素**:
- 登出确认对话框

## 📐 截图规格

- **分辨率**: 1920x1080 或更高
- **格式**: PNG
- **质量**: 高清，文字清晰可读
- **浏览器**: Chrome/Edge
- **缩放**: 100%

## 🎨 截图技巧

### 推荐使用的截图工具

**Windows**:
- Snipping Tool (Windows 自带)
- ShareX (开源免费)
- Greenshot

**macOS**:
- Cmd + Shift + 4 (系统自带)
- CleanShot X

**跨平台**:
- Flameshot (Linux/Windows)
- Browser DevTools (截取完整页面)

### 截图最佳实践

1. **清理数据**: 使用示例数据，避免真实敏感信息
2. **完整界面**: 确保包含所有重要UI元素
3. **合适的内容**: 显示有意义的示例数据
4. **统一风格**: 所有截图使用相同的浏览器和主题
5. **高清画质**: 使用原始分辨率，不要压缩

## 🔄 更新截图

当需要更新截图时：

1. 确保应用运行在最新版本
2. 使用测试账号和示例数据
3. 保持文件名不变（以便 README 自动更新）
4. 检查文件大小（推荐 < 500KB）
5. 如果文件太大，使用工具压缩（推荐 TinyPNG）

## 📝 在 README 中引用

截图在 README.md 中的引用方式：

```markdown
![描述文字](./docs/screenshots/文件名.png)
*简短说明文字*
```

示例：
```markdown
![工作空间 Dashboard](./docs/screenshots/workspace-dashboard-page.png)
*工作空间首页，展示任务统计和最近项目列表*
```

## 🗂️ 文件命名规范

命名格式：`{功能}-{页面类型}.png`

- 使用小写字母
- 单词之间用连字符 `-` 分隔
- 以 `-page` 结尾（如果是完整页面）
- 描述性命名，易于理解

示例：
- ✅ `workspace-dashboard-page.png`
- ✅ `create-workspace-page.png`
- ✅ `member-team-page.png`
- ❌ `img1.png`
- ❌ `Screenshot_2025.png`

## 📊 截图使用统计

- **总截图数**: 10 张
- **README 中使用**: 9 张
- **文档中使用**: 9 张
- **未使用**: 1 张（logout-page.png）

## 🎯 待补充截图

目前暂无需要补充的截图。如果添加了新功能，请相应添加截图：

- [ ] 任务详情对话框
- [ ] 编辑任务页面
- [ ] 通知中心
- [ ] 用户个人资料页面
- [ ] 移动端响应式界面

---

最后更新：2025-10-08

