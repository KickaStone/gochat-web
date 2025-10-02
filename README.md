# GoChat Web

一个基于 Next.js、TypeScript 和 Tailwind CSS 构建的现代化在线聊天平台。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **开发工具**: ESLint

## 功能特性

- 🚀 现代化的用户界面
- 💬 实时聊天功能
- 👥 群组聊天支持
- 🔒 安全可靠的通信
- 📱 响应式设计

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
gochat-web/
├── app/                    # App Router 目录
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── not-found.tsx      # 404 页面
├── public/                # 静态资源
├── package.json           # 项目配置
├── tailwind.config.js     # Tailwind 配置
├── tsconfig.json          # TypeScript 配置
└── next.config.js         # Next.js 配置
```

## 开发计划

- [ ] 用户认证系统
- [ ] 实时消息功能
- [ ] 群组管理
- [ ] 文件分享
- [ ] 消息加密
- [ ] 移动端优化

## 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进项目。

## 许可证

MIT License
