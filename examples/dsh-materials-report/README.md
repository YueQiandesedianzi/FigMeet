# 模拟拉伸实验周报

更多图页见[组会样页库](../synthetic-gallery/README.md)。可以选取模拟拉伸、热分析、流变、表面电性等样页组合成新稿。

用一份聚合物试样拉伸周报练习核对材料、选版和导出。配方 A、配方 B 和全部曲线均为合成示例。4 页初稿由 DSH 工作台使用预设的离线梳理结果生成，演讲者备注保留对应的材料行号。

Synthetic polymer tensile-testing example with source notes, a plot, and a four-slide editable DSH draft.

![模拟拉伸周报四页预览，依次为本周进展、关键结果与应力–应变曲线、待核问题和下一步](overview.png)

## 文件下载

使用当前分支时，在工作台首页的「试用模拟初稿」直接点「拉伸实验周报」即可打开。

本示例也随 `v0.1.4` 提供。可[下载 v0.1.4 源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip)、[下载 DSH 示例包](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-dsh-demos-v0.1.4.zip)，或按下表单独获取文件。

| 文件 | 用途 |
| --- | --- |
| [下载 4 页 DSH 初稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) | 从本周进展、关键结果、待核问题和下一步四页开始练习编辑。 |
| [查看模拟拉伸曲线](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/materials/01-tensile-curves.png) · [下载周报原文](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/materials/02-weekly-notes.md) | 将两个文件按原文件名保存到同一个 `materials` 目录，以便直接导入。 |
| [下载演示模板](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/group-meeting.pptx) | 与积木桥示例共用的 DSH 模板，从材料重新生成 PPTX 时使用。 |

## 复现 FigMeet 首页动图

独立版和 DSH 插件都能完成，无需模型。下载当前分支的完整源码，旧版发布包不包含新增的 CSV。

1. 在工作台点「选择文件」，一次选入 [PNG 代表曲线](materials/01-tensile-curves.png)、[周报原文](materials/02-weekly-notes.md)和 [CSV 均值表](materials/03-mean-peak.csv)。
2. 点曲线旁的「＋」，将主题标题改为「配方 A 与 B 的拉伸性能」。预览 CSV，选第 1 至 3 行、第 1 至 2 列，展示方式选柱形图，再点「放入本页」。
3. 对照[周报第 5 行](materials/02-weekly-notes.md#L5)核对每组三次模拟的均值。右图使用均值表中的 38.6 和 42.0 MPa。左图每组只显示一条代表曲线。
4. 选择「同页对比」，结论写「B 组平均峰值应力比 A 组高 3.4 MPa」。点「检查并导出」，确认 1 张图片、1 个图表，导出可编辑工作稿。用 PowerPoint 打开，右图可编辑数据，左图保留原图。

[查看选区](../../assets/readme/guide/tensile-data.png) · [核对版面](../../assets/readme/guide/tensile-board.png) · [导出检查](../../assets/readme/guide/tensile-check.png) · [成稿预览](../../assets/readme/guide/tensile-export.png)

## 在本机练习编辑与导出

按[工作台安装说明](../../plugins/dsh-workbench/README.md#本机安装)启动 DSH。在工作台点「打开 PPT 初稿」，选择 `tensile-weekly-starter.pptx`。打开第 2 页，把「关键结果」改成「模拟拉伸结果对比」，再点「导出可编辑 PPT」。导出的 PPTX 保留原图和演讲者备注，整个编辑过程在本机完成，无需配置模型。

## 从材料重新生成初稿

在 DSH 中配置可用的默认模型，并按[模板配置说明](../../plugins/dsh-workbench/README.md#本机安装)选用演示模板。导入 `materials` 目录后，可以先回查周报中的 38.6 和 42.0 MPa 两组模拟均值，再梳理、确认要点，逐页选版并生成初稿。使用在线模型时，用于梳理的文字与来源索引会发送给已配置的服务商。

<details>
<summary>模拟曲线的构造方式</summary>

代表曲线的节点依次为（工程应变 %，工程应力 MPa）。

- 配方 A `(0,0) (0.5,6) (1,12) (2,21) (4,29) (8,33) (12,35) (16,37) (20,38.4) (23,38.6)`
- 配方 B `(0,0) (0.5,6.75) (1,13.5) (2,23) (4,32) (8,36) (12,39) (16,41) (20,41.9) (21,42)`

用保形分段三次插值连接节点。组内另外两条模拟曲线按峰值应力和断裂应变等比例缩放。A 组的断裂应变取 22.4%、23.0%、23.6%，B 组取 20.0%、21.0%、22.0%。峰值应力列在周报原文里。

</details>

示例文件可按[仓库 MIT 许可](../../LICENSE)使用。
