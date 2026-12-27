# FigMeet · 独立版科研组会工作台

如果只需要整理材料、选版和导出，请直接运行本机 Web 版。它使用与 [DSH 插件](../plugins/dsh-workbench/README.md)相同的页面和制稿工具。独立版不连接 DSH 会话。

![独立版工作台首页](../assets/readme/guide/standalone.png)

## 在本机启动

保留完整仓库。在根目录打开终端，准备 Python 3、Node.js 22 或更高版本和 npm。Windows 使用 `python`，macOS 和 Linux 使用 `python3`。使用虚拟环境时先激活它。

```powershell
python -m pip install -r standalone/requirements.txt
npm --prefix standalone ci
npm --prefix standalone start
```

用本机浏览器打开终端显示的完整地址。地址含本次启动的访问凭证，请勿分享。服务只监听 `127.0.0.1`。关掉服务前请先导出改好的 PPT，再按 Ctrl+C。下次运行最后一行即可。

点击「拉伸实验周报」，改第 2 页的副标题并导出，即可验证编辑功能。浏览样页、编辑示例和已有初稿均无需模型。

## 梳理需求

不必先选文件夹。先按下方说明配置模型，在页顶点「梳理需求」，写下想到的内容。「开始梳理」会给出指令草稿，每次只问一个影响制作的问题。可点「按建议来」或补充答案。想收束时点「先出指令」，可以修改并复制结果。

![独立版梳理五分钟组会的重点，使用本地模拟回复](../assets/readme/guide/standalone-brief.png)

- 本次想法和问答只在主动梳理时提交给配置的模型。面板收起后可继续，刷新页面会清空这段临时问答。不会同步到 DSH。
- 首次选择一个没有审阅记录的材料目录后，如果制稿指令栏为空，可在面板点「填入制稿指令」。也可以手工粘贴。确认后再点「AI 梳理本周材料」。
- 已采用的指令会随审阅记录保存。重新打开同一目录时继续原有记录。更换目录时清空尚未采用的指令栏，面板中的草稿可继续编辑。

## 使用自己的材料

多选或拖入文件，点图旁的「＋」直接排版。也可以点「沿用上周 PPT」选页和替换对象。浏览器选入的材料可保存排版清单，本机目录支持保存进度、刷新与重核。可编辑工作稿无需模型或 LibreOffice。可选的静态分享副本依赖本机 LibreOffice。[支持格式、恢复和分享限制](../plugins/dsh-workbench/README.md#weekly)。

点「选择材料文件夹」调用 Python Tk 的系统选框。没有图形桌面或 Tk 时，先在终端设置材料目录，重启后点「导入指定材料」。以下 PowerShell 示例只读取仓库的模拟材料。

```powershell
$env:GROUP_MEETING_PPT_MATERIAL_DIRECTORY = (Resolve-Path 'examples/dsh-materials-report/materials').Path
npm --prefix standalone start
```

### 可选配置

如需使用「梳理需求」或「AI 梳理本周材料」，请在启动前设置前两项。使用服务提供的实际值。不要把密钥或未公开的材料写进仓库。

| 环境变量 | 含义 |
| --- | --- |
| `GROUP_MEETING_PPT_CHAT_URL` | 兼容 OpenAI Chat Completions 的完整 HTTPS 地址，包含接口路径。仅回环地址也允许 HTTP。 |
| `GROUP_MEETING_PPT_MODEL` | 上述服务接受的模型名称。模型须支持非流式文本响应。 |
| `GROUP_MEETING_PPT_API_KEY` | 服务要求时提供。仅由本机服务端读取。 |
| `GROUP_MEETING_PPT_TEMPLATE` | 自定义模板的完整路径，默认使用[仓库示例模板](../examples/dsh-block-bridge/group-meeting.pptx)。[模板要求](../plugins/dsh-workbench/README.md#准备环境) |
| `GROUP_MEETING_PPT_HOME` | 默认使用用户目录下的 `.group-meeting-ppt`。确认记录保存在其中的 `group-meeting-reviews` 目录。 |

勾选后，材料梳理仅发送本次选中的文件名、定位标签、文字或表格选区、图片索引，以及主动填写的指令和本轮问答。预览和排版不会自动发送材料。模型不接收原图像素。请先核对分享权限。完整流程见[操作图解](../docs/guide.md#从自己的材料开始)。

## 检查安装

运行 `npm --prefix standalone test`。测试使用临时材料和本机模拟回复，无需真实模型凭据。若浏览器显示授权提示，请从终端复制本次启动的完整地址，在同一个标签页中打开。
