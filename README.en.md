<p align="center">
  <img src="assets/readme/figmeet-cover-en.png" width="100%" alt="FigMeet · Lab notes to research slides. Local editing, editable PPTX, optional AI.">
</p>

<p align="center">
  <strong>FigMeet · Research presentation workbench</strong> · <a href="README.md">简体中文</a> · <a href="LICENSE">MIT</a>
</p>

<p align="center">
  <a href="#install-the-workbench"><strong>Install</strong></a> · <a href="#demo">Demo</a> · <a href="#start-from-your-own-materials">Files</a> · <a href="#offline-gallery">Gallery</a> · <a href="docs/guide.en.md">Guide</a> · <a href="CHANGELOG.md">Changelog</a>
</p>

Build a lab meeting deck from plots, spreadsheets and last week’s slides. Keep charts editable in PowerPoint and trace findings back to the source. **Manual layout runs locally without a model.** Choose what to share if you want AI assistance. The workbench interface is in Chinese.

<a name="demo"></a>
<a name="start-with-a-few-files"></a>

[![19-second walkthrough of a real session. Add a curve and a CSV chart, compare results, check the file and export.](assets/readme/figmeet-demo.gif)](docs/guide.en.md#sources)

<p align="center">
  <a href="assets/readme/guide/tensile-export.png"><strong>Result</strong></a> · <a href="docs/guide.en.md#sources">Steps</a> · <a href="docs/guide.en.md#demo">70s video</a> · <a href="docs/tour.html">Offline tour</a>
</p>

The left plot remains an image. The right chart has an editable workbook built from [this CSV](examples/dsh-materials-report/materials/03-mean-peak.csv). The difference of **3.4 MPa** comes from the means of three simulated runs per group in the [weekly record](examples/dsh-materials-report/materials/02-weekly-notes.md?plain=1#L5).

<a name="install-the-dsh-workbench"></a>

## Install the workbench

| [Standalone](#standalone) | [DeepSeek Harness plugin](#dsh) |
| :---: | :---: |
| [![Standalone workbench home](assets/readme/guide/standalone.png)](assets/readme/guide/standalone.png) | [![The workbench inside DSH](assets/readme/guide/dsh-installed.png)](assets/readme/guide/dsh-installed.png) |
| Work in your browser. Configure a model only if needed. | Use your DSH model and keep the current chat beside your slides. |

**Choose one.** Both versions use the same editor. Clone this repository or select **Code → Download ZIP** and extract the full source. Run commands from the repository root. The v0.1.4 installers predate the current workbench.

```sh
git clone https://github.com/YueQiandesedianzi/FigMeet.git
cd FigMeet
```

<details>
<summary>Already have a checkout?</summary>

Keep your local directory, especially if DSH uses a `link:` installation. Check `git remote -v` first. For a direct clone with an HTTPS origin, update it with the command below. If you use a fork, keep its origin and update only the upstream remote that points here.

```sh
git remote set-url origin https://github.com/YueQiandesedianzi/FigMeet.git
```

For SSH, use `git@github.com:YueQiandesedianzi/FigMeet.git`. Existing plugin IDs, configuration keys and review history still work.

</details>

<a name="standalone"></a>

### Standalone

Requires Python 3, Node.js 22 or later and npm. On macOS or Linux, substitute `python3` if needed.

```sh
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone start
```

Open the complete local URL printed in the terminal. It contains an access token, so keep it private. Next time, run just the last command. [Model and template settings](standalone/README.md)

<a name="dsh"></a>

<details>
<summary><strong>Install the DSH plugin</strong> · Windows PowerShell</summary>

Use your existing DSH Web profile or install DSH with Node.js 24.24 and `npm install -g @deepseek-ai/dsh`. The commands below use the bundled template.

```powershell
dsh --version
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:GROUP_MEETING_PPT_TEMPLATE = (Resolve-Path 'examples/dsh-block-bridge/group-meeting.pptx').Path
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the URL printed by DSH and select **FigMeet · 组会 PPT** in the sidebar. Keep the checkout in place for `link:`. Restart DSH and refresh after updating the source. [Setup and troubleshooting](plugins/dsh-workbench/README.md#本机安装)

</details>

<a name="research-example"></a>
<a name="example-decks"></a>

**First run** — Open the [tensile report](examples/dsh-materials-report/overview.png) or the [block bridge study](examples/dsh-block-bridge/overview.png). Both are editable four-slide examples with synthetic inputs. Change the title on slide 2, export and look for the source in the speaker notes.

<a name="workbench-highlights"></a>
<a name="why-group-meeting-ppt"></a>

## Start from your own materials

Drop several files at once, paste screenshots or add more as you work. Follow the links for screenshots.

| Input | What you can do |
| --- | --- |
| Images, screenshots, static SVG | [Compare similar versions](assets/readme/guide/weekly-compare.png). Arrange 1–4 objects [side by side](assets/readme/guide/weekly-board.png) or split them across slides. Reorder, replace or keep as a source only. |
| Word, TXT, Markdown | [Pick paragraphs, whole tables, illustrations and captions](assets/readme/guide/weekly-word.png). Keep locations for review. |
| PDF, multi-frame TIFF | [Crop a PDF region](assets/readme/guide/weekly-pdf.png), transcribe scanned text or [pick a TIFF frame](assets/readme/guide/weekly-tiff.png). Keep the original for quantitative analysis. |
| Excel, CSV | [Choose a sheet and range](assets/readme/guide/weekly-excel.png) for native tables, column charts or line charts. Specify the axis label and unit. |
| A previous PPTX | [Choose a slide](assets/readme/guide/weekly-slides.png), its layout or an individual object. [Replace one result in place](assets/readme/guide/weekly-replace.png). |
| Work in progress | Save progress or reload a manifest with the original files. [Review changed sources](assets/readme/guide/weekly-recheck.png) after refreshing the directory. |
| YAML outline | Use the [desktop editor](assets/readme/guide/desktop.png) or the [Python CLI](#generate-from-an-outline-with-python). |

<a name="import-native-powerpoint-objects"></a>

| Keep charts and tables editable | Import shapes and connectors |
| :---: | :---: |
| [![Native chart and table](assets/readme/guide/native.png)](assets/readme/guide/native.png) | [![Editable diagram selection](assets/readme/guide/diagram.png)](assets/readme/guide/diagram.png) |

[Supported formats and recovery limits](plugins/dsh-workbench/README.md#weekly) · [Native object requirements](docs/guide.en.md#import-native-powerpoint-objects)

<a name="brief"></a>

## From rough ideas to reviewed slides

> I have five minutes. Compare A and B so we can decide which group to test again. Skip the synthesis details.

Choose **梳理需求** to answer one question at a time. Ask for a brief whenever you are ready, or enter instructions directly. Standalone uses a temporary conversation. In DSH, use `/ppt-grill-me` in your current chat and continue it beside your slides.

| Clarify the brief | Select what the model receives |
| :---: | :---: |
| [![Standalone questions](assets/readme/guide/standalone-brief.png)](assets/readme/guide/standalone-brief.png) | [![Selected paragraphs and image references](assets/readme/guide/weekly-scope.png)](assets/readme/guide/weekly-scope.png) |

<a name="review"></a>
<a name="layouts"></a>

| Review against source records | Choose layouts slide by slide |
| :---: | :---: |
| [![Review the findings](assets/readme/guide/review.png)](assets/readme/guide/review.png) | [![Layout preview](assets/readme/guide/wide-paper.png)](assets/readme/guide/wide-paper.png) |

Adjust slide order, titles, fonts, text colors and citation style. AI review requires a configured model. Generating a draft from reviewed findings also requires a template. The examples use simulated replies. [Workflow](docs/guide.en.md#start-from-your-own-materials) · [Discuss a slide in DSH](docs/guide.en.md#discuss-a-specific-slide)

<details>
<summary>View DSH conversation and attachment previews</summary>

| Continue the same chat | Review slide context |
| :---: | :---: |
| [![DSH conversation](assets/readme/guide/dsh-chat.png)](assets/readme/guide/dsh-chat.png) | [![DSH attachments](assets/readme/guide/dsh-attach.png)](assets/readme/guide/dsh-attach.png) |

Select a screenshot, text, linked data or a slide-title outline. Confirming adds the context to a draft. Send it when ready.

</details>

## Offline gallery

**127 synthetic slides, 200 individual plots and six palettes.** Search for a sample ID. Adjust axis fonts, toggle the conclusion or export individual plots as PNG, SVG or synthetic CSV data.

| Tensile tests · A01 | Thermal analysis · W03 | 3D response · X01 |
| :---: | :---: | :---: |
| [![Tensile curves](assets/readme/guide/A01.png)](assets/readme/guide/A01.png) | [![Three thermal plots](assets/readme/guide/W03.png)](assets/readme/guide/W03.png) | [![Response surface](assets/readme/guide/X01.png)](assets/readme/guide/X01.png) |
| **Gantt · Y03** | **Three tables · Z03** | **Weekly summary · Z08** |
| [![Schedule](assets/readme/guide/Y03.png)](assets/readme/guide/Y03.png) | [![Ranking tables](assets/readme/guide/Z03.png)](assets/readme/guide/Z03.png) | [![Progress and next steps](assets/readme/guide/Z08.png)](assets/readme/guide/Z08.png) |

[One to four plots, rheology, potential and 3D spectra](docs/guide.en.md#plot-count-and-measurement-type) · [Timelines, tables and citations](docs/guide.en.md#plans-tables-and-weekly-reports) · [Colors and fonts](assets/readme/guide/single.png)

After extracting the repository, open [docs/tour.html](docs/tour.html) in a browser for the interactive tour, or open the [gallery](examples/synthetic-gallery/index.html) to select, reorder and export samples. GitHub’s file viewer only shows HTML source.

[Build a deck from the gallery ZIP](docs/guide.en.md#build-a-deck-from-selected-samples). Titles and conclusions remain editable. The figure area is a composite image, so change its tables, labels and axes in the gallery.

<a name="export"></a>

## Export and share

| Continue editing | Share a static copy |
| :---: | :---: |
| [![Edit text and references](assets/readme/guide/edit.png)](assets/readme/guide/edit.png) | [![Check objects, notes and embedded files](assets/readme/guide/weekly-share.png)](assets/readme/guide/weekly-share.png) |
| Keep native objects. Inspect notes, hidden content and workbooks. | Requires LibreOffice. Each slide becomes a single image. |

**Check the visible content before sharing.** Removing references leaves embedded data intact. Flattening still shows every visible result. Preview and layout do not automatically submit materials. Review selected text, tables, image references and instructions before using AI. DSH screenshots require separate confirmation. [Data handling and local storage](docs/guide.en.md#data-handling-and-limitations)

<a name="other-ways-to-work"></a>

## Generate from an outline with Python

The existing generator produces a 12-slide deck using the [sample YAML](assets/demo_brief.yaml) and `lab` template.

```sh
python -m pip install -r requirements.txt
python scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

- Launch the [desktop editor](assets/readme/guide/desktop.png) via `python scripts/workbench.py`. The [template wizard](scripts/template_wizard.py) extracts colors and fonts.
- Use `--slide N` to rebuild one slide or `--history-dir` for snapshots. [Layout fields](references/layout-library.md) · [Agent instructions](SKILL.md)

<a name="project-architecture"></a>

## Project and support

[Illustrated guide](docs/guide.en.md) · [Local tests](docs/guide.en.md#development-and-tests) · [Experimental editor](v2/README.md) · [Open an issue](https://github.com/YueQiandesedianzi/FigMeet/issues) · [MIT license](LICENSE)

Include versions and steps to reproduce with a minimal anonymized example. Thanks to Bohrium for model services during development and to our open-source dependencies’ contributors.
