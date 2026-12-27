# 更新记录

## 未发布

- 调整结构预览的行距和配图占位，补充 macOS 和 Linux 中文字体回退，减少缺字和遮挡。PPTX 仍沿用模板字体。
- 仓库正式更名为 [FigMeet](https://github.com/YueQiandesedianzi/FigMeet)。同步更新中英文安装说明、版本与示例链接、工作台、DSH 侧栏、桌面窗口和样页库。现有用户可[在原目录更新远程地址](README.md#安装工作台)，插件标识、配置项、历史记录和命令行接口保持兼容。
- 中英文首页新增本地制稿动图、成稿、分步图解和[离线交互导览](docs/tour.html)。加入由模拟周报均值生成的 CSV，可复现图片与可编辑图表同页的结果。
- 两版支持直接排版、对照图和拆页、旧稿按页复用、局部替换、保存进度及按来源重核。加入 Word 整表与插图、PDF 框选、静态 SVG、TIFF、Excel、CSV 和 PPTX 选材。
- AI 梳理前逐项确认发送范围。可调整短标题和图片用途，导出前检查实际 PPTX。可选 LibreOffice 生成静态分享副本。
- 新增「梳理需求」。DSH 在原会话使用 `/ppt-grill-me`，独立版提供临时问答面板。首次梳理一个材料目录时可以填入制稿指令，候选要点仍需核对来源。
- DSH 微调页支持按需附加截图、文字、关联数据和全稿标题大纲。预览时可以删减记录，确认后仅加入当前对话草稿。
- 新增独立 Web 入口，与 DSH 插件复用工作台、样页库和制稿流程。中英文安装说明展示两种入口的启动画面。
- DSH 插件支持在编辑页展开当前会话，与普通聊天共用消息和回复。安装说明沿用已有配置目录。
- 中英文 README 增加 70 秒模拟周报演示、逐步操作截图和样页图鉴，说明原生对象和样页图片的编辑范围。
- 修正「左图右文」预览中图文错位的问题。桌面界面测试兼容不同解压目录和 X11 窗口初始化时机。
- 组会样页库提供 127 张模拟样页、200 张表征单图和独立导出脚本。
- DSH 首页可直接试用两份模拟稿，按类查看样页。编辑器按标题与编号显示样页，桌面工作台可打开同一份离线样页库。
- 移除旧版操作动图、选版截图、社交预览候选图和过期说明。[v0.1.4 首页验收记录与旧版素材](https://github.com/YueQiandesedianzi/FigMeet/blob/8d9879ce69a6ac013de7b89aa1d62af934a6511c/docs/readme-validation.md)仍可查阅。
- 修正桌面工作台跨平台显示同名提纲时的目录标注。

## [v0.1.4](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.4)

- 优化中英文首页，统一封面与架构图的视觉风格，突出 DSH 演示、安装入口及实拍界面。
- 整理两套 DSH 示例的试用入口，保留可编辑成品预览和独立的 12 页 Python 示例。

## [v0.1.3](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.3)

- 中英文首页展示 DSH 工作台截图和实际导出的汇报样例，更早提供 DSH、Python 和 Agent Skill 入口。
- 新增模拟拉伸实验周报，提供原始记录、对比曲线、可编辑 PPTX 和四页预览。
- 发布版源码和 DSH 示例包均包含积木桥与模拟拉伸实验两套案例。另附 Python 生成的 12 页示例 PPTX。

## [v0.1.2](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.2)

- DSH 成为主要入口，首页突出内嵌演示和安装说明。
- 整理旧截图、可再生成的样例和报告导出件，保留正式版本的实验记录。

## [v0.1.1](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.1)

- 清理测试 PPTX 的继承署名与本机路径，并提供经过复核的 12 页示例附件。

## [v0.1.0](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.0)

- 首个公开版本，包含 DSH 工作台、Python 生成器、Tkinter 工作台和 Agent Skill。
