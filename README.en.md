# Group Meeting PPT · Research presentation workbench

Turn research notes into an editable PowerPoint deck. Check each finding against its source, choose a layout for each slide, and find the original source locations in the speaker notes.

[Try a draft](#example-decks) · [Browse samples](#offline-gallery) · [Install the workbench](#install-the-dsh-workbench) · [Use Python](#generate-from-an-outline-with-python) · [简体中文](README.md)

![Workbench home with folder import, draft editing, two examples and live previews of a tensile test, a response surface and a Gantt chart.](assets/readme/workbench.png)

## Choose a starting point

| What you have | Where to start | Requirements |
| --- | --- | --- |
| You want to try layouts | Open the [offline gallery](examples/synthetic-gallery/README.md) locally | A browser |
| A compatible workbench draft | Choose **打开 PPT 初稿** (Open draft) | DSH and Python |
| Word files, PDFs, notes or figures | Choose **选择材料文件夹** (Select materials folder) | DSH, Python, a default model and a compatible template |
| A YAML outline | Run the [generator](scripts/generate_ppt.py) or [desktop workbench](scripts/workbench.py) | Python and the root requirements |

Use **Code → Download ZIP** on the current branch or clone this repository. Keep `examples/`, `plugins/` and `scripts/` in their original locations. The [v0.1.4 release](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) predates the gallery and the new home screen.

<a name="research-example"></a>

## Example decks

Open **组会 PPT 工作台** in DeepSeek Harness (DSH). Under **试用模拟初稿**, select a four-slide deck. You can edit and export these drafts without configuring a model or a template.

| Example | Try this |
| --- | --- |
| [Tensile test report](examples/dsh-materials-report/README.md) · [Download PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) | Change the subtitle on slide 2, export, and check the references in PowerPoint's speaker notes. |
| [Block bridge comparison](examples/dsh-block-bridge/README.md) · [Download PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) | Compare slide 4 with paragraph 3 of the Word file. Try different fonts, colors and citation styles. |

<details>
<summary>Preview the four-slide tensile report</summary>

![Weekly progress, tensile curves, open questions and next steps from a simulated experiment.](examples/dsh-materials-report/overview.png)

</details>

## Offline gallery

**127 sample slides and 200 individual plots.** The gallery pairs the plots on 100 slides. Another 27 slides cover figure layouts, 3D plots, planning, tables, weekly reports and references. The data and findings are synthetic. Citations use placeholders.

| Purpose | Sample IDs |
| --- | --- |
| Characterization | `A01` tensile test · `C02` thermal analysis · `E01` rheology · `L03` surface potential |
| Multi-panel and 3D figures | `W03` three panels · `W06` four panels · `X01` response surface · `X03` waterfall |
| Research planning | `Y01` milestones · `Y02` verification plan · `Y03` Gantt chart |
| Summaries | `Z01`–`Z03` one to three tables · `Z05` citation · `Z08` weekly report |

1. Choose **浏览全部样页** (Browse all) on the home screen or open the local [index.html](examples/synthetic-gallery/index.html) in a browser. GitHub's file view displays source code.
2. Search by ID and click **加入样页** (Add). In **已选样页** (Selected), change the order, colors or takeaways, then export a ZIP. Individual plots also support PNG, SVG and synthetic CSV data.
3. Run these commands from the repository root, replacing the ZIP name with your export path. Open `out/samples/synthetic-01.pptx` in the workbench.

```sh
python -m pip install -r requirements.txt
python examples/synthetic-gallery/render.py meeting-samples-5.zip --out out/samples
```

Titles, sample labels and takeaways are editable. Each figure area is a single image. Change axes or chart colors in the gallery and export again. Reloading the workbench clears the selection. Choose **保存离线版** to save the standalone gallery, then open that file to select slides across sessions. [Gallery guide](examples/synthetic-gallery/README.md)

## Install the DSH workbench

Install DSH Web and Python. Run these Windows PowerShell commands from the repository root.

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the full URL printed by DSH and select **组会 PPT 工作台** in the sidebar. Keep the same `DSH_HOME` for future sessions. If you already use a linked checkout, update that checkout, restart DSH and refresh the page.

<a name="workbench-highlights"></a>
<a name="why-group-meeting-ppt"></a>

### Start from your own materials

Set a default model in DSH. For generation, use a 16∶9 PPTX template with at least four slides. Slide 4 must have a title placeholder and native notes. You can set `GROUP_MEETING_PPT_TEMPLATE` to the [example template](examples/dsh-block-bridge/group-meeting.pptx) before launching DSH.

1. **Import** a folder and check Word paragraphs, table cells, PDF pages and lines in your notes. You can manually transcribe scanned pages.
2. **Review** the proposed findings. Edit, reorder and approve each item against the original evidence. Only approved items enter layout selection.
3. **Choose layouts** for text, evidence or figures, then generate a draft.
4. **Edit and export.** Click text on the canvas to change the wording, fonts and citation format. Export outstanding changes before regenerating a layout.

[Installation, templates and troubleshooting](plugins/dsh-workbench/README.md) · [Native chart, table and diagram support](plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)

### Demo

[Watch the 34-second demo](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4). The recording uses the earlier interface, a fictional block bridge and a saved review.

<details>
<summary>Watch the workflow here</summary>

![Trace a Word paragraph, approve a finding, edit slide 4 and review the exported speaker notes.](assets/readme/evidence-demo.gif)

</details>

<a name="other-ways-to-work"></a>

## Generate from an outline with Python

The independent generator works without DSH. Run the following from the repository root for a 12-slide example. [Download the example deck](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

- Read the [example outline](assets/demo_brief.yaml) and [layout reference](references/layout-library.md). Use `--history-dir` to save snapshots and `--slide N` to regenerate a slide.
- Run `python scripts/workbench.py` to edit outlines, manage themes or open the gallery from the desktop toolbar. [template_wizard.py](scripts/template_wizard.py) extracts colors and fonts from a reference deck.
- For agent-assisted outlines, see [SKILL.md](SKILL.md).

## Data handling and limitations

- The gallery draws figures locally and does not read your materials. Keep research files and exports outside public commits.
- Online review sends evidence text, relative paths, source locations, image indexes, findings and the Q&A to the configured model provider. Original image pixels are used for local previews. Check authorization and provider terms before using unpublished material.
- DSH stores review text and source versions under `$DSH_HOME/group-meeting-reviews`. Keep this directory private.

<a name="project-architecture"></a>

## Development and tests

[DSH plugin](plugins/dsh-workbench/) · [Generator](scripts/generate_ppt.py) · [Gallery](examples/synthetic-gallery/) · [Desktop usability](docs/workbench-usability.md) · [Object editing experiments](v2/README.md)

<details>
<summary>Run local checks</summary>

```sh
python examples/synthetic-gallery/check.py
node --test plugins/dsh-workbench/tests/examples.test.js plugins/dsh-workbench/tests/review.test.js
python -m unittest discover -s tests -v
python -m unittest discover -s v2/tests -v
```

Tkinter UI tests require a display. Optional v2 round-trip tests need an Office conversion environment. The gallery check covers the example directory. Review any new content and exports before updating the verified digests.

</details>

## Feedback and license

[Open an issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Include your operating system, tool versions, steps to reproduce and relevant errors. Use a minimal anonymized example for reports involving research materials.

Thanks to Bohrium for model services during development and to the contributors of python-pptx, PyYAML, Pillow, lxml, NumPy and Matplotlib.
