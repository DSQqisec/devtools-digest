# DevTools Digest — 部署指南

## 快速部署到 Vercel（5分钟）

Vercel 提供免费部署，自动 HTTPS，全球 CDN，以及免费子域名（`.vercel.app`）。

### 方法一：一键部署（最简单）

1. **将代码推送到 GitHub**

```bash
cd g:/installskills/devtools-digest
git add -A
git commit -m "Initial commit: DevTools Digest"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/devtools-digest.git
git push -u origin main
```

2. **部署到 Vercel**

- 打开 [vercel.com](https://vercel.com)，用 GitHub 登录
- 点击 "Add New Project"
- 选择 `devtools-digest` 仓库
- 直接点击 "Deploy"（不需要配置任何环境变量）
- 等待 1-2 分钟，你的网站就会上线！

3. **你的网站地址**

部署完成后你会得到一个类似这样的地址：
```
https://devtools-digest.vercel.app
```

### 方法二：Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 在项目目录中登录
vercel login

# 部署
cd g:/installskills/devtools-digest
vercel

# 生产部署（正式环境）
vercel --prod
```

### 后续：购买自定义域名

等网站稳定后，可以购买自定义域名：

1. 去域名注册商购买域名（Namecheap / Cloudflare / 阿里云）
2. 在 Vercel 项目中：Settings → Domains → 添加你的域名
3. 按照提示配置 DNS 记录（CNAME 或 A 记录）

---

## 本地开发

```bash
cd g:/installskills/devtools-digest
npm install
npm run dev
```

访问 http://localhost:3000

---

## 生产构建

```bash
npm run build
npm start
```

---

## 环境变量（可选）

当前项目不需要环境变量。如果后续需要接入广告或分析服务：

```bash
# .env.local 示例
NEXT_PUBLIC_ADSENSE_ID=ca-pub-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_ANALYTICS_ID=G-XXXXXXXXXX
```

---

## 常见部署问题

| 问题 | 解决方案 |
|------|----------|
| 部署后页面空白 | 检查构建日志，确认没有 TypeScript 错误 |
| 文章不显示 | 确认 `content/blog/` 文件夹随代码一起提交 |
| 404 | Vercel 会自动处理，检查 URL 是否正确 |
