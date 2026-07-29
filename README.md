# 邹礼 - 个人主页

AI Agent 全栈开发者个人主页，可直接部署到 Vercel。

## 本地预览

直接用浏览器打开 `index.html` 即可。

## 部署到 Vercel

### 方式一：Vercel CLI（推荐）

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 进入项目目录
cd personal-homepage

# 3. 一键部署
vercel

# 4. 生产部署（确认无误后）
vercel --prod
```

### 方式二：GitHub + Vercel

1. 把 `personal-homepage` 目录推到 GitHub 仓库
2. 到 [vercel.com](https://vercel.com) 用 GitHub 登录
3. 点击 **Add New Project** → 选择你的仓库
4. Framework 选 **Other**，直接点 Deploy

几分钟后你就能拿到 `xxx.vercel.app` 的公网链接。

## 文件说明

| 文件 | 用途 |
|------|------|
| `index.html` | 个人主页（单文件，含全部样式） |
| `vercel.json` | Vercel 部署配置 |

## 自定义

- 修改 `index.html` 中的文字内容即可更新页面
- 样式都在 `<style>` 标签里，改颜色、字体直接改 CSS 变量
