<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo-light.svg">
    <img src="assets/logo-light.svg" alt="MENA Space Organization" height="120">
  </picture>
</p>

<p align="center">MENA Space Organization 的前端网站——在统一的双语体验中呈现约旦火星模拟任务、活动、研究、团队与非营利工作。</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb">
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white">
  <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white">
  <img alt="Frontend only" src="https://img.shields.io/badge/architecture-frontend--only-d6ad82">
  <img alt="License" src="https://img.shields.io/badge/license-All%20rights%20reserved-6f4732">
</p>

<p align="center">
  <a href="README.md">English</a> | <a href="README_CN.md">简体中文</a>
</p>

真实任务摄影、响应式交互以及精心设计的英语与阿拉伯语布局，让网站摆脱通用太空模板，成为具有鲜明 MENA 特征的公开记录。

## 界面预览

<p align="center">
  <img src="assets/website-preview.webp" alt="浅色主题的 MENA 首页，展示约旦类火星地貌中的宇航员" width="1200">
</p>

<p align="center"><sub>浅色主题 · 桌面端首页 · 截取自实际运行的应用</sub></p>

界面还包含深色主题、移动端导航、阿拉伯语 RTL 布局、触控友好的图库、横向滚动团队区、重点活动、合作伙伴展示、联系方式与捐赠流程。

## 适用人群

| 如果你是… | 从这里开始 |
|---|---|
| 希望了解 MENA 工作的访客 | 浏览首页、活动记录、项目、研究和团队页面 |
| 维护已批准内容的编辑 | 更新 `src/content/` 中的类型化记录和 `public/images/` 中的媒体 |
| 开发界面的工程师 | 在本地运行项目，然后从 `src/App.tsx` 中的路由开始工作 |

## 核心亮点

- 适配手机、平板、笔记本和大屏幕的响应式布局。
- 英语和阿拉伯语内容，以及经过专门设计的 RTL 导航和排版。
- 独立的浅色与深色首页图片，并持久保存主题选择。
- 以活动为重点的首页叙事，使用真实任务摄影素材。
- 团队轮播、可筛选图库、灯箱、合作伙伴展示和交互式星空。
- 独立的捐赠、联系、活动、项目、研究和团队成员页面。
- 键盘焦点状态、减少动画支持和适合触控的控件尺寸。
- 可选的 Gemini 助手，使用本地 `public/mena_kb.txt` 知识库。

## 快速开始

要求：Node.js 20 或更高版本，以及 npm。

```bash
git clone https://github.com/RKA14406/mena-website.git
cd mena-website
npm install
npm run dev
```

打开 `http://localhost:3000/`。Vite 服务器也会监听本地网络，因此可直接进行多设备测试。

## 网站维护

验证并构建当前界面：

```bash
npm run lint
npm run build
npm run preview
```

构建结果是位于 `dist/` 的静态生产包；项目不包含私有应用后端。

如需新增或修改已批准内容，请编辑对应的类型化集合：

```text
src/content/events.ts      → 活动卡片和活动页面
src/content/activities.ts  → 项目和项目页面
src/content/team.ts        → 团队卡片和成员页面
src/content/partners.ts    → 首页合作伙伴 Logo
```

将引用的媒体放入 `public/images/`，确保公开表述均有已批准记录支持，并在内容需要独立页面时于 `src/App.tsx` 注册路由。

<details>
<summary>启用可选的 Gemini 助手</summary>

将 `.env.example` 复制为 `.env.local`，然后设置：

```env
VITE_GEMINI_API_KEY=your_restricted_key
```

未配置密钥时，网站其余部分仍可正常工作，助手会显示备用联系方式。

</details>

```mermaid
flowchart LR
  Content["类型化内容记录"] --> UI["React 路由与组件"]
  Media["公共图片库"] --> UI
  UI --> Vite["Vite 生产构建"]
  Vite --> Browser["响应式双语网站"]
```

## 安全

- 切勿提交 `.env` 或 `.env.local`；两者均已被忽略。
- 所有 `VITE_` 值都会被嵌入浏览器 JavaScript。请按 API 和允许来源限制 Gemini 密钥；正式使用前，也可将 AI 请求移至服务端代理。
- 捐赠结算会交由 PayPal 完成，本前端不收集银行卡号。
- 联系表单内容会保留在访客浏览器中，直到访客选择通过 WhatsApp 或电子邮件发送。

## 贡献

创建职责单一的分支，确保组织相关表述都有已批准材料支持，并在打开拉取请求前运行两项必要检查：

```bash
npm run lint
npm run build
```

不要提交生成的 `dist/`、视觉审计截图、环境文件或部署压缩包。

## 许可证

项目尚未声明开源许可证。除非仓库所有者添加许可证文件，否则 MENA Space Organization 保留所有权利。
