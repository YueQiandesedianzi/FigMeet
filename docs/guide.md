# FigMeet · 图文操作手册

[项目首页](../README.md) · [安装](#安装工作台) · [直接排版](#先用手头的材料排一页) · [梳理周报](#从自己的材料开始) · [样页库](#组会样页库) · [数据说明](#数据流向与使用边界) · [English](guide.en.md)

演示全部使用模拟材料和预设回复。部分操作图保留了更名前的页眉，按钮位置可对照使用。点击截图可放大。

## 视频演示

<a name="演示视频"></a>

[![六个工作台画面依次展示导入、原文核对、选版、导出、原生图表和样页库。点击打开中文字幕视频。](../assets/readme/guide/preview.gif)](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/main/assets/readme/guide/tour.mp4)

[MP4 文件页](../assets/readme/guide/tour.mp4) · [当前独立版首页](../assets/readme/guide/standalone.png)

视频展示原有制稿流程，附中文字幕，无声。新版选材与分享见下方截图。演示在本地运行实际插件和生成器，使用模拟材料、预设文件夹和预设要点，未调用在线模型。

<details>
<summary>按时间查找操作</summary>

| 时间 | 视频内容 | 对应图解 |
| --- | --- | --- |
| 00:00 | 打开曲线图与周报原文 | [定位记录](#从自己的材料开始) |
| 00:14 | 对照第 5 行核算差值 | [确认要点](#review) |
| 00:25 | 切换两种图文布局 | [逐页选版](#layouts) |
| 00:34 | 修改副标题、导出、查看备注 | [微调与导出](#export) |
| 00:45 | 导入图表和示意图 | [原生对象](#导入原生图表和示意图) |
| 00:51 | 选色、导出三页样例包、重新打开 | [组会样页库](#组会样页库) |

</details>

## 先用手头的材料排一页

独立版和 DSH 插件版都可以直接排版。**没有模型、组模板或文字记录也能用。** 下面的模拟案例比较两组样品在 100% 应变下的应力，与后面示例中的平均峰值是两个不同指标。

| 两张图做对照 | 只改上周的一页 |
| :---: | :---: |
| [![选择矢量曲线和柱状图，同页写一句结论](../assets/readme/guide/weekly-board.png)](../assets/readme/guide/weekly-board.png) | [![打开普通 PPTX，按缩略图选择含原生图表与表格的旧页](../assets/readme/guide/weekly-slides.png)](../assets/readme/guide/weekly-slides.png) |

1. 多选或拖入文件，也可以粘贴截图。点 **＋** 把图放进本页。相似文件名会提示对比版本，工作台保留原文件。
2. 选 **同页对比** 或 **每图一页**。一页最多排四个对象。点图可移到最前、替换或仅作出处。直接写短标题，结论留空也能导出。
3. 要接着上周讲，点 **沿用上周 PPT**，从缩略图选页。可沿用整页、只取版式或提取单个对象。替换时保留原图框，导出新文件。
4. 点 **检查并导出** 看实际 PPTX 的页数、图片、图表、表格和内嵌数据。工作稿保留可编辑对象，静态副本需要本机安装 LibreOffice。

| 发给模型之前 | 发给他人之前 |
| :---: | :---: |
| [![勾选一个 Word 段落和两张图的索引](../assets/readme/guide/weekly-scope.png)](../assets/readme/guide/weekly-scope.png) | [![核对五页对象、内嵌工作簿及演讲者备注](../assets/readme/guide/weekly-share.png)](../assets/readme/guide/weekly-share.png) |

**预览、上页展示和发给 AI 分开操作。** 生成静态副本会把每页变成图片。屏幕上能看到的实验结果、图中文字和其他敏感信息仍需人工核对。[查看格式支持、进度恢复与分享限制](../plugins/dsh-workbench/README.md#weekly)

<a name="sources"></a>

### 按文件类型选材

| Word 正文、整表和插图 | 相似文件并排比较 |
| :---: | :---: |
| [![Word 正文、整表和插图](../assets/readme/guide/weekly-word.png)](../assets/readme/guide/weekly-word.png) | [![相似文件并排比较](../assets/readme/guide/weekly-compare.png)](../assets/readme/guide/weekly-compare.png) |

| Excel 工作表与数据选区 | 从 PDF 页面框选图片 |
| :---: | :---: |
| [![Excel 工作表与数据选区](../assets/readme/guide/weekly-excel.png)](../assets/readme/guide/weekly-excel.png) | [![从 PDF 页面框选图片](../assets/readme/guide/weekly-pdf.png)](../assets/readme/guide/weekly-pdf.png) |

| 多帧 TIFF 选帧 | 保留图框替换旧图 |
| :---: | :---: |
| [![多帧 TIFF 选帧](../assets/readme/guide/weekly-tiff.png)](../assets/readme/guide/weekly-tiff.png) | [![保留图框替换旧图](../assets/readme/guide/weekly-replace.png)](../assets/readme/guide/weekly-replace.png) |

**接着上次排。** 系统目录可保存进度，重新打开后刷新，逐条[核对有变化的引用](../assets/readme/guide/weekly-recheck.png)。拖入或经浏览器选择的文件是快照。先保存清单，下次按原文件名和相对路径重选原件，再载入清单。

**复现首页动图。** 选入[三份模拟材料](../examples/dsh-materials-report/materials/)。先放 PNG，预览 [CSV 选区](../assets/readme/guide/tensile-data.png)，选柱形图，点「放入本页」并[补上结论](../assets/readme/guide/tensile-board.png)。[检查导出](../assets/readme/guide/tensile-check.png)时应看到 1 张图片和 1 个图表。[成稿](../assets/readme/guide/tensile-export.png)左侧每组只画一条代表曲线，右侧均值来自每组三次模拟记录。

## 选择入口

| 现在想做什么 | 从这里开始 | 需要准备 |
| --- | --- | --- |
| 手里只有几张图，或想接着上周改 | [本地排版](#先用手头的材料排一页) | 独立版或 DSH 插件，无需模型 |
| 想法零散，先确定汇报重点 | [梳理需求](#brief) | 任一版工作台和模型，无需先选文件夹 |
| 找一页合适的图、表或计划 | [按图挑版式](#组会样页库) | 浏览器即可看样页 |
| 试改现成的组会稿 | [打开模拟初稿](#试用示例)或兼容的工作台稿件 | [独立版或 DSH 插件](#安装工作台) |
| 从记录、图片生成周报 | [按原文确认要点](#从自己的材料开始) | 任一版工作台、模型和模板 |
| 已经写好 YAML 提纲 | [Python 生成器](#用-python-生成第一份-ppt) | Python 和根目录依赖 |

**获取当前版本**　用 GitHub 的 **Code → Download ZIP** 下载当前分支并解压，或克隆仓库。请保留 `standalone/`、`examples/`、`plugins/` 和 `scripts/` 的相对位置。[v0.1.4](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.4) 的安装包早于本版工作台和样页库。

<a name="科研汇报示例"></a>

## 试用示例

在[安装好的工作台](#安装工作台)首页点「拉伸实验周报」。试着把第 2 页的副标题改成「模拟拉伸结果对比」，导出后查看演讲者备注。试用已有初稿无需配置模型或生成模板。

![内置四页拉伸初稿依次展示进展、关键曲线、待核问题和下一步。](../examples/dsh-materials-report/overview.png)

| 内置模拟稿 | 适合练习 | 可编辑文件 |
| --- | --- | --- |
| [拉伸实验周报](../examples/dsh-materials-report/README.md) | 对照代表曲线与周报中的平均值 | [拉伸周报 · 4 页](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) |
| [积木桥承重对比](../examples/dsh-block-bridge/README.md) | 从第 4 页回查 Word 第 3 段 | [积木桥 · 4 页](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) |

<a name="brief"></a>

## 先把想法整理成制稿指令

> 下周组会五分钟。A、B 两组拉伸曲线都有，合成过程不讲，感觉结果太多了。

先确定听众需要做的决定。比如，要讨论下一轮优先复验哪组，就把时间留给能帮助选择的对照。中途改成三分钟，已经说过的「不讲合成」仍然保留。

| [独立版](../standalone/README.md#梳理需求) | [DeepSeek Harness 插件](../plugins/dsh-workbench/README.md#梳理需求) |
| :---: | :---: |
| [![独立版的想法、追问和待核指令](../assets/readme/guide/standalone-brief.png)](../assets/readme/guide/standalone-brief.png) | [![在第 2 页旁边继续梳理需求](../assets/readme/guide/dsh-brief.png)](../assets/readme/guide/dsh-brief.png) |
| 点「梳理需求」，可采用建议、自己补充或直接出指令。 | 打开「当前对话」，点「梳理需求」。也可在普通聊天里输入 `/ppt-grill-me` 后接想法。 |

**想提前结束就说「先出指令」。** [查看改成三分钟后的指令](../assets/readme/guide/dsh-brief-result.png)。截图使用模拟记录和本地模拟回复。

首次导入一个材料目录后，在「制稿指令」中填入核对过的文字，再点「AI 梳理本周材料」。指令帮助筛选和组织要点，实验结果仍需对应来源。已有明确要求时可以跳过追问，直接填写或留空。

<a name="工作台特色"></a>
<a name="为什么使用-group-meeting-ppt"></a>
<a name="用-dsh-从原始材料开始"></a>

## 从自己的材料开始

用同一份[模拟材料](../examples/dsh-materials-report/materials/)重新制作周报。**B 组平均峰值应力比 A 组高 3.4 MPa，这个差值从哪里来？**

### 1　定位原始记录

点「选择材料文件夹」，打开曲线图和周报。图中每组只画了一条代表曲线。[周报第 5 行](../examples/dsh-materials-report/materials/02-weekly-notes.md?plain=1#L5)列出了每组三次模拟的峰值，均值分别为 38.6 和 42.0 MPa。

| 原图预览 | 周报原文 |
| :---: | :---: |
| [![每组仅显示一条代表曲线](../assets/readme/guide/curve.png)](../assets/readme/guide/curve.png) | [![高亮第 5 行及两组三次模拟峰值](../assets/readme/guide/materials.png)](../assets/readme/guide/materials.png) |

也可按 Word 段落、整表、插图或 PDF 页码定位。扫描页没有文字层时，可在对应页手工补录。

<a name="review"></a>

### 2　核对要点

点「AI 梳理本周材料」，勾选曲线图与需要引用的记录，核对发送范围后点「确认并开始梳理」。选中「关键结果」，点右侧来源展开原文。核对 **42.0 − 38.6 = 3.4 MPa** 后，点「确认纳入」。文字有误可以先改写、保存，再确认。拖动要点可调整页序。

![左侧是四条汇报要点，右侧展开第 5 行，显示计算差值所用的两组数值。](../assets/readme/guide/review.png)

<a name="layouts"></a>

### 3　逐页选版

点「进入版式选择」。每条已确认要点默认对应一页，可改短标题。关联两到四张图时支持同页展示，超过四张自动分页。取消勾选的图仅作出处。第 2 页关联了一张曲线图，可以直接比较两种版式。想让读者沿横轴读数时选上图下文，讲解组间差值时可以把结论放在图右侧。

| 上图下文 | 左图右文 |
| :---: | :---: |
| [![曲线居中，差值在下方](../assets/readme/guide/wide-paper.png)](../assets/readme/guide/wide-paper.png) | [![左侧曲线与右侧结论并排](../assets/readme/guide/side-paper.png)](../assets/readme/guide/side-paper.png) |

纯文字页可选「要点通栏」或「要点与出处」。逐页确认后，点「生成 PPT 初稿」。

<a name="export"></a>

### 4　微调并导出

点「手动微调」，在画布上改副标题。右侧可以单独设定该文字框的字体和颜色。本页引用可以沿用初稿、按顺序编号或用括号显示来源。

![在第 2 页修改副标题，右侧参考文献格式设为顺序编码。](../assets/readme/guide/edit.png)

点「导出可编辑 PPT」，浏览器会下载一份新文件。下图是这次导出的第 2 页。**页脚保留简短编号，备注保留完整出处**，汇报时可以查第 5 行的数值和第 6 行的绘图口径。

![导出后渲染的第 2 页，左侧是两条代表曲线，右侧是 3.4 MPa 的差值，页底列出两条出处。](../assets/readme/guide/output.png)

> 第 2 页的演讲者备注　**资料出处**<br>
> 02-weekly-notes.md · 第 5 行<br>
> 02-weekly-notes.md · 第 6 行<br>
> 01-tensile-curves.png · 原图

准备换版时，先导出已微调的旧稿。使用「移除全稿来源」会同时清除全稿出处栏、参考文献位和备注中的来源段，建议先留一份带出处的稿件。

## 导入原生图表和示意图

在没有主图、图表或表格的内容页，选择要导入的原稿 PPTX 和页码。下面两种方式都能保留可编辑对象。

| 导入图表与表格 | 框选流程图 |
| :---: | :---: |
| [![同一页上的原生柱状图和三行表格](../assets/readme/guide/native.png)](../assets/readme/guide/native.png) | [![框选三个步骤和中间的箭头](../assets/readme/guide/diagram.png)](../assets/readme/guide/diagram.png) |

- **图表与表格**　「从原稿导入图表」可读入一张内嵌 XLSX 的原生图表、一张原生表格，或同时导入两者。导出后可在 PowerPoint 中改数据和单元格。
- **示意图**　「从原稿导入示意图」支持普通形状、文字和连线。框选时把每条连线的两端都选中。

[查看原生对象的导入条件和限制](../plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)

## 组会样页库

**127 张样页，200 张表征单图。** 其中 100 张是双图表征页，另有 27 张展示多图、三维、计划、表格和引文等版式。以下模拟案例独立于前面的拉伸周报。引文页仅演示格式。

在工作台首页点「浏览全部样页」，或在浏览器里打开解压后的 [index.html](../examples/synthetic-gallery/index.html)。GitHub 文件页只显示源码。点图可放大，在样页库搜索图上方的编号即可找到对应版式。

![按用途、类别或编号检索，顶栏可以切换组会样页、表征单图和已选样页。](../assets/readme/guide/gallery.png)

### 按图数和表征类型选版

| `W01` 单图 · 拉伸曲线 | `A01` 双图 · 曲线与重复性 |
| :---: | :---: |
| [![单图 · 拉伸曲线](../assets/readme/guide/W01.png)](../assets/readme/guide/W01.png) | [![双图 · 曲线与重复性](../assets/readme/guide/A01.png)](../assets/readme/guide/A01.png) |
| `W03` 三图 · 热转变与热稳定性 | `W06` 四图 · 体积变化与密度 |
| [![三图 · 热转变与热稳定性](../assets/readme/guide/W03.png)](../assets/readme/guide/W03.png) | [![四图 · 体积变化与密度](../assets/readme/guide/W06.png)](../assets/readme/guide/W06.png) |
| `E01` 流变 · 振幅与频率扫描 | `L03` 电位 · 分布与截线 |
| [![流变 · 振幅与频率扫描](../assets/readme/guide/E01.png)](../assets/readme/guide/E01.png) | [![电位 · 分布与截线](../assets/readme/guide/L03.png)](../assets/readme/guide/L03.png) |
| `X01` 三维 · 响应面 | `X03` 三维 · 衍射谱瀑布图 |
| [![三维 · 响应面](../assets/readme/guide/X01.png)](../assets/readme/guide/X01.png) | [![三维 · 衍射谱瀑布图](../assets/readme/guide/X03.png)](../assets/readme/guide/X03.png) |

### 研究经历、排期和周报

| `Y01` 研究历程 | `Y02` 复验路线 |
| :---: | :---: |
| [![研究历程](../assets/readme/guide/Y01.png)](../assets/readme/guide/Y01.png) | [![复验路线](../assets/readme/guide/Y02.png)](../assets/readme/guide/Y02.png) |
| `Y03` 甘特图 | `Z08` 本周进展与下周计划 |
| [![甘特图](../assets/readme/guide/Y03.png)](../assets/readme/guide/Y03.png) | [![本周进展与下周计划](../assets/readme/guide/Z08.png)](../assets/readme/guide/Z08.png) |
| `Z01` 单表 · 性能汇总 | `Z02` 双表 · 调湿前后对照 |
| [![单表 · 性能汇总](../assets/readme/guide/Z01.png)](../assets/readme/guide/Z01.png) | [![双表 · 调湿前后对照](../assets/readme/guide/Z02.png)](../assets/readme/guide/Z02.png) |
| `Z03` 三表 · 分项排名 | `Z05` 文献图例 · 页底引文 |
| [![三表 · 分项排名](../assets/readme/guide/Z03.png)](../assets/readme/guide/Z03.png) | [![文献图例 · 页底引文](../assets/readme/guide/Z05.png)](../assets/readme/guide/Z05.png) |

### 调整配色与导出单图

点开 `A01`，选择橙黑配色，再点「图 a」。可切换坐标字体，导出 PNG、SVG 或模拟数据 CSV。整页预览可开关页底结论。其他配色包括蓝红、青橙、靛紫、蓝金和墨绿。

![橙黑配色的单张拉伸曲线，图下有坐标字体选项和 PNG、SVG、CSV 导出按钮。](../assets/readme/guide/single.png)

### 将样页组合成稿

在 `A01`、`X01`、`Y03` 上分别点「加入样页」，进入「已选样页」，用箭头排序，导出三页样例包。在仓库根目录运行下面的命令，ZIP 路径按实际位置填写。

```sh
python -m pip install -r requirements.txt
python examples/synthetic-gallery/render.py meeting-samples-3.zip --out out/samples
```

在工作台点「打开 PPT 初稿」，选择 `out/samples/synthetic-01.pptx`。

| 选好三页并导出 ZIP | 打开生成的 PPTX |
| :---: | :---: |
| [![拉伸对比、三维响应面与甘特图按加入顺序排列](../assets/readme/guide/selected.png)](../assets/readme/guide/selected.png) | [![三页样例稿，第 2 页为三维响应面](../assets/readme/sample-editor.png)](../assets/readme/sample-editor.png) |

**可编辑范围**　标题、模拟标识和结论是独立文字。每页图区是一张合成图片，表格、坐标轴和甘特条随图一起移动。想改图内颜色和字体，回样页库调整后再导出。

工作台刷新后会清空选页记录。要跨会话选页，先点「保存离线版」，再打开保存的 HTML 选页。[选页、数据导出和自动分册](../examples/synthetic-gallery/README.md)

<a name="安装-dsh-工作台"></a>

## 安装工作台

<details>
<summary>改名后，已安装的插件和历史记录怎么办？</summary>

按[安装说明](../README.md#安装工作台)更新 Git 远程地址即可，无需移动本地目录。DSH 的 `link:` 仍指向原目录。插件注册名 `@local/group-meeting-ppt-workbench`、技能与快照标识 `group-meeting-ppt`、`GROUP_MEETING_PPT_*` 环境变量都保持兼容。历史版本附件也沿用发布时的文件名。

</details>

**两种方式选一种。** 两版共用同一套工作台，导入材料、确认要点、逐页选版和微调导出的位置相同。下图是两种安装方式的实际启动界面，点图可放大。

| [独立安装](#standalone) | [装进 DeepSeek Harness](#dsh) |
| :---: | :---: |
| [![独立版首页，包含材料入口、两份模拟稿和样页库](../assets/readme/guide/standalone.png)](../assets/readme/guide/standalone.png) | [![DSH 左侧选中FigMeet · 组会 PPT，右侧为同一首页](../assets/readme/guide/dsh-installed.png)](../assets/readme/guide/dsh-installed.png) |
| 在浏览器直接做 PPT，无需安装 DSH | 保留 DSH 侧栏，可在改稿时继续原对话 |

在完整仓库的根目录打开终端。以下命令使用 Windows PowerShell，两种方式都需要 Python 3。先试「拉伸实验周报」时无需模型。

<a name="standalone"></a>

### 方式一　独立安装

准备 Node.js 22 或更高版本和 npm。

```powershell
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone start
```

在本机浏览器打开终端打印的完整地址。下次只需执行最后一行。独立版默认使用[示例模板](../examples/dsh-block-bridge/group-meeting.pptx)，如需 AI 梳理再[配置模型和材料目录](../standalone/README.md)。

<a name="dsh"></a>

### 方式二　安装 DSH 插件

已有 DSH Web 就沿用平时聊天的配置。如果尚未安装，可用 Node.js 24.24 和 `npm install -g @deepseek-ai/dsh` 安装。以下命令使用仓库里的示例模板。

```powershell
dsh --version
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:GROUP_MEETING_PPT_TEMPLATE = (Resolve-Path 'examples/dsh-block-bridge/group-meeting.pptx').Path
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

打开终端显示的完整地址，点击左侧「FigMeet · 组会 PPT」。`link:` 会引用当前源码目录，请保留该目录。已有链接的用户更新源码后，重启 DSH 并刷新页面即可。从材料生成周报时，在 DSH 中设置默认模型。[安装与排错](../plugins/dsh-workbench/README.md#本机安装)

### 边改 PPT 边对话

先在 DSH 左侧打开一条会话，再进入「FigMeet · 组会 PPT」，点页顶的 **当前对话**。在第 2 页询问「这页结论能否更短」，就可以在普通聊天里接着问「下一步怎么验证」。两边共用一条会话。收起面板会保留正在编辑的内容，切换主页面前请先导出草稿。

![第 2 页旁保留原会话，可选择梳理需求或附加当前页](../assets/readme/guide/dsh-chat.png)

### 把这一页带进对话

在「手动微调」里打开第 2 页，点输入框旁的 **附加当前页**。四项默认都不勾选。可以只选文字，也可以一起附上截图、这页的实验数据或整份 PPT 的标题大纲。预览时可直接删减数据。

| 选择并预览 | 在普通聊天中接着问 |
| :---: | :---: |
| [![第 2 页的截图、文字与模拟记录已勾选，大纲未选](../assets/readme/guide/dsh-attach.png)](../assets/readme/guide/dsh-attach.png) | [![发送后，同一条会话显示截图、引用内容和回复](../assets/readme/guide/dsh-session.png)](../assets/readme/guide/dsh-session.png) |

点「加入输入框」后仍是草稿，检查无误再发送。截图包含画布上可见的内容，需要支持图片输入的模型。**只有发送后，另一窗口才会看到消息。** 上图为 DSH 插件和本地模拟回复。独立版保留制稿功能，不连接 DSH 会话。[附件范围与隐私](../plugins/dsh-workbench/README.md#附加当前页)

<a name="其他使用方式"></a>

## 用 Python 生成第一份 PPT

<details>
<summary>已有 YAML 提纲时，继续使用原有的命令行或桌面工具</summary>

已有提纲时可以独立运行 Python 生成器。用[示例提纲](../assets/demo_brief.yaml)和 `lab` 模板生成 12 页演示稿，或[直接查看 12 页示例文件](https://github.com/YueQiandesedianzi/FigMeet/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)。

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

运行 `python scripts/workbench.py` 打开原有的桌面提纲编辑器，调整[大纲页序](../assets/readme/guide/desktop.png)或[模板颜色与字体](../assets/readme/guide/template.png)。

- 对照[版式字段](../references/layout-library.md)填写提纲。`--history-dir` 可保存历史快照，`--slide N` 可单独重建第 N 页。
- 用 [template_wizard.py](../scripts/template_wizard.py) 提取参考模板的颜色和字体。需要智能体整理提纲时，参见 [SKILL.md](../SKILL.md)。

</details>

## 数据流向与使用边界

- 样页库在本地绘图，不读取研究材料。公开演示只使用模拟内容，请把自己的初稿、原始记录和输出保留在本机。
- 勾选后，材料梳理仅发送本次选中的文件名、定位标签、文字或表格选区、图片索引，以及主动填写的指令和本轮问答。预览和排版不会自动发送材料。模型不接收原图像素。DSH 对话中主动附加的截图另行确认。处理未公开材料前请核对授权和服务条款。
- 独立版默认把确认记录保存在 `~/.group-meeting-ppt/group-meeting-reviews`，插件版保存在 `$DSH_HOME/group-meeting-reviews`，其中包含已采用的制稿指令、文字片段与文件版本。请勿将这些目录提交到公开仓库。

<a name="项目架构"></a>

## 开发与测试

[独立版](../standalone/) · [DSH 插件](../plugins/dsh-workbench/) · [生成器](../scripts/generate_ppt.py) · [样页库](../examples/synthetic-gallery/) · [桌面易用性评估](workbench-usability.md) · [对象编辑实验](../v2/README.md)

<details>
<summary>运行本地检查</summary>

```sh
python examples/synthetic-gallery/check.py
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone test
node --test plugins/dsh-workbench/tests/*.test.js
python -m unittest discover -s plugins/dsh-workbench/tests -v
python -m unittest discover -s tests -v
python -m unittest discover -s v2/tests -v
```

Tkinter 界面测试需要图形显示环境。v2 的可选往返测试需要 Office 转换环境。样页检查只覆盖公开示例目录。修改样页后，请复核内容、导出结果与工作台中的文件摘要。

</details>

## 反馈与许可

[提交问题](https://github.com/YueQiandesedianzi/FigMeet/issues) · [更新记录](../CHANGELOG.md) · [MIT 许可](../LICENSE)

请附操作系统、工具版本、复现步骤和必要报错。涉及研究材料时，只提供脱敏的最小示例。

感谢玻尔（Bohrium）提供调试与验证的模型服务，感谢 python-pptx、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
