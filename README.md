# Group Meeting PPT · 科研组会工作台

从实验记录生成可编辑的 PowerPoint。先对照原文确认要点，再逐页选版。导出后，演讲者备注会保留每页的资料出处。

[试用模拟稿](#试用示例) · [浏览样页库](#组会样页库) · [安装工作台](#安装-dsh-工作台) · [命令行生成](#用-python-生成第一份-ppt) · [English](README.en.md)

![工作台首页，左侧导入本周材料或打开初稿，右侧试用两份模拟稿，下方预览拉伸、三维响应面和甘特图。](assets/readme/workbench.png)

## 选择入口

| 手头有什么 | 从哪里开始 | 需要准备什么 |
| --- | --- | --- |
| 想先看看版式 | 用浏览器打开[离线样页库](examples/synthetic-gallery/README.md) | 只需浏览器 |
| 已有 PPT 初稿 | 工作台 → 打开 PPT 初稿 | DSH 和 Python，使用兼容的工作台稿件 |
| 有 Word、PDF、笔记或图片 | 工作台 → 选择材料文件夹 | DSH、Python、默认模型和兼容模板 |
| 已经整理好 YAML 提纲 | [生成器](scripts/generate_ppt.py)或[桌面工作台](scripts/workbench.py) | Python 和仓库根目录的依赖 |

**获取当前版本**　用 GitHub 的 **Code → Download ZIP** 下载当前分支并解压，或克隆仓库。保留 `examples/`、`plugins/` 和 `scripts/` 的相对位置。[v0.1.4](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) 的安装包发布较早，体验新首页和样页库请使用当前分支。

<a name="科研汇报示例"></a>

## 试用示例

打开 DSH 的「组会 PPT 工作台」，直接选择一份模拟初稿。试用时无需配置模型或生成模板。

| 示例 | 可以尝试的操作 |
| --- | --- |
| [拉伸实验周报](examples/dsh-materials-report/README.md) · [下载 4 页 PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) | 打开第 2 页，改写副标题，导出后在 PowerPoint 的演讲者备注中核对出处。 |
| [积木桥承重对比](examples/dsh-block-bridge/README.md) · [下载 4 页 PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) | 对照 Word 第 3 段与第 4 页承重图，试用字体、颜色和参考文献格式。 |

<details>
<summary>查看模拟拉伸周报的四页成稿</summary>

![模拟拉伸周报从本周进展、关键曲线到待核问题和下一步。](examples/dsh-materials-report/overview.png)

</details>

## 组会样页库

**127 张样页，200 张表征单图。** 其中 100 张是双图表征页，另外 27 张覆盖多图、三维、研究计划、表格、周报和引文版式。数值与结论均为模拟示例，引文只展示格式。

| 想展示的内容 | 试试这些编号 |
| --- | --- |
| 力学、热分析、流变、表面电位 | `A01` 拉伸 · `C02` 热分析 · `E01` 流变 · `L03` 电位 |
| 多图与三维对比 | `W03` 三图 · `W06` 四图 · `X01` 响应面 · `X03` 瀑布图 |
| 研究进度与计划 | `Y01` 研究历程 · `Y02` 复验路线 · `Y03` 甘特图 |
| 数据汇总、引文与周报 | `Z01` 至 `Z03` 单表到三表 · `Z05` 引文 · `Z08` 周报 |

1. 在首页点「浏览全部样页」，或用浏览器打开本地的 [index.html](examples/synthetic-gallery/index.html)。GitHub 的文件页只展示源码。
2. 搜索编号，点「加入样页」。在「已选样页」调整顺序、配色和页底结论，导出 ZIP。单图也支持 PNG、SVG 和模拟数据 CSV。
3. 在仓库根目录运行以下命令，把示例 ZIP 名替换为实际路径。打开 `out/samples/synthetic-01.pptx` 即可微调。

```sh
python -m pip install -r requirements.txt
python examples/synthetic-gallery/render.py meeting-samples-5.zip --out out/samples
```

样页的标题、模拟标识和结论可编辑。每页图区为一张合成图片，修改图内配色或坐标字体需要回到样页库。工作台刷新后会清空选页记录，若要跨会话选页，可先点「保存离线版」，再打开保存的 HTML 选页。[选页、分册与导出说明](examples/synthetic-gallery/README.md)

<a name="用-dsh-从原始材料开始"></a>

## 安装 DSH 工作台

安装 DeepSeek Harness（DSH）Web 和 Python。以下命令用于 Windows PowerShell，在源码根目录执行。

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

打开终端显示的完整 URL，从侧栏进入「组会 PPT 工作台」。再次启动时请使用同一 `DSH_HOME`。如果已用 `link:` 安装，更新对应源码后重启 DSH 并刷新页面即可。

<a name="工作台特色"></a>
<a name="为什么使用-group-meeting-ppt"></a>

### 从自己的材料开始

在 DSH 中配置默认模型。生成初稿前，需要一份兼容的 16∶9 PPTX 模板，至少 4 页，第 4 页带标题占位符和原生备注。可在启动 DSH 前设置 `GROUP_MEETING_PPT_TEMPLATE` 指向[示例模板](examples/dsh-block-bridge/group-meeting.pptx)。

1. **导入材料**　选择文件夹，回查 Word 段落、表格单元格、PDF 页或笔记行号。扫描页可以手工补录。
2. **确认要点**　点「AI 梳理本周材料」，对照出处改写、排序并确认。只有确认的条目参与排版。
3. **逐页选版**　按页面内容选择要点通栏、要点与出处、左图右文或上图下文，生成初稿。
4. **微调导出**　点击画布上的文字，调整措辞、字体和引用格式，再导出可编辑 PPT。换版前先导出已有修改。

[安装、模板与排错](plugins/dsh-workbench/README.md) · [原生图表、表格和示意图的编辑范围](plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)

### 演示视频

[观看 34 秒完整演示](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)　视频使用旧版界面、虚构积木桥材料和预先保存的梳理结果，展示从原文定位到导出的流程。

<details>
<summary>在此查看操作动图</summary>

![回查 Word 第 3 段，确认要点，微调第 4 页并检查导出的演讲者备注。](assets/readme/evidence-demo.gif)

</details>

<a name="其他使用方式"></a>

## 用 Python 生成第一份 PPT

在仓库根目录安装依赖后，用示例提纲生成 12 页演示稿。此路径可独立于 DSH 运行。 [下载 12 页示例成稿](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

- [示例提纲](assets/demo_brief.yaml)和[版式库](references/layout-library.md)说明各类页面需要的字段。`--history-dir` 保存历史快照，`--slide N` 重建指定页。
- 运行 `python scripts/workbench.py` 打开桌面工作台，编辑提纲、管理主题或从工具栏打开样页库。用 [template_wizard.py](scripts/template_wizard.py) 提取参考模板的字体和配色。
- 使用智能体整理提纲时，参见 [SKILL.md](SKILL.md)。

## 数据流向与使用边界

- 样页库在本地绘制图形，不读取研究材料。公开示例仅用于演示，请将自己的初稿、材料与导出结果留在本机。
- 使用在线模型梳理时，文字证据、相对路径与定位、原图索引、要点和问答会发送给已配置的模型服务。原图像素用于本机预览。处理未公开材料前请核对授权与服务条款。
- 工作台确认记录保存在 `$DSH_HOME/group-meeting-reviews`，包含文字片段与文件版本。请勿把该目录提交到公开仓库。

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

## 反馈与许可

[提交问题](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

请附操作系统、工具版本、复现步骤和必要报错。涉及研究材料时，只提供脱敏的最小示例。

感谢玻尔（Bohrium）提供调试与验证的模型服务，感谢 python-pptx、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
