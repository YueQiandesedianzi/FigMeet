<p align="center">
  <img src="assets/readme/figmeet-cover.png" width="100%" alt="FigMeet · 从实验图表到组会汇报。本地排版，可编辑 PPTX，按需使用 AI。">
</p>

<p align="center">
  <strong>FigMeet · 科研组会工作台</strong> · <a href="README.en.md">English</a> · <a href="LICENSE">MIT</a>
</p>

<p align="center">
  <a href="#安装工作台"><strong>安装</strong></a> · <a href="#演示视频">演示</a> · <a href="#从自己的材料开始">功能</a> · <a href="#组会样页库">样页库</a> · <a href="docs/guide.md">手册</a> · <a href="CHANGELOG.md">更新记录</a>
</p>

把本周的实验曲线、数据表和上周的 PPT 放在一起，选出要讲的内容，导出**还能在 PowerPoint 里修改图表数据的组会稿**。直接排版无需模型。需要梳理思路时，可以选择让 AI 读取哪些材料。

<a name="演示视频"></a>
<a name="先用手头的材料排一页"></a>

[![19 秒实机演示。导入模拟拉伸曲线和 CSV，生成柱状图，写结论，检查并导出 PPTX。点击查看分步操作。](assets/readme/figmeet-demo.gif)](examples/dsh-materials-report/README.md#复现-figmeet-首页动图)

<p align="center">
  <a href="assets/readme/guide/tensile-export.png"><strong>成稿</strong></a> · <a href="examples/dsh-materials-report/README.md#复现-figmeet-首页动图">复现步骤</a> · <a href="docs/guide.md#演示视频">70 秒视频</a> · <a href="docs/tour.html">离线导览</a>
</p>

左边的曲线图保留原图。右边的柱状图来自 [CSV](examples/dsh-materials-report/materials/03-mean-peak.csv)，可在 PowerPoint 里编辑数据。两组相差 **3.4 MPa**，计算依据是[周报里的六次模拟记录](examples/dsh-materials-report/materials/02-weekly-notes.md?plain=1#L5)，每组取三次的平均值。

<a name="安装-dsh-工作台"></a>

## 安装工作台

| [独立版](#standalone) | [DeepSeek Harness 插件版](#dsh) |
| :---: | :---: |
| [![浏览器内的独立工作台](assets/readme/guide/standalone.png)](assets/readme/guide/standalone.png) | [![DSH 侧栏内的同一工作台](assets/readme/guide/dsh-installed.png)](assets/readme/guide/dsh-installed.png) |
| 直接在浏览器里做 PPT，可单独配置模型 | 复用 DSH 的模型和会话，边看稿边讨论 |

两版共用一套制稿界面，**任选一种安装**。克隆本仓库，或用 **Code → Download ZIP** 解压完整源码。请在仓库根目录运行命令。旧版 v0.1.4 安装包不含当前工作台。

```sh
git clone https://github.com/YueQiandesedianzi/FigMeet.git
cd FigMeet
```

<details>
<summary>已安装旧版，如何更新仓库地址？</summary>

保留本地目录，尤其是已通过 `link:` 安装 DSH 插件的目录。先用 `git remote -v` 查看地址。若 `origin` 直接指向本项目的 HTTPS 地址，在原目录运行下方命令。若你使用的是 fork，保留自己的 `origin`，只更新指向本项目的上游远程地址。

```sh
git remote set-url origin https://github.com/YueQiandesedianzi/FigMeet.git
```

使用 SSH 时，地址填 `git@github.com:YueQiandesedianzi/FigMeet.git`。原有插件标识、配置项和历史记录继续有效，无需迁移。

</details>

<a name="standalone"></a>

### 独立版

准备 Python 3、Node.js 22 或更高版本和 npm。macOS 或 Linux 可将 `python` 换成 `python3`。

```sh
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone start
```

在本机浏览器打开终端打印的完整地址。地址带有访问凭证，请勿分享。下次只需运行最后一行。[模型与模板设置](standalone/README.md)

<a name="dsh"></a>

<details>
<summary><strong>安装 DSH 插件版</strong> · 展开 Windows PowerShell 命令</summary>

已有 DSH Web 的用户可沿用原配置。尚未安装时，可用 Node.js 24.24 和 `npm install -g @deepseek-ai/dsh` 安装。以下命令使用仓库内的示例模板。

```powershell
dsh --version
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:GROUP_MEETING_PPT_TEMPLATE = (Resolve-Path 'examples/dsh-block-bridge/group-meeting.pptx').Path
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

打开终端显示的地址，在侧栏选「FigMeet · 组会 PPT」。请保留 `link:` 引用的源码目录。更新源码后重启 DSH 并刷新页面。[环境要求与排错](plugins/dsh-workbench/README.md#本机安装)

</details>

<a name="科研汇报示例"></a>
<a name="试用示例"></a>

**第一次打开**，点首页的[拉伸实验周报](examples/dsh-materials-report/overview.png)或[积木桥承重对比](examples/dsh-block-bridge/overview.png)。两份都是可编辑的 4 页模拟稿。改一下第 2 页的标题，导出后打开演讲者备注查看来源。

<a name="工作台特色"></a>
<a name="为什么使用-group-meeting-ppt"></a>
<a name="用-dsh-从原始材料开始"></a>

## 从自己的材料开始

可以一次拖入多种文件、粘贴截图，做了一半再追加。点击下表中的操作查看实际界面。

| 手头有什么 | 在工作台里怎么用 |
| --- | --- |
| 图片、截图、静态 SVG | [比较相近版本](assets/readme/guide/weekly-compare.png)，把 1–4 张图[放在同一页](assets/readme/guide/weekly-board.png)，或每图一页。可换图、调顺序、只留出处。 |
| Word、TXT、Markdown | [挑选段落、整表、插图和图注](assets/readme/guide/weekly-word.png)，保留来源位置，核对时回到原文。 |
| PDF、多帧 TIFF | [框选 PDF 局部](assets/readme/guide/weekly-pdf.png)，为扫描页补录文字，或[选择 TIFF 帧](assets/readme/guide/weekly-tiff.png)。定量分析请保留原文件。 |
| Excel、CSV | [选工作表和行列](assets/readme/guide/weekly-excel.png)，生成原生表格、柱形图或折线图，填入纵轴和单位。 |
| 上周的 PPTX | [按缩略图选页](assets/readme/guide/weekly-slides.png)，沿用整页、版式或单个对象。保留图框，[只替换新结果](assets/readme/guide/weekly-replace.png)。 |
| 还没做完的稿件 | 保存进度，或保存清单后重选原件。刷新目录时[核对变动的引用](assets/readme/guide/weekly-recheck.png)。 |
| 现成的 YAML 提纲 | 用[桌面编辑器](assets/readme/guide/desktop.png)调整页序，或[从命令行生成](#用-python-生成第一份-ppt)。 |

<a name="导入原生图表和示意图"></a>

| 沿用上周的图表和表格 | 取出可以继续改的流程图 |
| :---: | :---: |
| [![导入原生柱状图和三行表格](assets/readme/guide/native.png)](assets/readme/guide/native.png) | [![框选流程图节点及连线](assets/readme/guide/diagram.png)](assets/readme/guide/diagram.png) |

[查看支持的文件格式、大小和恢复条件](plugins/dsh-workbench/README.md#weekly) · [原生对象导入要求](docs/guide.md#导入原生图表和示意图)

<a name="brief"></a>

## 从零散想法到逐页确认

> 下周组会只有五分钟。我想比较 A、B 两组的拉伸结果，请大家决定先复验哪一组。合成过程不用讲。

点「梳理需求」，一次确认一个问题，随时可说「先出指令」。独立版使用临时问答。DSH 可在原会话输入 `/ppt-grill-me`，改稿时继续同一段对话。已有明确要求可以直接填写制稿指令。

| 先定汇报重点 | 再决定哪些材料交给模型 |
| :---: | :---: |
| [![独立版逐步整理汇报要求](assets/readme/guide/standalone-brief.png)](assets/readme/guide/standalone-brief.png) | [![勾选可用段落与图片索引](assets/readme/guide/weekly-scope.png)](assets/readme/guide/weekly-scope.png) |

<a name="review"></a>
<a name="layouts"></a>

| 对照原文核对每条要点 | 比较版式，逐页确认 |
| :---: | :---: |
| [![对照原始记录核对结果](assets/readme/guide/review.png)](assets/readme/guide/review.png) | [![为内容页选择图文布局](assets/readme/guide/wide-paper.png)](assets/readme/guide/wide-paper.png) |

确认后可调整页序、标题、字体、文字颜色和引文格式。**AI 梳理需配置模型，按要点生成初稿还需模板。** 演示采用模拟回复。[完整制稿流程](docs/guide.md#从自己的材料开始) · [在 DSH 里讨论当前页](plugins/dsh-workbench/README.md#附加当前页)

<details>
<summary>查看 DSH 同步对话和附件预览</summary>

| 编辑时继续原会话 | 发送前核对本页上下文 |
| :---: | :---: |
| [![侧栏中的当前会话](assets/readme/guide/dsh-chat.png)](assets/readme/guide/dsh-chat.png) | [![选择截图、文字、数据或全稿大纲](assets/readme/guide/dsh-attach.png)](assets/readme/guide/dsh-attach.png) |

可附加当前页截图、文字、关联数据或全稿标题大纲。确认后内容进入对话草稿，由你决定是否发送。

</details>

## 组会样页库

**127 张模拟样页，200 张表征单图，6 套配色。** 搜索编号就能找到对应版式。可更换坐标字体、开关页底结论，单图可导出 PNG、SVG 或模拟数据 CSV。

| 拉伸与重复性 · A01 | 热分析 · W03 | 三维响应面 · X01 |
| :---: | :---: | :---: |
| [![拉伸与重复性](assets/readme/guide/A01.png)](assets/readme/guide/A01.png) | [![三图比较热性能](assets/readme/guide/W03.png)](assets/readme/guide/W03.png) | [![温度、时间与拉伸强度](assets/readme/guide/X01.png)](assets/readme/guide/X01.png) |
| **甘特图 · Y03** | **三表对照 · Z03** | **本周与下周 · Z08** |
| [![研究排期](assets/readme/guide/Y03.png)](assets/readme/guide/Y03.png) | [![三张表横向比较](assets/readme/guide/Z03.png)](assets/readme/guide/Z03.png) | [![本周进展与下周安排](assets/readme/guide/Z08.png)](assets/readme/guide/Z08.png) |

[单图到四图、流变、电位与三维谱图](docs/guide.md#按图数和表征类型选版) · [研究路线、单表到三表与引文](docs/guide.md#研究经历排期和周报) · [配色与字体](assets/readme/guide/single.png)

**无需安装即可离线浏览。** 解压源码后用浏览器打开 [docs/tour.html](docs/tour.html) 查看交互导览，或打开 [样页库](examples/synthetic-gallery/index.html) 挑选、排序和导出。GitHub 文件页只显示 HTML 源码。

[将样页 ZIP 生成初稿](examples/synthetic-gallery/README.md#生成工作台初稿)后，标题和结论可编辑。样页图区是一张合成图片，图内文字、表格和坐标需在样页库调整。

<a name="export"></a>

## 导出与分享

| 继续编辑 | 对外分享 |
| :---: | :---: |
| [![在画布中微调文字和引用](assets/readme/guide/edit.png)](assets/readme/guide/edit.png) | [![检查图片、图表、表格、备注和嵌入文件](assets/readme/guide/weekly-share.png)](assets/readme/guide/weekly-share.png) |
| 工作稿保留原生对象。检查备注、隐藏内容和嵌入工作簿。 | 静态副本需安装 LibreOffice，每页转成一张图片，失去对象编辑能力。 |

**分享前仍要检查画面中的数据。** 移除来源不能清除嵌入数据，静态副本也会保留屏幕上可见的内容。预览、排版不会自动发送材料。使用 AI 时，核对选中的文字、表格、图片索引和指令。DSH 附加截图需单独确认。[数据流向和本机存储位置](docs/guide.md#数据流向与使用边界)

<a name="其他使用方式"></a>

## 用 Python 生成第一份 PPT

已有提纲可直接使用原有生成器。[示例 YAML](assets/demo_brief.yaml) 配合 `lab` 模板生成 12 页演示稿。

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

- [桌面编辑器](assets/readme/guide/desktop.png)用 `python scripts/workbench.py` 启动。[模板向导](scripts/template_wizard.py)可提取配色和字体。
- `--slide N` 单独重建第 N 页，`--history-dir` 保存历史快照。[版式字段](references/layout-library.md) · [智能体制稿说明](SKILL.md)

<a name="项目架构"></a>

## 项目与支持

[图文操作手册](docs/guide.md) · [本地测试](docs/guide.md#开发与测试) · [对象编辑实验](v2/README.md) · [反馈问题](https://github.com/YueQiandesedianzi/FigMeet/issues) · [MIT 许可](LICENSE)

反馈时请附操作系统、版本和复现步骤，仅使用脱敏的最小示例。感谢玻尔（Bohrium）提供调试与验证的模型服务，感谢各开源依赖的贡献者。
