# 邹礼 · Yuki

[中文主页](https://personal-homepage-ten-opal.vercel.app/) · [English](https://personal-homepage-ten-opal.vercel.app/en/)

原生 HTML、CSS 和 JavaScript 静态站点。无需构建，字体和图片都不依赖外部服务。

## 本地预览

直接打开 `index.html` 即可查看。也可以在仓库根目录启动本地服务器。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

访问 [中文页](http://localhost:8000) 和 [英文页](http://localhost:8000/en/) 可以测试语言切换、岗位示例、页面导航、日夜主题和复制邮箱。浏览器禁止写入剪贴板时，可以手动复制页面上的邮箱。

## 更新内容

- `index.html` 和 `en/index.html` 是两份可独立访问的静态页面，共用样式、脚本和素材。编辑内容时同步修改中英文页，保留相同的栏目 ID。工作状态在首屏的 `.lead` 和 `.timeline` 的第一项，分享摘要在 `<head>` 里。
- 打招呼助手的示例保存在 `#greeting-assistant` 内。每个岗位各有一条普通版和一条简短版，均为预写示例。访客可用方向键切换岗位，用空格切换「短一点」。当前标签页会记住这两项选择，切换语言后可以继续对照。页面不上传简历，也不调用模型或发送消息。
- `style.css` 控制排版、配色和响应式布局，两套主题的颜色变量在文件开头。
- `main.js` 处理主题偏好、邮箱复制、导航高亮、语言切换时的章节定位、深圳时间和像素场景互动。默认使用夜景，访客的手动选择会保存在浏览器中。
- `assets/yukino.svg` 是像素猫标志，`assets/shenzhen-night.webp` 和 `assets/shenzhen-day.webp` 分别是夜景与日景。GitHub 和 Bilibili 图标来自 [Simple Icons](https://simpleicons.org/)。
- `assets/projects.svg` 横向排列六个像素图标。项目标题的 `.pixel` 类用背景位置选取对应图标。
- `assets/share.jpg` 是中英文共用的 1200 × 630 分享封面。如果更换域名，同步更新两页的 canonical、hreflang 和 Open Graph 链接。

仓库已连接 Vercel。推送到 `main` 会触发主页的正式部署。
