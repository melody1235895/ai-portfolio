# 李彦凯 · 个人 AI 作品集网站（Vue 3 + LiquidGlass-Vue 版）

基于 **Vue 3.5 + Vite 7 + Tailwind CSS v4 + `@thegw/liquidglass-vue`（WebGL2 实时折射液态玻璃组件库）** 构建的个人 AI 作品集网站，面向 **前沿部署工程师（FDE）** 与 **AI 应用开发工程师** 双线求职。

## 核心特性
- **WebGL2 实时液态玻璃 UI**：使用 `GlassCard`、`GlassCarousel`、`GlassTabs`、`GlassButton`、`GlassActionButton`、`GlassSlider`、`GlassSelect`、`GlassSwitch`、`GlassAccordion`、`GlassDialog`、`GlassSlideToConfirm`、`GlassInput`、`GlassToaster` 及 `sweepPage()` 光学波浪转场。
- **日间水晶 / 夜间极光双主题**：默认日间高亮水晶折射模式，右上角一键触发 `sweepPage` 光学扫幕切换暗黑极光模式。
- **内置交互实验室**：
  - 白盒 RAG 评测实验室（真实 `alpha_sweep.json` 数据滑杆 + 9 轮消融归因）
  - 服装外贸确定性算价智能体沙盒（官方样例 `12.50 → 15.81 → 18.18` 精确复现）
  - 4 套严格脱敏的 B 端 FDE 交付成品展厅（尽调卡 / 财务工作台 / ERP 风险预警 / 毕设数仓 + MCP）
  - AI 简历分身问答窗 & 两页 PDF 简历一键查看/下载

## 本地开发与构建

```powershell
# 1. 安装依赖（如本机设置了无效代理可先清空 HTTP_PROXY/HTTPS_PROXY）
npm install

# 2. 启动开发服务器
npm run dev

# 3. 类型检查与生产打包（输出到 dist/）
npm run build

# 4. 本地预览生产包
npx vite preview --host 127.0.0.1 --port 8765
```

## 一键公网免费部署
执行 `npm run build` 后，直接将生成的 `dist/` 文件夹上传即可：
- **Cloudflare Pages**（国内访问快）：`dash.cloudflare.com` → **Workers & Pages → Create → Pages → Upload assets** → 拖入 `dist/` 文件夹，10 秒生成永久免费 HTTPS 链接。
- **Vercel / GitHub Pages**：推送仓库到 GitHub 后，Build Command 填 `npm run build`，Output Directory 填 `dist` 即可自动部署。
