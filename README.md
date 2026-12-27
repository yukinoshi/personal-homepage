# 邹礼 · yukino

[访问个人主页](https://personal-homepage-ten-opal.vercel.app/)

原生 HTML、CSS 和 JavaScript 静态站点。无需构建，字体和图片都不依赖外部服务。

## 本地预览

直接打开 `index.html` 即可查看。也可以在仓库根目录启动本地服务器。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

访问 [localhost:8000](http://localhost:8000) 可以测试岗位示例、导航、深色模式和复制邮箱。浏览器禁止写入剪贴板时，可以手动复制页面上的邮箱。

## 更新内容

- `index.html` 包含个人简介、项目、经历、开源贡献和联系方式。变更工作状态时，同步修改首屏的 `.now` 和经历列表 `.timeline` 的第一项。
- 打招呼助手的示例保存在 `#greeting-assistant` 内。访客通过单选按钮切换三条预写的示例，键盘可用方向键操作。页面不上传简历，也不调用模型或发送消息。
- `style.css` 控制排版、配色和响应式布局，两套主题的颜色变量在文件开头。
- `main.js` 处理主题偏好、邮箱复制和导航高亮。
- `assets/yukino.svg` 用作站点标志和图标，`assets/desk.webp` 是首屏插画。GitHub 和 Bilibili 图标来自 [Simple Icons](https://simpleicons.org/)。

仓库已连接 Vercel。推送到 `main` 会触发主页的正式部署。
