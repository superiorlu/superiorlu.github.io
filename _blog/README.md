# NeoLu 的博客

网站在 [blog.aisa.top](https://blog.aisa.top/) 发布。这里保存可编辑的文章、主题设置和依赖锁文件。五篇早期文章由已公开的 HTML 还原，保留原地址和代码示例。旧版的 Hello World 示例保留在原地址，不计入文章列表。

## 本地预览

使用 Node.js 24 和 Python 3，在本目录执行以下命令。

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

在浏览器打开 http://127.0.0.1:8000/ 。预览完成后按 Ctrl+C 退出。根目录原有的独立演示页 dashboards.html 不在预览目录内。

## 更新和发布

1. 文章保存在 source/_posts/ 下，新增内容可使用 Markdown。按原文件的格式填写标题、上海时间的日期、摘要和标签。文件名与日期共同决定链接。
2. 修改作者、导航或联系方式时，同步检查 _config.yml、_config.next.yml 和 source/_data/ 下的模板。
3. 执行 npm run publishFiles。脚本在本地重新生成页面，检测文章、搜索地址、内部链接及静态资源，全部通过后才把所需文件复制到上一级的网站目录。此命令不会推送。删除或改名旧文章时应另行检查旧链接和归档。
4. 核对 git diff 和 git status，保留 CNAME，确认后将源稿与生成结果一起提交到 master。上线后复查首页、文章、关于页和搜索。

NexT 主题来自 [hexo-theme-next](https://github.com/next-theme/hexo-theme-next)，保留原署名和主题链接。主题、Font Awesome 与站内搜索的许可文件随公开资源放在 vendor 目录内。

## 小天才 T1 免费试读

独立页位于 [/t1/](https://blog.aisa.top/t1/)，原文在开头和文末分别链接到页面和阅读区。源文件在 `t1/`。常规构建会预渲染正文并生成交互脚本、样式和媒体文件，使用上面的同一套发布流程。安装依赖时需保留开发依赖。

`t1/media.mjs` 只列出已经脱敏的公开图片及前三页 PDF。试读 PDF 更新后请先检查页数、附件和链接，再同步更新 `t1/build.mjs` 里的校验值。原始照片和付费资料请留在仓库外。
