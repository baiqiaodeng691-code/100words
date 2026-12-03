百词斩学习体验优化交互原型｜GitHub Pages 手机端交互修复版

一、部署文件结构
- index.html：网站入口
- app.js：交互脚本（事件代理，无 HTML 行内 onclick）
- styles.css：页面样式
- assets/：练习插画素材
- 素材参考/：原始设计参考图，可保留作留档
- .nojekyll：让 Pages 按静态文件直接发布

二、GitHub Pages 部署步骤
1. 下载并解压本 ZIP。
2. 将解压后的全部文件和文件夹上传到仓库的发布目录根目录，或上传至 /docs 发布目录。
3. 确认 index.html、app.js、styles.css、assets/ 位于同一层级。
4. 在仓库 Settings → Pages 中选择正确的分支和发布目录。
5. 使用 GitHub Pages 地址打开网页：https://<用户名>.github.io/<仓库名>/。

请不要只把 ZIP 文件上传到仓库而不解压，也不要使用 GitHub 仓库代码预览页或 raw 文件地址来代替 Pages 网站。

三、本次手机端兼容修复
- 去掉旧版脚本中的可选链语法，并使用传统 scrollTo 调用，降低旧版 iOS Safari / WebView 的脚本解析与 API 兼容风险。
- 将静态页面和动态练习模板中的行内 onclick 改为 data-action 事件代理，由外部 app.js 统一监听。
- 将输入框同步改为外部 input 事件监听。
- 将大段 Base64 图片字符串移出 JavaScript，改为从 assets/ 目录读取，降低移动端脚本解析开销。
- CSS 和 JS 拆分为 styles.css 与 app.js，使用相对路径及 defer 加载，适配 GitHub Pages 项目子路径。
- 增加 touch-action、iOS 滚动回退、安全区和视口高度兼容处理。

四、验证情况
已使用 iPhone 与 Android 手机视口进行自动化交互测试，覆盖主页模式切换、课程页、雅思选择题广告卡、答错重选、复习卡、四轮训练入口及输入题同步；测试过程中无 JavaScript 运行错误。

本原型为前端交互演示，学习记录、课程与答题数据仍为模拟数据，未连接账号、云端数据或真实支付。
