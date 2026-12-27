# Group Meeting PPT · 科研组会工作台

把实验记录和图表做成**可编辑的 PowerPoint**。逐条核对原文，导出后在演讲者备注中回查出处。

**[70 秒操作演示](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/90a9d58139f324613c4ad975c9484b8ba6004d51/assets/readme/guide/tour.mp4)** · [试用模拟稿](#试用示例) · [制作周报](#从自己的材料开始) · [样页图鉴](#组会样页库) · [安装工作台](#安装-dsh-工作台) · [Python](#用-python-生成第一份-ppt) · [English](README.en.md)

<a name="演示视频"></a>

[![六个工作台画面依次展示导入、原文核对、选版、导出、原生图表和样页库。点击打开中文字幕视频。](assets/readme/guide/preview.gif)](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/90a9d58139f324613c4ad975c9484b8ba6004d51/assets/readme/guide/tour.mp4)

[MP4 文件页](assets/readme/guide/tour.mp4) · [静态首页截图](assets/readme/workbench.png)

中文字幕，无声。演示在本地运行实际插件和生成器，使用模拟材料、预设文件夹和预设要点，未调用在线模型。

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

## 选择入口

| 现在想做什么 | 从这里开始 | 需要准备 |
| --- | --- | --- |
| 找一页合适的图、表或计划 | [按图挑版式](#组会样页库) | 浏览器即可看样页 |
| 试改现成的组会稿 | [打开模拟初稿](#试用示例)或兼容的工作台稿件 | DSH Web 和 Python |
| 从记录、图片生成周报 | [按原文确认要点](#从自己的材料开始) | DSH Web、Python、默认模型和模板 |
| 已经写好 YAML 提纲 | [桌面工作台或命令行](#用-python-生成第一份-ppt) | Python 和根目录依赖 |

**获取当前版本**　用 GitHub 的 **Code → Download ZIP** 下载当前分支并解压，或克隆仓库。请保留 `examples/`、`plugins/` 和 `scripts/` 的相对位置。[v0.1.4](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) 的安装包早于本版工作台和样页库。

<a name="科研汇报示例"></a>

## 试用示例

在[安装好的工作台](#安装-dsh-工作台)首页点「拉伸实验周报」。试着把第 2 页的副标题改成「模拟拉伸结果对比」，导出后查看演讲者备注。试用已有初稿无需配置模型或生成模板。

![内置四页拉伸初稿依次展示进展、关键曲线、待核问题和下一步。](examples/dsh-materials-report/overview.png)

| 内置模拟稿 | 适合练习 | 可编辑文件 |
| --- | --- | --- |
| [拉伸实验周报](examples/dsh-materials-report/README.md) | 对照代表曲线与周报中的平均值 | [拉伸周报 · 4 页](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) |
| [积木桥承重对比](examples/dsh-block-bridge/README.md) | 从第 4 页回查 Word 第 3 段 | [积木桥 · 4 页](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) |

<a name="工作台特色"></a>
<a name="为什么使用-group-meeting-ppt"></a>
<a name="用-dsh-从原始材料开始"></a>

## 从自己的材料开始

用同一份[模拟材料](examples/dsh-materials-report/materials/)重新制作周报。**B 组平均峰值应力比 A 组高 3.4 MPa，这个差值从哪里来？**

### 1　定位原始记录

点「选择材料文件夹」，打开曲线图和周报。图中每组只画了一条代表曲线。[周报第 5 行](examples/dsh-materials-report/materials/02-weekly-notes.md#L5-L6)列出了每组三次模拟的峰值，均值分别为 38.6 和 42.0 MPa。

| 原图预览 | 周报原文 |
| :---: | :---: |
| [![每组仅显示一条代表曲线](assets/readme/guide/curve.png)](assets/readme/guide/curve.png) | [![高亮第 5 行及两组三次模拟峰值](assets/readme/guide/materials.png)](assets/readme/guide/materials.png) |

也可按 Word 段落、表格单元格或 PDF 页码定位。扫描页没有文字层时，可在对应页手工补录。

<a name="review"></a>

### 2　核对要点

点「AI 梳理本周材料」。选中「关键结果」，点右侧来源展开原文。核对 **42.0 − 38.6 = 3.4 MPa** 后，点「确认纳入」。文字有误可以先改写、保存，再确认。拖动要点可调整页序。

![左侧是四条汇报要点，右侧展开第 5 行，显示计算差值所用的两组数值。](assets/readme/guide/review.png)

<a name="layouts"></a>

### 3　逐页选版

点「进入版式选择」。每条已确认要点对应一页。第 2 页关联了一张曲线图，可以直接比较两种版式。想让读者沿横轴读数时选上图下文，讲解组间差值时可以把结论放在图右侧。

| 上图下文 | 左图右文 |
| :---: | :---: |
| [![曲线居中，差值在下方](assets/readme/guide/wide-paper.png)](assets/readme/guide/wide-paper.png) | [![左侧曲线与右侧结论并排](assets/readme/guide/side-paper.png)](assets/readme/guide/side-paper.png) |

纯文字页可选「要点通栏」或「要点与出处」。逐页确认后，点「生成 PPT 初稿」。

<a name="export"></a>

### 4　微调并导出

点「手动微调」，在画布上改副标题。右侧可以单独设定该文字框的字体和颜色。本页引用可以沿用初稿、按顺序编号或用括号显示来源。

![在第 2 页修改副标题，右侧参考文献格式设为顺序编码。](assets/readme/guide/edit.png)

点「导出可编辑 PPT」，浏览器会下载一份新文件。下图是这次导出的第 2 页。**页脚保留简短编号，备注保留完整出处**，汇报时可以查第 5 行的数值和第 6 行的绘图口径。

![导出后渲染的第 2 页，左侧是两条代表曲线，右侧是 3.4 MPa 的差值，页底列出两条出处。](assets/readme/guide/output.png)

> 第 2 页的演讲者备注　**资料出处**<br>
> 02-weekly-notes.md · 第 5 行<br>
> 02-weekly-notes.md · 第 6 行<br>
> 01-tensile-curves.png · 原图

准备换版时，先导出已微调的旧稿。使用「移除全稿来源」会同时清除全稿出处栏、参考文献位和备注中的来源段，建议先留一份带出处的稿件。

## 导入原生图表和示意图

在没有主图、图表或表格的内容页，选择要导入的原稿 PPTX 和页码。下面两种方式都能保留可编辑对象。

| 导入图表与表格 | 框选流程图 |
| :---: | :---: |
| [![同一页上的原生柱状图和三行表格](assets/readme/guide/native.png)](assets/readme/guide/native.png) | [![框选三个步骤和中间的箭头](assets/readme/guide/diagram.png)](assets/readme/guide/diagram.png) |

- **图表与表格**　「从原稿导入图表」可读入一张内嵌 XLSX 的原生图表、一张原生表格，或同时导入两者。导出后可在 PowerPoint 中改数据和单元格。
- **示意图**　「从原稿导入示意图」支持普通形状、文字和连线。框选时把每条连线的两端都选中。

[查看原生对象的导入条件和限制](plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)

## 组会样页库

**127 张样页，200 张表征单图。** 其中 100 张是双图表征页，另有 27 张展示多图、三维、计划、表格和引文等版式。以下模拟案例独立于前面的拉伸周报。引文页仅演示格式。

在工作台首页点「浏览全部样页」，或在浏览器里打开解压后的 [index.html](examples/synthetic-gallery/index.html)。GitHub 文件页只显示源码。点图可放大，在样页库搜索图上方的编号即可找到对应版式。

![按用途、类别或编号检索，顶栏可以切换组会样页、表征单图和已选样页。](assets/readme/guide/gallery.png)

### 按图数和表征类型选版

| `W01` 单图 · 拉伸曲线 | `A01` 双图 · 曲线与重复性 |
| :---: | :---: |
| [![单图 · 拉伸曲线](assets/readme/guide/W01.png)](assets/readme/guide/W01.png) | [![双图 · 曲线与重复性](assets/readme/guide/A01.png)](assets/readme/guide/A01.png) |
| `W03` 三图 · 热转变与热稳定性 | `W06` 四图 · 体积变化与密度 |
| [![三图 · 热转变与热稳定性](assets/readme/guide/W03.png)](assets/readme/guide/W03.png) | [![四图 · 体积变化与密度](assets/readme/guide/W06.png)](assets/readme/guide/W06.png) |
| `E01` 流变 · 振幅与频率扫描 | `L03` 电位 · 分布与截线 |
| [![流变 · 振幅与频率扫描](assets/readme/guide/E01.png)](assets/readme/guide/E01.png) | [![电位 · 分布与截线](assets/readme/guide/L03.png)](assets/readme/guide/L03.png) |
| `X01` 三维 · 响应面 | `X03` 三维 · 衍射谱瀑布图 |
| [![三维 · 响应面](assets/readme/guide/X01.png)](assets/readme/guide/X01.png) | [![三维 · 衍射谱瀑布图](assets/readme/guide/X03.png)](assets/readme/guide/X03.png) |

### 研究经历、排期和周报

| `Y01` 研究历程 | `Y02` 复验路线 |
| :---: | :---: |
| [![研究历程](assets/readme/guide/Y01.png)](assets/readme/guide/Y01.png) | [![复验路线](assets/readme/guide/Y02.png)](assets/readme/guide/Y02.png) |
| `Y03` 甘特图 | `Z08` 本周进展与下周计划 |
| [![甘特图](assets/readme/guide/Y03.png)](assets/readme/guide/Y03.png) | [![本周进展与下周计划](assets/readme/guide/Z08.png)](assets/readme/guide/Z08.png) |
| `Z01` 单表 · 性能汇总 | `Z02` 双表 · 调湿前后对照 |
| [![单表 · 性能汇总](assets/readme/guide/Z01.png)](assets/readme/guide/Z01.png) | [![双表 · 调湿前后对照](assets/readme/guide/Z02.png)](assets/readme/guide/Z02.png) |
| `Z03` 三表 · 分项排名 | `Z05` 文献图例 · 页底引文 |
| [![三表 · 分项排名](assets/readme/guide/Z03.png)](assets/readme/guide/Z03.png) | [![文献图例 · 页底引文](assets/readme/guide/Z05.png)](assets/readme/guide/Z05.png) |

### 调整配色与导出单图

点开 `A01`，选择橙黑配色，再点「图 a」。可切换坐标字体，导出 PNG、SVG 或模拟数据 CSV。整页预览可开关页底结论。其他配色包括蓝红、青橙、靛紫、蓝金和墨绿。

![橙黑配色的单张拉伸曲线，图下有坐标字体选项和 PNG、SVG、CSV 导出按钮。](assets/readme/guide/single.png)

### 将样页组合成稿

在 `A01`、`X01`、`Y03` 上分别点「加入样页」，进入「已选样页」，用箭头排序，导出三页样例包。在仓库根目录运行下面的命令，ZIP 路径按实际位置填写。

```sh
python -m pip install -r requirements.txt
python examples/synthetic-gallery/render.py meeting-samples-3.zip --out out/samples
```

在工作台点「打开 PPT 初稿」，选择 `out/samples/synthetic-01.pptx`。

| 选好三页并导出 ZIP | 打开生成的 PPTX |
| :---: | :---: |
| [![拉伸对比、三维响应面与甘特图按加入顺序排列](assets/readme/guide/selected.png)](assets/readme/guide/selected.png) | [![三页样例稿，第 2 页为三维响应面](assets/readme/sample-editor.png)](assets/readme/sample-editor.png) |

**可编辑范围**　标题、模拟标识和结论是独立文字。每页图区是一张合成图片，表格、坐标轴和甘特条随图一起移动。想改图内颜色和字体，回样页库调整后再导出。

工作台刷新后会清空选页记录。要跨会话选页，先点「保存离线版」，再打开保存的 HTML 选页。[选页、数据导出和自动分册](examples/synthetic-gallery/README.md)

## 安装 DSH 工作台

安装 DeepSeek Harness（DSH）Web 和 Python。以下命令在 Windows PowerShell 中运行，起始位置为仓库根目录。这里直接使用仓库提供的[示例模板](examples/dsh-block-bridge/group-meeting.pptx)。

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$env:GROUP_MEETING_PPT_TEMPLATE = (Resolve-Path 'examples/dsh-block-bridge/group-meeting.pptx').Path
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

打开终端打印的完整 URL，从侧栏进入「组会 PPT 工作台」。再次启动时使用同一个 `DSH_HOME`。已通过 `link:` 安装的用户，更新对应源码后重启 DSH 并刷新页面即可。

从材料生成时，请先在 DSH 设置默认模型。自备模板须为 16∶9 的 PPTX，至少四页，第 4 页有带文字的标题占位符和原生演讲者备注。[环境要求与排错](plugins/dsh-workbench/README.md#本机安装)

<a name="其他使用方式"></a>

## 用 Python 生成第一份 PPT

已有提纲时可以独立运行 Python 生成器。用[示例提纲](assets/demo_brief.yaml)和 `lab` 模板生成 12 页演示稿，或[直接查看 12 页示例文件](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)。

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

运行 `python scripts/workbench.py` 打开桌面工作台。切到「大纲」调整顺序，双击标题跳回 YAML。切到「模板」查看和修改主题色、中英文字体。

| 大纲与页序 | 颜色与字体 |
| :---: | :---: |
| [![桌面工作台显示示例提纲的十二个页面](assets/readme/guide/desktop.png)](assets/readme/guide/desktop.png) | [![模板页显示主色、强调色与字体选项](assets/readme/guide/template.png)](assets/readme/guide/template.png) |

- 对照[版式字段](references/layout-library.md)填写提纲。`--history-dir` 可保存历史快照，`--slide N` 可单独重建第 N 页。
- 用 [template_wizard.py](scripts/template_wizard.py) 提取参考模板的颜色和字体。需要智能体整理提纲时，参见 [SKILL.md](SKILL.md)。

## 数据流向与使用边界

- 样页库在本地绘图，不读取研究材料。公开演示只使用模拟内容，请把自己的初稿、原始记录和输出保留在本机。
- 在线梳理会将文字证据、材料相对路径、定位信息、原图索引、要点及问答发给所配置的模型服务。原图像素用于本机预览。处理未公开材料前请核对授权和服务条款。
- 确认记录保存在 `$DSH_HOME/group-meeting-reviews`，其中包含文字片段与文件版本。请勿将该目录提交到公开仓库。

<a name="项目架构"></a>

## 开发与测试

[DSH 插件](plugins/dsh-workbench/) · [生成器](scripts/generate_ppt.py) · [样页库](examples/synthetic-gallery/) · [桌面易用性评估](docs/workbench-usability.md) · [对象编辑实验](v2/README.md)

<details>
<summary>运行本地检查</summary>

```sh
python examples/synthetic-gallery/check.py
node --test plugins/dsh-workbench/tests/examples.test.js plugins/dsh-workbench/tests/review.test.js
python -m unittest discover -s tests -v
python -m unittest discover -s v2/tests -v
```

Tkinter 界面测试需要图形显示环境。v2 的可选往返测试需要 Office 转换环境。样页检查只覆盖公开示例目录。修改样页后，请复核内容、导出结果与工作台中的文件摘要。

</details>

<details>
<summary>旧版积木桥演示</summary>

[34 秒历史视频](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) · [查看操作动图](assets/readme/evidence-demo.gif)

使用虚构的积木桥材料与预设要点，展示从 Word 第 3 段到成稿第 4 页的过程。

</details>

## 反馈与许可

[提交问题](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

请附操作系统、工具版本、复现步骤和必要报错。涉及研究材料时，只提供脱敏的最小示例。

感谢玻尔（Bohrium）提供调试与验证的模型服务，感谢 python-pptx、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
