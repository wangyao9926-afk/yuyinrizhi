# Novu 官网复刻

一个以 React、Vite 与 GSAP 实现的 Novu 风格产品展示页。项目重点还原了深色首屏、玻璃拟态导航、平滑滚动、滚动驱动的手机界面叙事，以及可拖拽的功能卡片轮播。

> 本项目为前端视觉与交互练习，不隶属于或代表 Novu 官方。

## 在线预览

部署完成后，请在此处填写 Netlify 站点地址。

## 主要功能

- 黑色沉浸式首屏与 GSAP 标题入场动画
- 固定毛玻璃导航栏，并会随滚动自动切换浅色/深色主题
- Lenis 平滑滚动，与 GSAP ScrollTrigger 同步
- 桌面端吸附式滚动叙事：文案和手机界面随滚动逐段切换
- 五张功能卡片组成的横向轮播，支持按钮切换与鼠标拖拽
- 支持键盘操作、焦点样式与“减少动态效果”系统偏好

## 技术栈

- React 19 + TypeScript
- Vite 8
- GSAP / ScrollTrigger / `@gsap/react`
- Lenis
- Lucide React

## 本地运行

要求：Node.js 24 或更高版本。

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览。

## 可用命令

```bash
# 代码检查
npm run lint

# 类型检查
npm run typecheck

# 生成生产构建
npm run build

# 本地查看生产构建
npm run preview
```

## 部署到 Netlify

本项目已配置为标准 Vite 静态站点。在 Netlify 导入 GitHub 仓库时使用：

| 配置项 | 值 |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `24` |

每次推送到默认分支后，Netlify 会自动构建并更新站点。

## 目录说明

```text
src/             页面组件与样式
public/assets/   页面使用的图片与视频资源
DESIGN.md        视觉、布局与动效规范
```
