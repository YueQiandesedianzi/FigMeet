# FigMeet · Illustrated guide

[Home](../README.en.md) · [Quick start](#install-the-workbench) · [Manual layout](#start-with-a-few-files) · [Review a report](#start-from-your-own-materials) · [Gallery](#offline-gallery) · [Data handling](#data-handling-and-limitations) · [简体中文](guide.md)

The examples use simulated materials and preset responses. The interface is in Chinese. Some screenshots predate the FigMeet wordmark. Select an image to inspect the controls.

## Video walkthrough

<a name="demo"></a>

[![Six workbench views show material import, review, layout selection, editing, native charts and the gallery. Select the preview to open the video.](../assets/readme/guide/preview.gif)](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/main/assets/readme/guide/tour.mp4)

[Video in this repository](../assets/readme/guide/tour.mp4) · [Current standalone home](../assets/readme/guide/standalone.png)

The silent video covers the original workflow with Chinese captions. See the screenshots below for the updated editor. It shows the actual plugin and generator with synthetic inputs. A local test harness supplies the folder selection and a preset model response. No online model was called.

<details>
<summary>Video chapters and illustrated instructions</summary>

| Time | In the video | Instructions |
| --- | --- | --- |
| 00:00 | Inspect the curve and weekly notes | [Locate measurements](#start-from-your-own-materials) |
| 00:14 | Check the difference against line 5 | [Review](#review) |
| 00:25 | Compare two layouts | [Slide layouts](#layouts) |
| 00:34 | Edit the subtitle, export and open notes | [Edit and export](#export) |
| 00:45 | Import charts, tables and shapes | [Native objects](#import-native-powerpoint-objects) |
| 00:51 | Choose colors and reopen three samples | [Gallery](#offline-gallery) |

</details>

## Start with a few files

Both installations share the same local editor. No model, template or written report is required for manual layout. The synthetic example below compares **stress at 100% strain**, a different metric from the weekly mean peak stress in the next example.

| Compare figures | Reuse last week's slides |
| :---: | :---: |
| [![A vector plot and a bar chart with a short conclusion](../assets/readme/guide/weekly-board.png)](../assets/readme/guide/weekly-board.png) | [![Select a previous slide or pick an individual object](../assets/readme/guide/weekly-slides.png)](../assets/readme/guide/weekly-slides.png) |

1. Select multiple files, drop a folder or paste an image. Compare similarly named figures before choosing **＋**. Add a title and an optional conclusion.
2. Keep up to four objects on one slide or split the figures across slides. Select an object to replace it, move it first or use it only as a reference.
3. Choose **沿用上周 PPT** to edit a copy of an existing PPTX. Reuse a slide, refill its layout or select one object. The thumbnails show the underlying structure.
4. Choose **检查并导出** to inspect the actual package. Keep the editable draft. The optional static copy needs LibreOffice on PATH and contains one rendered image per slide. Review visible content before sharing.

| Confirm evidence before model review | Inspect embedded data before sharing |
| :---: | :---: |
| [![One Word paragraph and two image references selected](../assets/readme/guide/weekly-scope.png)](../assets/readme/guide/weekly-scope.png) | [![A five-slide draft with notes and embedded workbooks](../assets/readme/guide/weekly-share.png)](../assets/readme/guide/weekly-share.png) |

DOCX paragraphs, tables and figures, PDF regions, static SVGs and TIFF frames can be selected locally. Choose a range in XLSX or CSV to create a native table, column chart or line chart. Save progress for a local directory or save a manifest and reselect matching files in a browser. [Details and limits](../plugins/dsh-workbench/README.md#weekly).

<a name="sources"></a>

### Working with mixed files

| Word text, tables and images | Compare image versions |
| :---: | :---: |
| [![Word text, tables and images](../assets/readme/guide/weekly-word.png)](../assets/readme/guide/weekly-word.png) | [![Compare image versions](../assets/readme/guide/weekly-compare.png)](../assets/readme/guide/weekly-compare.png) |

| Excel sheet and range | Crop a PDF region |
| :---: | :---: |
| [![Excel sheet and range](../assets/readme/guide/weekly-excel.png)](../assets/readme/guide/weekly-excel.png) | [![Crop a PDF region](../assets/readme/guide/weekly-pdf.png)](../assets/readme/guide/weekly-pdf.png) |

| Select a TIFF frame | Replace a figure in place |
| :---: | :---: |
| [![Select a TIFF frame](../assets/readme/guide/weekly-tiff.png)](../assets/readme/guide/weekly-tiff.png) | [![Replace a figure in place](../assets/readme/guide/weekly-replace.png)](../assets/readme/guide/weekly-replace.png) |

**Continue a draft.** Save progress to a local system folder. On reopening, refresh the folder and [review changed references](../assets/readme/guide/weekly-recheck.png). Files added through the browser are snapshots. Save a manifest and reselect the originals with the same relative paths to resume.

**Repeat the home page demo.** Select the [three synthetic files](../examples/dsh-materials-report/materials/). Put the PNG on a slide, preview [the CSV range](../assets/readme/guide/tensile-data.png) and choose a column chart. Add both to [the same slide](../assets/readme/guide/tensile-board.png). [Check the export](../assets/readme/guide/tensile-check.png) for one image and one chart. In [the exported slide](../assets/readme/guide/tensile-export.png), the curves represent individual runs. The mean values come from three simulated runs per group.

## Choose a starting point

| Goal | Start here | Requirements |
| --- | --- | --- |
| Turn scattered notes into a brief | [Clarify the task](#brief) | Either installation and a model. No folder required. |
| Find a chart, table or timeline | [Browse layouts](#offline-gallery) | A browser |
| Edit a compatible workbench draft | [Open an example](#example-decks) | [Standalone or DSH plugin](#install-the-workbench) |
| Build slides from files | [Review the source material](#start-from-your-own-materials) | Either installation, a model and a template |
| Generate from a YAML outline | [Desktop app or CLI](#generate-from-an-outline-with-python) | Python and the root requirements |

Use **Code → Download ZIP** on the current branch or clone this repository. Keep `standalone/`, `examples/`, `plugins/` and `scripts/` in their original locations. The [v0.1.4 package](https://github.com/YueQiandesedianzi/FigMeet/releases/tag/v0.1.4) predates the new workbench home and gallery.

<a name="research-example"></a>

## Example decks

In the [installed workbench](#install-the-workbench), choose **拉伸实验周报**. Change the subtitle on slide 2, export and open the speaker notes. Editing these drafts requires no model or template configuration.

![The four-slide starter covers progress, the tensile curves, open questions and next steps.](../examples/dsh-materials-report/overview.png)

| Example | Try this | Editable file |
| --- | --- | --- |
| [Tensile report](../examples/dsh-materials-report/README.md) | Compare a representative curve with the group mean | [Tensile report · 4 slides](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) |
| [Block bridge](../examples/dsh-block-bridge/README.md) | Trace slide 4 back to paragraph 3 of the Word file | [Block bridge · 4 slides](https://raw.githubusercontent.com/YueQiandesedianzi/FigMeet/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) |

<a name="brief"></a>

## Turn rough notes into a brief

> I have five minutes for the lab meeting. I have tensile curves for groups A and B and too many results. Skip synthesis.

A useful first question is what the group needs to decide. If the goal is to choose which group to retest, keep the comparisons that inform that choice. If the time changes to three minutes, the instruction to omit synthesis still applies.

| [Standalone](../standalone/README.md#梳理需求) | [DeepSeek Harness](../plugins/dsh-workbench/README.md#梳理需求) |
| :---: | :---: |
| [![Rough notes and the next decision](../assets/readme/guide/standalone-brief.png)](../assets/readme/guide/standalone-brief.png) | [![Clarifying the request beside slide 2](../assets/readme/guide/dsh-brief.png)](../assets/readme/guide/dsh-brief.png) |
| Choose **梳理需求**. Adopt the suggestion, answer in your own words or request a draft. | In **当前对话**, choose **梳理需求** or start a message with `/ppt-grill-me` followed by your notes. |

Say **先出指令** to [get the brief now](../assets/readme/guide/dsh-brief-result.png). The screenshots show synthetic materials and local simulated replies.

Before the first review of a materials folder, paste your edited brief into **制稿指令** and choose **AI 梳理本周材料**. It guides selection and wording. Findings still require evidence. You can also enter your own brief or skip this step.

<a name="workbench-highlights"></a>
<a name="why-group-meeting-ppt"></a>

## Start from your own materials

Follow the [synthetic tensile example](../examples/dsh-materials-report/materials/) to build a fresh report. Slide 2 says that group B has a higher mean peak stress than A. **Where does the 3.4 MPa difference come from?**

### 1. Locate the measurements

Choose **选择材料文件夹** and open both files. The figure shows one representative curve per group. [Line 5 of the notes](../examples/dsh-materials-report/materials/02-weekly-notes.md?plain=1#L5) reports the means of three synthetic replicates per group, 38.6 and 42.0 MPa.

| Original figure | Weekly notes |
| :---: | :---: |
| [![One curve for each group](../assets/readme/guide/curve.png)](../assets/readme/guide/curve.png) | [![Line 5 shows the replicate values and both means](../assets/readme/guide/materials.png)](../assets/readme/guide/materials.png) |

Other supported locations include Word paragraphs, whole tables, embedded figures and PDF pages. Scans without a text layer can be transcribed on the corresponding page.

<a name="review"></a>

### 2. Review each finding

Choose **AI 梳理本周材料**, select the figure and the relevant lines, then confirm the scope. Select the key result and open the source on the right. Check **42.0 − 38.6 = 3.4 MPa**, then click **确认纳入** to approve it. Edit and save any correction before approving. Drag items to set the order.

![Four candidate findings on the left and the exact source line open on the right.](../assets/readme/guide/review.png)

<a name="layouts"></a>

### 3. Pick a layout for each slide

Select **进入版式选择**. Each approved item starts on its own slide. Edit the short title, choose the visible figures or split them. Sets larger than four are paginated. With a single source image attached, you can show a wide plot above the text or put the result alongside it.

| Figure above text | Figure beside text |
| :---: | :---: |
| [![Representative curves above the finding](../assets/readme/guide/wide-paper.png)](../assets/readme/guide/wide-paper.png) | [![Curves on the left and the difference on the right](../assets/readme/guide/side-paper.png)](../assets/readme/guide/side-paper.png) |

For text slides, choose a full-width finding or a finding with sources. Click **生成 PPT 初稿** to generate the draft.

<a name="export"></a>

### 4. Edit and export

Click **手动微调**, then edit the subtitle on the canvas. Font and color apply to the selected text box. Choose the original citations, numbered references or parenthetical sources for the current slide.

![Slide 2 in the editor with the subtitle selected and numbered references enabled.](../assets/readme/guide/edit.png)

Click **导出可编辑 PPT** to save a separate file. Here is the rendered second slide of this export. The footer uses short references. The notes retain the exact locations for the means, the plotting convention and the original image.

![Exported slide 2 with a chart on the left, the 3.4 MPa difference on the right and two numbered sources in the footer.](../assets/readme/guide/output.png)

> **Slide 2 · Speaker notes**<br>
> 02-weekly-notes.md · line 5<br>
> 02-weekly-notes.md · line 6<br>
> 01-tensile-curves.png · original figure

Export pending edits before changing the layout and regenerating. **移除全稿来源** removes source fields, reference slots and the sources in speaker notes throughout the deck. Keep an attributed copy first.

## Import native PowerPoint objects

On a content slide without a main picture, chart or table, select the source PPTX and its slide number.

| Chart and table | Diagram selection |
| :---: | :---: |
| [![Imported native column chart and table](../assets/readme/guide/native.png)](../assets/readme/guide/native.png) | [![Selection includes all three steps and arrows](../assets/readme/guide/diagram.png)](../assets/readme/guide/diagram.png) |

- **从原稿导入图表** imports one native chart with an embedded XLSX workbook, one native table, or both. Edit the chart data and table cells in PowerPoint after export.
- **从原稿导入示意图** imports ordinary shapes, text and connectors. Select both ends of every connector.

[Native object requirements and limits](../plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)

## Offline gallery

**127 slide examples and 200 individual plots.** The library includes 100 paired plots and 27 layouts for multiple plots, 3D figures, timelines, tables and citations. These examples use independent synthetic values. The citations illustrate formatting only.

Choose **浏览全部样页** on the home screen or open the extracted [index.html](../examples/synthetic-gallery/index.html) in your browser. GitHub's file view displays the source. Search the gallery using any ID below.

![The gallery lets you filter by use case, category and ID, or switch between slides, plots and the selected set.](../assets/readme/guide/gallery.png)

### Plot count and measurement type

| `W01` Single tensile plot | `A01` Curve and replicates |
| :---: | :---: |
| [![Single tensile plot](../assets/readme/guide/W01.png)](../assets/readme/guide/W01.png) | [![Curve and replicates](../assets/readme/guide/A01.png)](../assets/readme/guide/A01.png) |
| `W03` Three thermal plots | `W06` Four volume and density plots |
| [![Three thermal plots](../assets/readme/guide/W03.png)](../assets/readme/guide/W03.png) | [![Four volume and density plots](../assets/readme/guide/W06.png)](../assets/readme/guide/W06.png) |
| `E01` Amplitude and frequency sweeps | `L03` Surface potential map and profile |
| [![Amplitude and frequency sweeps](../assets/readme/guide/E01.png)](../assets/readme/guide/E01.png) | [![Surface potential map and profile](../assets/readme/guide/L03.png)](../assets/readme/guide/L03.png) |
| `X01` 3D response surface | `X03` Diffraction waterfall plot |
| [![3D response surface](../assets/readme/guide/X01.png)](../assets/readme/guide/X01.png) | [![Diffraction waterfall plot](../assets/readme/guide/X03.png)](../assets/readme/guide/X03.png) |

### Plans, tables and weekly reports

| `Y01` Research timeline | `Y02` Retest workflow |
| :---: | :---: |
| [![Research timeline](../assets/readme/guide/Y01.png)](../assets/readme/guide/Y01.png) | [![Retest workflow](../assets/readme/guide/Y02.png)](../assets/readme/guide/Y02.png) |
| `Y03` Gantt chart | `Z08` Weekly report and next steps |
| [![Gantt chart](../assets/readme/guide/Y03.png)](../assets/readme/guide/Y03.png) | [![Weekly report and next steps](../assets/readme/guide/Z08.png)](../assets/readme/guide/Z08.png) |
| `Z01` One summary table | `Z02` Two tables before and after conditioning |
| [![One summary table](../assets/readme/guide/Z01.png)](../assets/readme/guide/Z01.png) | [![Two tables before and after conditioning](../assets/readme/guide/Z02.png)](../assets/readme/guide/Z02.png) |
| `Z03` Three ranking tables | `Z05` Figure with a reference footer |
| [![Three ranking tables](../assets/readme/guide/Z03.png)](../assets/readme/guide/Z03.png) | [![Figure with a reference footer](../assets/readme/guide/Z05.png)](../assets/readme/guide/Z05.png) |

### Colors, fonts and individual plots

Open `A01`, choose orange and black, then select **图 a**. Change the axis typeface, export PNG or SVG, or save the synthetic CSV. In slide view, toggle the takeaway below the plot. Other palettes include blue/red, teal/orange, indigo/purple, blue/gold and dark green.

![The orange and black tensile plot with controls for axis type, colors, PNG, SVG and CSV.](../assets/readme/guide/single.png)

### Build a deck from selected samples

Click **加入样页** for `A01`, `X01` and `Y03`. Open **已选样页**, use the arrows to reorder slides and export a three-slide ZIP. From the repository root, run the following with your actual ZIP path.

```sh
python -m pip install -r requirements.txt
python examples/synthetic-gallery/render.py meeting-samples-3.zip --out out/samples
```

Select **打开 PPT 初稿** in the workbench and open `out/samples/synthetic-01.pptx`.

| Three selected slides | Reopened PPTX |
| :---: | :---: |
| [![Tensile curves, a surface and a Gantt chart in order](../assets/readme/guide/selected.png)](../assets/readme/guide/selected.png) | [![The three-slide draft with the response surface selected](../assets/readme/sample-editor.png)](../assets/readme/sample-editor.png) |

**Editing scope**　The title, example label and takeaway are editable text. Each slide's figure area is one composite image, including any tables, axes or Gantt bars. Edit colors or axis type in the gallery and re-export.

Reloading the workbench clears the selection. To keep selections across sessions, choose **保存离线版**, then make your selections in the saved HTML. [Selection, export and automatic splitting](../examples/synthetic-gallery/README.md)

<a name="install-the-dsh-workbench"></a>

## Install the workbench

<details>
<summary>Updating a previous installation</summary>

[Update the Git remote](../README.en.md#install-the-workbench) without moving the checkout. Existing DSH links point to that directory. The internal DSH package ID `@local/group-meeting-ppt-workbench`, the skill and snapshot identifier `group-meeting-ppt`, and `GROUP_MEETING_PPT_*` settings remain compatible. Older release downloads retain their original filenames.

</details>

**Choose one installation.** Both use the same interface to import materials, confirm findings, choose layouts and edit the deck. Select a screenshot to see the full-size view.

| [Standalone](#standalone) | [DeepSeek Harness plugin](#dsh) |
| :---: | :---: |
| [![Standalone home with materials, two starter decks and the gallery](../assets/readme/guide/standalone.png)](../assets/readme/guide/standalone.png) | [![The same home in DSH with the workbench selected in the sidebar](../assets/readme/guide/dsh-installed.png)](../assets/readme/guide/dsh-installed.png) |
| Open the workbench in a local browser without DSH | Keep the DSH sidebar and continue a conversation while editing |

Run the commands in Windows PowerShell from the root of the full checkout. Both installations require Python. You can edit the sample decks without a model.

<a name="standalone"></a>

### Option 1 · Standalone

Install Node.js 22 or later and npm.

```powershell
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone start
```

Open the full local URL printed in the terminal. For subsequent launches, run the last command only. The [sample template](../examples/dsh-block-bridge/group-meeting.pptx) is built in. [Configure a model](../standalone/README.md) to review your own materials.

<a name="dsh"></a>

### Option 2 · DSH plugin

Use the same DSH Web profile you normally use for chat. If needed, install DSH with Node.js 24.24 and `npm install -g @deepseek-ai/dsh`. These commands select the bundled template.

```powershell
dsh --version
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:GROUP_MEETING_PPT_TEMPLATE = (Resolve-Path 'examples/dsh-block-bridge/group-meeting.pptx').Path
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the full URL printed by DSH and choose **FigMeet · 组会 PPT** in the sidebar. Keep the linked checkout in place. If you already installed via `link:`, update the checkout, restart DSH and refresh the page. Set a default model in DSH to review your materials. [Setup and troubleshooting](../plugins/dsh-workbench/README.md#本机安装)

### Continue a conversation while editing

Select a conversation in DSH, open **FigMeet · 组会 PPT** and click **当前对话**. Ask for a shorter conclusion for slide 2, then follow up in the regular chat. Closing the panel keeps your current slide and edits in place. Export your draft before leaving the workbench.

![Editing the second slide with the original DSH conversation open beside it](../assets/readme/guide/dsh-chat.png)

### Discuss a specific slide

Open slide 2 in the editor and select **附加当前页** beside the composer. Start with an empty selection. Pick the slide image, current text, associated records or a title-only outline. Review the preview and redact data as needed.

| Select and preview | Continue in regular chat |
| :---: | :---: |
| [![Slide 2 with the image, text and synthetic records selected](../assets/readme/guide/dsh-attach.png)](../assets/readme/guide/dsh-attach.png) | [![The image, quoted material and reply in the same DSH session](../assets/readme/guide/dsh-session.png)](../assets/readme/guide/dsh-session.png) |

**加入输入框** adds the selection to the draft. Send it explicitly to share the message with the other window. Screenshots include visible slide content and need a model that accepts images. This example uses DSH with local simulated replies. Standalone editing does not connect to DSH chat. [Scope and privacy](../plugins/dsh-workbench/README.md#附加当前页)

<a name="other-ways-to-work"></a>

## Generate from an outline with Python

<details>
<summary>Use the existing command line or desktop tools for a YAML outline</summary>

Run the standalone generator with the [example outline](../assets/demo_brief.yaml) and the `lab` template for a 12-slide deck. [Download the example](https://github.com/YueQiandesedianzi/FigMeet/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

Run `python scripts/workbench.py` to edit the [outline and slide order](../assets/readme/guide/desktop.png) or [theme colors and fonts](../assets/readme/guide/template.png) in the desktop editor.

- See the [layout reference](../references/layout-library.md). Use `--history-dir` to save snapshots and `--slide N` to regenerate a slide.
- Use [template_wizard.py](../scripts/template_wizard.py) to extract colors and fonts from a reference deck. See [SKILL.md](../SKILL.md) for agent-assisted outlines.

</details>

## Data handling and limitations

- The gallery draws figures locally without reading research materials. Public examples use synthetic inputs. Keep your own drafts, sources and exports private.
- Model review sends only approved filenames, selected text or table ranges, location labels and image references, plus your optional brief and current exchange. A separate DSH chat attachment can include a screenshot if you choose it. Original image pixels are used for local previews. Check authorization and provider terms before processing unpublished work.
- Review history defaults to `~/.group-meeting-ppt/group-meeting-reviews` in standalone mode and `$DSH_HOME/group-meeting-reviews` in DSH. Keep these directories out of public commits.

<a name="project-architecture"></a>

## Development and tests

[Standalone](../standalone/) · [DSH plugin](../plugins/dsh-workbench/) · [Generator](../scripts/generate_ppt.py) · [Gallery](../examples/synthetic-gallery/) · [Desktop usability](workbench-usability.md) · [Object editing experiments](../v2/README.md)

<details>
<summary>Run local checks</summary>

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

Tkinter UI tests require a display. Optional v2 round-trip tests need an Office conversion environment. The gallery check covers the example directory. Review any new content and exports before updating the verified digests.

</details>

## Feedback and license

[Open an issue](https://github.com/YueQiandesedianzi/FigMeet/issues) · [Changelog](../CHANGELOG.md) · [MIT license](../LICENSE)

Include your operating system, tool versions, steps to reproduce and relevant errors. Use a minimal anonymized example for reports involving research materials.

Thanks to Bohrium for model services during development and to the contributors of python-pptx, PyYAML, Pillow, lxml, NumPy and Matplotlib.
