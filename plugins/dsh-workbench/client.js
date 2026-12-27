window.__ModuleLoader__.load({
  id: '@local/group-meeting-ppt-workbench',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    // DSH persists this key across upgrades. The visible product name is independent.
    const id = 'group-meeting-ppt-workbench';
    const briefCommand = '/ppt-grill-me';
    const api = '/api/group-meeting-materials';
    const css = `
.gm-layout{display:flex;min-width:0;height:100%;width:100%;position:relative;container:gm-layout / inline-size}
.gm-view{flex:1;min-width:0;height:100%;container:gm-view / inline-size}
.gm-chat{box-sizing:border-box;display:flex;flex-direction:column;flex:0 0 clamp(380px,34cqw,560px);min-width:0;min-height:0;
  border-left:1px solid var(--dsw-alias-border-l3,#dbe3ea);background:var(--dsw-alias-bg-base,#fff)}
.gm-chat{position:relative}
.gm-chat:has(.gm-share) :is(.gm-chat-body,.gm-chat-heading,.gm-attach-button,.gm-attach>span){visibility:hidden}
.gm-attach{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 20px 14px;font-size:13px;line-height:1.5}
.gm-attach>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.7}
.gm-attach>span[data-different=true]{color:#a55516;opacity:1;font-weight:600}
.gm-attach button{display:inline-flex;justify-content:center;align-items:center;gap:6px;cursor:pointer;color:inherit;border:0;border-radius:8px;padding:7px 12px;font:inherit;font-weight:600}
.gm-attach button:disabled{opacity:.48;cursor:default}
.gm-attach .gm-attach-button{color:#006a63;background:#e5f4ef;white-space:nowrap}
.gm-attach .gm-attach-button:hover{background:#d5eee6}
.gm-attach>span{max-width:100%;min-width:0}
.gm-attach .gm-attach-button[aria-pressed=true]{background:#006a63;color:white}
.gm-attach>span[role=alert]{color:#9e341a;white-space:normal;opacity:1}
.gm-attach .gm-hint{color:#315d58;opacity:1;white-space:normal;font-weight:500}
.gm-share{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;background:#fff;color:#172639;--edge:#dbe3ea;color-scheme:light}
.gm-share *{box-sizing:border-box}
.gm-share-head,.gm-share-footer{display:flex;align-items:center;gap:12px;padding:16px 22px}
.gm-share-head{border-bottom:1px solid var(--edge);font-size:17px}
.gm-share-head span{font-size:14px;color:#55667a}
.gm-share-head button{margin-left:auto;background:transparent;padding:0 8px;font-size:22px;font-weight:400}
.gm-share-scroll{flex:1;min-height:0;overflow:auto;padding:16px 22px;overscroll-behavior:contain}
.gm-share-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.gm-share-options label{cursor:pointer;display:grid;grid-template-columns:17px auto;align-items:center;gap:3px 8px;padding:12px;border:1px solid var(--edge);border-radius:10px;font-size:14px;font-weight:650}
.gm-share-options label[data-on=true]{border-color:#188277;background:#f1faf7;color:#006a63}
.gm-share-options input{accent-color:#006a63;margin:0;width:16px;height:16px}
.gm-share-options small{grid-column:2;color:#55667a;font-weight:400;font-size:12px}
.gm-share-help{color:#55667a;margin-top:26px}
.gm-share h3{margin:17px 0 10px;font-size:15px}
.gm-share-preview{margin-bottom:17px;line-height:1.65;font-size:14px}
.gm-share-preview img{display:block;width:100%;border:1px solid var(--edge);border-radius:5px}
.gm-share-copy{margin-top:4px;color:#34465c;white-space:pre-wrap;overflow-wrap:anywhere}
.gm-share-preview textarea{resize:vertical;width:100%;background:#f8fafb;border:1px solid var(--edge);border-radius:8px;padding:10px 12px;color:inherit;font:inherit;margin-top:6px}
.gm-share-footer{justify-content:space-between;flex-wrap:wrap;color:#55667a;border-top:1px solid var(--edge)}
.gm-share-footer button{color:white;background:#006a63;padding:9px 16px;font-size:14px}
.gm-share [role=alert]{color:#ad3218;flex-basis:100%;margin:0}
@container gm-layout (max-width:378px){.gm-share-options{grid-template-columns:1fr}.gm-share-scroll{padding:12px}}
.gm-chat-heading{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:12px 18px 6px}
.gm-chat-heading strong{font-size:15px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.gm-chat-heading button{cursor:pointer;background:transparent;border:none;color:inherit;font-size:24px;width:32px;height:32px}
.gm-chat-body{isolation:isolate;display:flex;flex:1;min-height:0;min-width:0}
.gm-materials .gm-chat-toggle[aria-expanded=true]{color:var(--gm-green);background:var(--gm-mint)}
@container gm-layout (max-width:940px){
 .gm-chat{position:absolute;inset:0 0 0 auto;width:min(100%,440px);z-index:5;box-shadow:-8px 0 22px #17263914}
}

.gm-materials{height:100%;overflow:auto;padding:28px;color:var(--dsw-alias-label-primary,#212f29);background:var(--dsw-alias-bg-base,#fafcfb);font:inherit}
.gm-materials h1{margin:0 0 6px;font-size:24px}.gm-materials h2{font-size:15px;margin:0 0 12px}.gm-materials p{margin:0 0 12px}.gm-head{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:22px}.gm-workspace{display:grid;grid-template-columns:minmax(200px,290px) minmax(0,1fr);gap:16px}.gm-card{min-width:0;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:10px;padding:15px;background:var(--dsw-alias-bg-layer-1,#fff)}.gm-button{font:inherit;padding:7px 10px;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:7px;color:inherit;background:transparent;cursor:pointer}.gm-primary{background:#176348;color:white;border-color:#176348}.gm-button:disabled{opacity:.55;cursor:default}.gm-rows{display:grid;gap:6px}.gm-row{text-align:left;width:100%;overflow-wrap:anywhere}.gm-row[aria-current=true]{background:#17634818;border-color:#388567}.gm-caption{display:block;opacity:.78;font-size:12px;margin-top:2px}.gm-notice{padding:10px 0}.gm-notice:empty{display:none}.gm-anchor-body{white-space:pre-wrap;overflow-wrap:anywhere;background:#17634810;border-radius:7px;padding:12px;margin-top:10px}.gm-preview{margin-top:12px;max-width:100%;max-height:590px;object-fit:contain;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:6px}.gm-detail{margin-top:17px}.gm-detail h3{margin:0 0 5px;font-size:16px}.gm-error{color:var(--dsw-alias-label-danger,#b53b2f)}
.gm-transcription{display:grid;gap:6px;margin-top:10px}.gm-transcription textarea{font:inherit;color:inherit;background:transparent;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:6px;padding:8px;resize:vertical}
.gm-actions{display:flex;flex-wrap:wrap;gap:8px}.gm-review{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,315px);gap:18px}.gm-graph{padding:16px;display:grid;gap:12px;background:var(--dsw-alias-bg-layer-1,#edf4f0);border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:10px}.gm-root{justify-self:start;padding:8px 13px;border-radius:7px;background:#176348;color:white;font-weight:650}.gm-branches{margin-left:12px;border-left:1px solid #86ab98;padding-left:18px;display:grid;gap:8px}.gm-node{position:relative;padding:10px;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:8px;background:var(--dsw-alias-bg-base,#fff)}.gm-node:before{position:absolute;left:-19px;top:22px;border-top:1px solid #86ab98;width:18px;content:''}.gm-node[aria-current=true]{border-color:#388567;background:#17634812}.gm-node-head{display:flex;justify-content:space-between;align-items:center;gap:9px;margin-bottom:5px}.gm-handle{cursor:grab;font-size:16px}.gm-pill{font-size:12px;background:#17634818;border-radius:20px;padding:2px 7px}.gm-node-title{background:transparent;border:0;color:inherit;font:inherit;text-align:left;padding:2px 0;cursor:pointer}.gm-node .gm-actions{margin-top:7px}.gm-review textarea{width:100%;min-height:56px;padding:7px;border:1px solid #86ab98;border-radius:6px;background:var(--dsw-alias-bg-base,#fff);color:inherit;font:inherit;resize:vertical}.gm-question{margin-bottom:16px;border-left:3px solid #a67a35}.gm-question p{margin-bottom:6px}.gm-evidence .gm-rows{margin-bottom:8px}.gm-layouts{display:grid;gap:9px}.gm-preview-small{max-height:380px}
@container gm-view (max-width:850px){.gm-review{grid-template-columns:1fr}}
.gm-review textarea{box-sizing:border-box}
@container gm-view (max-width:650px){.gm-workspace{grid-template-columns:1fr}.gm-materials{padding:15px}}
.gm-deck{display:grid;grid-template-columns:minmax(200px,245px) minmax(0,1fr);gap:18px;align-items:start}.gm-deck-page{display:grid;gap:14px}.gm-deck-page .gm-actions{align-items:center}.gm-layout-control{display:flex;gap:9px;align-items:center}.gm-layout-control select{padding:6px 10px;border:1px solid #89a89a;border-radius:7px;background:var(--dsw-alias-bg-base,#fff);color:inherit;font:inherit}.gm-layout-stage{display:grid;place-items:center;padding:16px;background:var(--dsw-alias-bg-base,#eef3f0);border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:8px}.gm-paper{width:min(100%,960px);aspect-ratio:16/9;display:flex;flex-direction:column;background:#fff;color:#111;border:1px solid #d6dfd8;box-shadow:0 6px 18px #142c2010;container-type:inline-size;overflow:hidden}.gm-paper-title{text-align:center;padding:1.25% 0 1.05%;font:700 4.1cqw 'Microsoft YaHei',sans-serif;border-bottom:3px solid #800000}.gm-paper-body{display:grid;grid-template-columns:minmax(0,1fr);gap:1cqw 3cqw;min-height:0;flex:1;padding:2.2% 4.5% 4%;font:400 2.55cqw/1.45 'Microsoft YaHei',sans-serif;align-content:start}.gm-paper-topic{font-weight:700;color:#0000cc;margin-bottom:1.35cqw}.gm-paper-point{white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto}.gm-paper-body.gm-evidence-layout{grid-template-columns:1.35fr 1fr}.gm-paper-body.gm-evidence-layout .gm-paper-point{max-height:33cqw}.gm-paper-evidence{font-size:1.85cqw;overflow:auto;max-height:33cqw}.gm-paper-evidence ul{padding-left:1.3em;margin:0;overflow-wrap:anywhere}.gm-paper-figure{min-width:0;min-height:0;display:grid;place-items:center}.gm-paper-figure img{width:100%;height:100%;object-fit:contain;min-height:0}.gm-paper-body.gm-figure-side{grid-template-columns:1.5fr 1fr;grid-template-rows:auto minmax(0,1fr);align-content:stretch}.gm-figure-side .gm-paper-topic,.gm-figure-wide .gm-paper-topic{margin-bottom:.2cqw}.gm-paper-body.gm-figure-wide{grid-template-rows:auto minmax(0,1fr) auto;align-content:stretch}.gm-figure-wide .gm-paper-point{max-height:7cqw}.gm-download-status:empty{display:none}
/* Reserve the first row for the topic wrapper so the figure sits left of the point. */
.gm-figure-side > :first-child{grid-column:1/-1}
@container gm-view (max-width:850px){.gm-deck{grid-template-columns:1fr}}
.gm-edit-area{display:grid;grid-template-columns:minmax(155px,200px) minmax(0,1fr) minmax(175px,220px);gap:16px;align-items:start}.gm-edit-paper{position:relative}.gm-edit-rule{position:absolute;top:13.9%;left:0;width:100%;border-top:3px solid #800000;box-shadow:0 2px 2px #0003;pointer-events:none}.gm-edit-object{position:absolute;box-sizing:border-box;display:block;min-width:0;padding:0;border:0;background:transparent;color:inherit;text-align:left;white-space:pre-wrap;overflow:auto;overflow-wrap:anywhere;line-height:1.3}.gm-edit-object[data-role=chapter]{text-align:center;line-height:1.22}.gm-edit-object[data-role=chapter]:is(button,textarea){padding-top:.5cqw}.gm-edit-object:is(button,textarea){outline:0;cursor:text;border-radius:2px}.gm-edit-object:is(button,textarea):is(:hover,:focus-visible,[aria-pressed=true]){outline:1px solid #248b64;outline-offset:4px}.gm-edit-object textarea,.gm-edit-object:is(textarea){resize:none}.gm-edit-object[role=note]{pointer-events:none}.gm-edit-object:where(img){object-fit:contain}.gm-editor-tools{display:grid;gap:13px}.gm-editor-tools label{display:grid;gap:5px}.gm-editor-tools label :is(select,input){max-width:100%;padding:6px;border:1px solid #89a89a;border-radius:6px;color:inherit;background:var(--dsw-alias-bg-base,#fff);font:inherit}.gm-editor-tools input[type=color]{width:100%;height:34px;padding:3px}.gm-edit-stage{padding:12px}.gm-edit-caption{margin-top:8px}.gm-edit-file input{display:none}
@container gm-view (max-width:1100px){.gm-edit-area{grid-template-columns:minmax(145px,180px) minmax(0,1fr)}.gm-editor-tools{grid-column:2}}
@container gm-view (max-width:680px){.gm-edit-area{grid-template-columns:1fr}.gm-editor-tools{grid-column:auto}}
.gm-edit-object:is(button){display:flex;align-items:flex-start}.gm-edit-object:is(button)[data-role=chapter]{justify-content:center}
.gm-import-form{display:grid;gap:8px}.gm-import-form details div{display:grid;gap:8px;margin-top:8px}.gm-native-table{width:100%;height:100%;border-collapse:collapse;font:inherit}.gm-native-table :is(th,td){border:1px solid #cbd2d9;text-align:center;padding:1px 3px}.gm-native-table th{color:#0000cc;background:#f4f7fa}.gm-bar-preview{display:grid;grid-template-rows:minmax(0,1fr) auto auto;gap:.45cqw;height:100%}.gm-bar-groups{display:flex;justify-content:space-around;align-items:stretch;border-bottom:1px solid #aab6bf;background:repeating-linear-gradient(to top,#fff 0,#fff calc(20% - 1px),#e2e8ee calc(20% - 1px),#e2e8ee 20%)}.gm-bar-group{display:flex;align-items:end;justify-content:center;gap:3%;flex:1}.gm-bar{position:relative;width:25%;min-height:1px}.gm-bar-value{position:absolute;bottom:100%;width:100%;text-align:center}.gm-bar-labels,.gm-bar-legend{display:flex;justify-content:space-around;text-align:center;gap:4px}.gm-bar-legend{justify-content:center;gap:1cqw}.gm-bar-key{display:inline-block;width:.85cqw;height:.85cqw;margin-right:.3cqw}
.gm-diagram-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gm-diagram-picker{width:min(900px,calc(100vw - 36px));max-height:calc(100vh - 48px);overflow:auto;color:inherit;background:var(--dsw-alias-bg-base,#fff);border:1px solid #bbcfc4;border-radius:10px;box-sizing:border-box;padding:16px;z-index:30}.gm-diagram-picker::backdrop{background:#152b23a0}.gm-diagram-picker-header{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}.gm-diagram-picker-header h2{margin:0 auto 0 0}.gm-diagram-picker-header label{display:grid;gap:3px}.gm-source-canvas{display:block;width:100%;height:auto;background:white;border:1px solid #c4d5cb;box-sizing:border-box;touch-action:none;cursor:crosshair}.gm-diagram-picker .gm-actions{margin-top:10px}

.gm-instruction{font-size:15px;margin-bottom:18px;background:white;border-radius:10px;border:1px solid var(--gm-line);padding:12px 18px}
.gm-instruction summary,.gm-brief summary{font-weight:650;cursor:pointer;color:#006a63}
.gm-instruction summary small{color:#56677b;margin-left:10px;font-weight:400}
.gm-instruction p{font-size:14px;color:var(--gm-muted);margin:10px 0 0;overflow-wrap:anywhere;white-space:pre-wrap}
.gm-brief{font:15px/1.6 Arial,"Microsoft YaHei","Noto Sans CJK SC",sans-serif;color:#172639;background:#fff}
.gm-brief .gm-chat-heading{height:69px;border-bottom:1px solid #dbe3ea;padding:0 22px;flex:none}
.gm-brief .gm-chat-heading strong{font-size:18px}
.gm-brief-scroll{display:flex;flex-direction:column;gap:16px;padding:22px;min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere}
.gm-brief-scroll p{font-size:14px;color:#526377;margin:0}
.gm-brief-scroll [role=alert]{color:#a23518}
.gm-brief-scroll label{font-weight:650}
.gm-brief-scroll details{font-size:14px}
.gm-brief-scroll details p{margin-top:10px}
.gm-brief-scroll textarea,.gm-instruction textarea{font-family:inherit;font-size:15px;font-weight:400;line-height:1.6;color:#172639;
 display:block;resize:vertical;width:100%;box-sizing:border-box;border:1px solid #c9d6df;border-radius:8px;background:white;padding:10px 12px;margin-top:8px}
.gm-brief-scroll textarea[readonly]{background:#f6f8fa;border-color:#e5ebef}
.gm-brief-scroll .gm-button{font:600 14px/1.5 Arial,"Microsoft YaHei",sans-serif;cursor:pointer;border-radius:8px;padding:8px 14px;
 border:1px solid #dbe3ea;background:white;color:#172639;align-self:flex-start}
.gm-brief-scroll .gm-button:disabled{opacity:.55;cursor:default}
.gm-brief-scroll .gm-primary{background:#006a63;border-color:#006a63;color:white}
.gm-brief-scroll :is(textarea,button):focus-visible{outline:2px solid #188978;outline-offset:2px}
.gm-clarify{border-radius:10px;background:#e9f5f2;padding:16px}
.gm-clarify small{font-size:13px;color:#006a63;font-weight:650}
.gm-clarify h2{font-size:18px;line-height:1.45;margin:5px 0 9px}
.gm-clarify textarea,.gm-clarify .gm-actions{margin-top:14px}
/* The workbench and the offline gallery share a light background and teal controls. */
.gm-materials {
  box-sizing:border-box;color:var(--gm-ink);line-height:1.5;--gm-sheet:#fff;
  --gm-ink:#172639;--gm-muted:#55667a;--gm-line:#dbe3ea;--gm-green:#006a63;--gm-mint:#e3f3ef;
  background:#f4f6f8;font-family:Inter,"Segoe UI",Arial,"Microsoft YaHei","Noto Sans CJK SC",sans-serif;
  color-scheme:light;font-size:15px;padding:0 clamp(18px,3.35cqw,56px) 30px;
}
.gm-materials .gm-head {
  background:white;margin:0 clamp(-56px,-3.35cqw,-18px) 26px;padding:17px clamp(18px,3.35cqw,56px);
  min-height:72px;box-sizing:border-box;gap:12px 22px;border-bottom:1px solid var(--gm-line);
}
.gm-materials .gm-card{background:var(--gm-sheet);border-color:var(--gm-line);border-radius:12px;padding:20px}
.gm-materials :is(button,textarea,input,select,summary):focus-visible{outline:2px solid #228564;outline-offset:2px}
.gm-materials .gm-button{min-height:36px;padding:6px 12px;border-radius:8px;border-color:var(--gm-line);background:var(--gm-sheet)}
.gm-materials .gm-button:hover:not(:disabled){border-color:#70a28b;background:#f4faf6}
.gm-materials .gm-primary{background:var(--gm-green);border-color:var(--gm-green);color:#fff;font-weight:650}
.gm-materials .gm-primary:hover:not(:disabled){background:#005750;color:#fff}
.gm-materials .gm-notice:not(:empty){margin-bottom:14px;padding:8px 12px;border-left:3px solid #70a28b;background:var(--gm-mint)}
.gm-materials .gm-workspace{grid-template-columns:minmax(230px,.95fr) minmax(0,1.3fr);gap:16px;align-items:start}
.gm-materials :is(.gm-workspace,.gm-question,.gm-evidence) h2{font-size:18px;font-weight:680;overflow-wrap:anywhere}
.gm-materials .gm-material-count{color:var(--gm-muted);font-size:13px;margin-top:-8px}
.gm-materials .gm-material-file{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px 10px;align-items:center;padding:10px}
.gm-materials .gm-material-file[aria-current=true],.gm-materials .gm-workspace .gm-row[aria-current=true]{background:var(--gm-mint);border-color:#72ab91}
.gm-materials .gm-file-type,.gm-materials .gm-file-status{border-radius:5px;background:#f0f4f1;color:#40594b;font-size:11px;font-weight:650;text-align:center;padding:3px 5px;white-space:nowrap}
.gm-materials .gm-file-status[data-read=true]{background:#e5f4ea;color:#175f43}
.gm-materials .gm-file-name{font-weight:570;overflow-wrap:anywhere}
.gm-materials[data-stage=review] .gm-question{background:var(--gm-mint);border:1px solid #cce5d7;margin-bottom:18px}
.gm-materials .gm-question h2{color:var(--gm-green);margin-bottom:7px}
.gm-materials .gm-question-text{font-size:clamp(17px,2cqw,23px);font-weight:680;line-height:1.35}
.gm-materials .gm-question-note{color:var(--gm-muted)}
.gm-materials .gm-question .gm-actions,.gm-materials .gm-question .gm-primary{margin-top:10px}
.gm-materials .gm-review{align-items:start;grid-template-columns:minmax(0,1fr) minmax(215px,.36fr)}
.gm-materials .gm-graph{padding:20px;border-radius:12px;background:var(--gm-sheet);border-color:var(--gm-line)}
.gm-materials .gm-graph-head{display:flex;justify-content:space-between;align-items:center;gap:8px 16px;flex-wrap:wrap}
.gm-materials .gm-graph-head h2{font-size:18px;margin:0}
.gm-materials .gm-root{color:#135950;background:var(--gm-mint);padding:5px 9px;font-size:13px}
.gm-materials .gm-branches{margin-left:7px;padding-left:14px;border-color:#aacbbb;gap:10px}
.gm-materials .gm-node{padding:12px;border-color:var(--gm-line);background:var(--gm-sheet);border-radius:10px}
.gm-materials .gm-node:before{left:-15px;width:14px;border-color:#aacbbb}
.gm-materials .gm-node[aria-current=true]{background:#f7fbf8;border-color:#74a991}
.gm-materials .gm-node-head{font-weight:650}
.gm-materials .gm-node-title{display:block;width:100%;line-height:1.55;overflow-wrap:anywhere}
.gm-materials .gm-pill{background:#eef1ef;color:#4e6056;white-space:nowrap}
.gm-materials .gm-pill[data-status=accepted]{background:#e5f3ea;color:#1b6146}
.gm-materials .gm-pill[data-status=excluded]{background:#f5ecea;color:#784b42}
.gm-materials .gm-review textarea,.gm-materials .gm-question textarea{background:#fff;border:1px solid #b9d1c3;border-radius:8px;line-height:1.5;margin:0;box-sizing:border-box}
.gm-materials .gm-evidence .gm-row{line-height:1.4}
.gm-deck{grid-template-columns:minmax(172px,220px) minmax(0,1fr)}
.gm-edit-area{grid-template-columns:minmax(142px,180px) minmax(0,1fr) minmax(174px,210px)}
.gm-materials .gm-page-nav,.gm-materials .gm-editor-tools{padding:16px}
.gm-page-heading{display:flex;align-items:baseline;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;margin-bottom:12px}
.gm-page-heading h2,.gm-deck-page .gm-preview-title,.gm-editor-tools h2{font-size:17px;margin:0;line-height:1.3;font-weight:680}
.gm-page-heading>span{font-size:12px;color:var(--gm-muted)}
.gm-materials .gm-page-row{
  display:grid;grid-template-columns:25px minmax(0,1fr);align-items:start;gap:8px;
  padding:8px 9px;text-align:left;white-space:normal;line-height:1.35;
}
.gm-materials .gm-page-row[aria-current=true]{background:var(--gm-mint);border-color:#75aa90}
.gm-page-number{display:grid;place-items:center;min-height:24px;border-radius:5px;color:var(--gm-muted);background:#f1f5f2;font-size:12px;font-variant-numeric:tabular-nums}
.gm-page-row[aria-current=true] .gm-page-number{color:#fff;background:var(--gm-green)}
.gm-page-label{display:block;min-width:0}
.gm-page-topic{display:block;font-weight:650;overflow-wrap:anywhere}
.gm-page-label .gm-caption{margin-top:4px;color:var(--gm-muted);opacity:1}
.gm-page-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:4px;color:var(--gm-muted);font-size:12px}
.gm-page-label .gm-edited{color:var(--gm-green);font-weight:650}
.gm-deck-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.gm-deck-page .gm-actions{gap:10px 13px}
.gm-deck-page .gm-layout-control{font-size:13px;font-weight:600}
.gm-layout-control select,.gm-editor-tools label :is(select,input){background:var(--gm-sheet);border-color:#c8d8cf;min-height:36px;border-radius:8px;box-sizing:border-box}
.gm-deck-page .gm-recommendation{margin:0;padding:8px 11px;border-radius:8px;background:var(--gm-mint);color:#135950;font-size:13px;line-height:1.5}
.gm-recommendation strong{font-weight:650}
.gm-materials .gm-draft-status{margin-bottom:16px;padding:12px 16px;background:var(--gm-mint)}
.gm-draft-status strong{display:block;color:var(--gm-ink)}
.gm-draft-status p{margin:3px 0 0;color:var(--gm-muted);font-size:13px}
.gm-draft-status .gm-actions{margin-top:9px}
.gm-layout-stage{padding:clamp(11px,2cqw,24px);background:#eef2f6;border-color:var(--gm-line);border-radius:10px}
.gm-paper{box-sizing:border-box;border:1px solid var(--gm-line);box-shadow:0 6px 16px #16352318}
.gm-materials .gm-canvas-card{padding:14px}
.gm-canvas-card .gm-page-heading{margin-bottom:10px}
.gm-canvas-card .gm-edit-stage{padding:clamp(8px,1.2cqw,16px)}
.gm-canvas-card .gm-edit-caption{margin:10px 1px 0;color:var(--gm-muted);opacity:1}
.gm-editor-tools{gap:10px}
.gm-editor-tools label{min-width:0;font-size:13px;font-weight:600}
.gm-editor-tools .gm-field-name{
  justify-self:start;background:var(--gm-mint);color:var(--gm-green);
  border-radius:6px;padding:3px 8px;font-size:12px;font-weight:650;
}
.gm-editor-tools .gm-import-form summary{cursor:pointer;color:var(--gm-green);font-size:13px;font-weight:650}
.gm-materials .gm-diagram-picker{background:var(--gm-sheet);border-color:var(--gm-line);border-radius:14px}
@container gm-view (max-width:1220px){
  .gm-edit-area{grid-template-columns:minmax(142px,180px) minmax(0,1fr)}
  .gm-editor-tools{grid-column:2}
}
@container gm-view (max-width:850px){
  .gm-materials :is(.gm-workspace,.gm-review,.gm-deck,.gm-edit-area){grid-template-columns:minmax(0,1fr)}
  .gm-materials .gm-page-nav .gm-rows{display:flex;overflow-x:auto;padding:2px 2px 5px}
  .gm-materials .gm-page-row{flex:0 0 min(160px,78%);width:auto}
  .gm-editor-tools{grid-column:auto}
}
.gm-materials .gm-brand,.gm-materials .gm-brand h1,.gm-materials .gm-flow,
.gm-materials .gm-launch,.gm-materials .gm-collection-title,.gm-materials .gm-link,.gm-materials .gm-example,
.gm-materials .gm-gallery-top {display:flex;align-items:center}
.gm-brand{gap:18px;flex-wrap:wrap}
.gm-materials .gm-brand h1{font-size:22px;font-weight:720;line-height:1.3;margin:0;gap:11px;letter-spacing:0}
.gm-brand small{border-left:1px solid var(--gm-line);padding-left:18px;color:var(--gm-muted);font-size:15px}
.gm-icon{display:inline-block;width:18px;height:18px;flex:none;vertical-align:-.18em}
.gm-mark{width:36px;height:36px;flex-shrink:0}
.gm-brand h1 span{font-size:15px;font-weight:560;color:var(--gm-muted);margin-left:3px}
.gm-materials .gm-brand h1{font-size:24px;letter-spacing:-.045em}
.gm-materials .gm-brand h1 span{letter-spacing:0}
@container gm-view (max-width:660px){.gm-brand h1 span{display:none}.gm-brand{gap:9px}}
.gm-flow{list-style:none;margin:0;padding:0;gap:16px;color:var(--gm-muted);font-size:14px}
.gm-flow li{display:flex;align-items:center;gap:8px}
.gm-flow li+li:before{content:"";background:var(--gm-line);height:1px;width:clamp(12px,2cqw,38px);margin-right:8px}
.gm-flow b{border:1px solid var(--gm-line);font:600 12px/22px Arial;width:22px;text-align:center;border-radius:50%}
.gm-flow [aria-current]{color:var(--gm-green);font-weight:650}
.gm-flow [aria-current] b{background:var(--gm-green);color:white;border-color:var(--gm-green)}
.gm-materials .gm-start{max-width:1470px;margin:auto;container-type:inline-size}
.gm-materials .gm-launch{box-sizing:border-box;gap:3.5%;justify-content:space-between;
  padding:clamp(24px,3.3cqw,46px);border:0;border-radius:18px;color:#fff;
  background:radial-gradient(ellipse at 70% 140%,#14675f 0%,transparent 62%),linear-gradient(107deg,#102935,#103e41)}
.gm-materials .gm-launch .gm-button{background:#ffffff0c;border-color:#a5c7c96b;color:white}
.gm-materials .gm-launch .gm-button:hover:not(:disabled){background:#ffffff26;color:white;border-color:#bbede7}
.gm-materials .gm-launch .gm-primary{background:#a3efdb;border-color:#a3efdb;color:#08352f}
.gm-materials .gm-launch .gm-primary:hover:not(:disabled){background:#c9fff0;color:#07332f}
.gm-materials .gm-launch button:focus-visible{outline:3px solid #ffb174;outline-offset:3px}
.gm-launch .gm-starters :is(.gm-example,.gm-example:hover){color:#fff}
.gm-launch .gm-example+.gm-example{border-color:#ffffff2a}
.gm-launch .gm-starters :is(h3,.gm-example small,.gm-example .gm-icon:last-child){color:#c2dcd9}
.gm-launch .gm-example .gm-icon:first-child{color:#a3efdb}
.gm-launch .gm-example:last-child .gm-icon:first-child{color:#ffb174}
.gm-materials .gm-launch .gm-starters{border-color:#ffffff38}
.gm-materials .gm-grid .gm-thumb{box-shadow:0 2px 6px #10293506}
.gm-materials .gm-grid .gm-thumb:is(:hover,:focus-within){border-color:#409c8c;box-shadow:0 6px 18px #1029350d}
.gm-materials .gm-launch h2{margin:0 0 10px;font-size:clamp(24px,2.6cqw,34px);letter-spacing:-.02em;line-height:1.25}
.gm-materials .gm-launch p{color:#cae0df;font-size:15px;margin:0 0 24px;line-height:1.65}
.gm-materials .gm-launch .gm-actions{gap:12px}
.gm-materials .gm-launch .gm-actions button{min-height:43px;font-weight:620;padding:8px 16px}
.gm-launch .gm-actions svg,.gm-head .gm-actions svg{margin-right:8px}
.gm-materials .gm-starters{width:35%;min-width:285px;box-sizing:border-box;border-left:1px solid var(--gm-line);padding-left:3.5%}
.gm-materials .gm-starters h3{font-weight:600;font-size:14px;margin:0 0 6px;color:var(--gm-muted)}
.gm-materials .gm-example,.gm-materials .gm-link,.gm-materials .gm-filter button {
  cursor:pointer;color:var(--gm-green);font:inherit;border:0;background:transparent;gap:8px;
}
.gm-materials .gm-example{gap:11px;padding:11px 2px;text-align:left;width:100%;color:var(--gm-ink);font-size:15px;font-weight:640}
.gm-example+.gm-example{border-top:1px solid #edf0f3}
.gm-example .gm-icon:first-child{color:var(--gm-green);width:21px;height:21px}
.gm-example:last-child .gm-icon:first-child{color:#b45224}
.gm-example small{font-size:13px;color:var(--gm-muted);margin-left:auto;font-weight:400}
.gm-example .gm-icon:last-child{color:var(--gm-muted);width:16px}
.gm-materials .gm-example:hover,.gm-materials .gm-link:hover{color:var(--gm-green);text-decoration:underline}
.gm-materials .gm-collection-title{justify-content:space-between;gap:12px;flex-wrap:wrap;margin:32px 0 14px}
.gm-materials .gm-collection-title h2{font-size:23px;display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 16px;line-height:1.4;margin:0}
.gm-collection-title small{font-size:14px;color:var(--gm-muted);font-weight:400}
.gm-materials .gm-link{padding:5px 0;font-size:15px;font-weight:650}
.gm-materials .gm-filter{display:flex;gap:26px;border-bottom:1px solid var(--gm-line);margin-bottom:20px;overflow:auto;scrollbar-width:thin}
.gm-materials .gm-filter button{white-space:nowrap;font-size:15px;padding:8px 1px 12px;color:var(--gm-muted);border-bottom:3px solid transparent}
.gm-materials .gm-filter button:focus-visible{outline-offset:-2px}
.gm-materials .gm-filter button[aria-pressed=true]{border-color:currentColor;font-weight:650;color:var(--gm-green)}
.gm-materials .gm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.65cqw,25px)}
.gm-materials .gm-thumb{border:1px solid var(--gm-line);border-radius:11px;background:#fff;overflow:hidden;position:relative}
.gm-thumb iframe{display:block;border:0;width:100%;aspect-ratio:16/9;pointer-events:none}
.gm-materials .gm-thumb button{display:flex;align-items:center;gap:12px;width:100%;border:none;border-top:1px solid #e8edf1;background:none;
  padding:13px 16px;color:inherit;line-height:1.4;cursor:pointer;font-family:inherit;font-size:14px;font-weight:600}
.gm-thumb button:before{content:"";position:absolute;inset:0}
.gm-thumb button span{color:var(--gm-muted);font:500 13px Arial;letter-spacing:.035em}
.gm-thumb button svg{margin-left:auto;color:var(--gm-green)}
.gm-materials .gm-thumb:is(:hover,:focus-within){border-color:var(--gm-green);box-shadow:0 4px 15px #1029360b}
.gm-materials .gm-thumb button:focus-visible{outline-offset:-3px}
.gm-materials .gm-local-note{margin:18px 0 0;display:flex;align-items:flex-start;gap:7px;color:var(--gm-muted);font-size:13px}
.gm-local-note .gm-icon{width:16px;margin-top:1px}
.gm-materials .gm-gallery{box-sizing:border-box;padding:0;color:var(--gm-ink);background:white;width:97vw;height:96dvh;
  border:1px solid var(--gm-line);border-radius:12px;max-width:1760px;max-height:96dvh}
.gm-materials .gm-gallery[open]{display:grid;grid-template-rows:auto minmax(0,1fr)}
.gm-gallery::backdrop{background:#122439aa}
.gm-gallery-top{padding:9px 18px;gap:8px 14px;justify-content:space-between;font-size:13px;flex-wrap:wrap;border-bottom:1px solid var(--gm-line)}
.gm-gallery-top span{color:var(--gm-muted)}
.gm-gallery iframe{display:block;width:100%;height:100%;border:0}
.gm-materials .gm-actions{align-items:center}
.gm-materials .gm-row[aria-current=true]{background:var(--gm-mint)}
.gm-materials .gm-material-file .gm-file-type{color:#35516c;background:#edf3f7}
@container(max-width:850px){
  .gm-materials .gm-launch{display:block}
  .gm-materials .gm-starters{border:0;border-top:1px solid var(--gm-line);margin-top:20px;padding:16px 0 0;width:100%;min-width:0}
  .gm-materials .gm-thumb button{padding:10px;gap:6px;font-size:13px}
}
@container(max-width:580px){
  .gm-materials .gm-grid{grid-template-columns:minmax(0,1fr)}
  .gm-materials .gm-thumb button{font-size:14px;padding:12px 16px}
  .gm-materials .gm-collection-title{margin-top:24px}
  .gm-materials .gm-filter{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 8px}
  .gm-materials .gm-filter button{padding-block:6px;font-size:14px}
  .gm-materials .gm-filter button[aria-pressed=true]{border-color:transparent;border-radius:6px;background:var(--gm-mint)}
  .gm-materials .gm-launch .gm-actions button{padding:8px 10px;flex:auto}
  .gm-materials .gm-launch{padding:18px}
}
@container gm-view (max-width:910px){.gm-materials .gm-flow{display:none}}
@container gm-view (max-width:620px){
  .gm-materials .gm-head{margin-bottom:16px;padding-block:12px}
  .gm-materials .gm-brand h1{font-size:19px}
  .gm-materials .gm-gallery{width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0}
  .gm-materials .gm-gallery-top{padding:6px 12px}
  .gm-gallery-top span{display:none}
}
.gm-materials[data-stage=materials] .gm-head{margin-bottom:18px}
.gm-materials .gm-button[aria-pressed=true]{background:var(--gm-mint);border-color:#82b9b1;color:var(--gm-green);font-weight:650}
.gm-materials .gm-drop .gm-button{min-height:41px}
.gm-materials .gm-drop{min-width:0}
.gm-studio{display:grid;grid-template-columns:minmax(274px,30%) minmax(0,1fr);gap:18px;align-items:start}
.gm-studio *,.gm-pop *{box-sizing:border-box}
.gm-materials .gm-panel{min-width:0;border:1px solid #dbe3ea;border-radius:13px;background:white;overflow:hidden}
.gm-materials .gm-panel h2,.gm-pop h2{font-size:18px;line-height:1.4;margin:0;font-weight:690}
.gm-materials .gm-toolbar,.gm-pop .gm-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:9px;padding:14px 18px;border-bottom:1px solid var(--gm-line)}
.gm-toolbar .gm-grow,.gm-grow{flex:1;min-width:0}
.gm-materials .gm-muted{font-size:13px;color:#58697b;font-weight:400}
.gm-materials .gm-ok{font-size:14px;color:#006a63;font-weight:650}
.gm-materials .gm-alert{padding:11px 15px;border-radius:8px;background:#fff3de;color:#764110;margin:0 0 12px}
.gm-materials .gm-toolbar .gm-button,.gm-materials .gm-small{font-size:13px;padding:5px 10px;min-height:32px}
.gm-tray{max-height:62vh;overflow:auto;scrollbar-width:thin}
.gm-materials .gm-tray .gm-row{min-width:0;border:0;background:none;min-height:48px;border-radius:0;margin:0;flex:1;font-size:14px;text-align:left;padding:10px 12px;cursor:pointer}
.gm-materials .gm-line{display:flex;border-bottom:1px solid #edf1f4;align-items:center;padding:0 7px 0 2px;min-height:51px}
.gm-materials .gm-line:has([aria-current=true]),.gm-materials .gm-line:has([data-used=true]){background:#eff8f6}
.gm-materials .gm-line .gm-button[aria-current=true]{background:transparent;box-shadow:inset 3px 0 var(--gm-green)}
.gm-materials .gm-line .gm-button:disabled{opacity:.68}
.gm-materials .gm-line .gm-file-type{min-width:40px;background:#f1f5f8;color:#386185}
.gm-materials .gm-line .gm-file-type[data-k=pptx],.gm-materials .gm-line .gm-file-type[data-k=pdf]{color:#a54928;background:#fdf2ed}
.gm-materials .gm-line .gm-file-type[data-k=xlsx],.gm-materials .gm-line .gm-file-type[data-k=csv]{color:#176451;background:#eaf6ef}
.gm-materials .gm-line .gm-file-name{font-weight:500}
.gm-materials .gm-line .gm-add{font-size:20px;line-height:1;min-height:28px;padding:2px 7px;color:var(--gm-green);border:1px solid #d6e6e3;background:white}
.gm-materials .gm-tray-note{padding:14px 16px;margin:0;line-height:1.6;font-size:13px;color:#526778}
.gm-materials .gm-tip{padding:12px 16px;background:#eef8f5;color:#165b55;font-size:14px;margin:0}
.gm-materials .gm-pad{padding:16px 20px}
.gm-materials .gm-pad>:last-child{margin-bottom:0}
.gm-materials .gm-pages{display:flex;gap:8px;padding:12px 16px;background:#fbfcfd;overflow:auto;border-bottom:1px solid var(--gm-line)}
.gm-pages .gm-button{white-space:nowrap;max-width:190px;overflow:hidden;text-overflow:ellipsis;flex-shrink:0}
.gm-stageboard{background:#e9eff4;display:grid;place-items:center;padding:20px 24px;position:relative}
.gm-materials .gm-sheet-preview{position:relative;display:block;width:100%;max-width:920px;aspect-ratio:16 / 9;background:#fff;box-shadow:0 3px 13px #20334912;container-type:inline-size;overflow:hidden;color:#172638;text-align:left}
.gm-materials .gm-stageboard>.gm-sheet-preview{width:min(100%,105vh)}
.gm-materials .gm-slide-head{position:absolute;top:3.5%;left:4.3%;width:91.4%;height:11.5%;display:flex;align-items:center;font-size:3cqw;border-bottom:.2cqw solid #942f26;font-weight:700;white-space:pre}
.gm-materials .gm-slide-note{position:absolute;left:5.5%;right:5.5%;top:82.6%;height:15%;font-size:2cqw;line-height:1.35;display:grid;place-content:center;text-align:center;font-weight:670;white-space:pre-wrap;overflow-wrap:anywhere}
.gm-materials .gm-slot{position:absolute;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:pre-wrap;word-break:break-word;font-size:2.7cqw}
.gm-materials .gm-slot img,.gm-materials .gm-slot svg{width:100%;height:100%;object-fit:contain}
.gm-materials .gm-slot[data-active=true]{outline:2px solid #00736c;background:#00736c0c}
.gm-materials .gm-slot[role=button]{cursor:pointer}
.gm-materials .gm-slot[role=button]:hover{outline:2px dashed #00736c}
.gm-materials .gm-slot table{height:100%;font-size:1.55cqw;line-height:1.2;table-layout:fixed}
.gm-studio table,.gm-pop table{border-collapse:collapse;width:100%;text-align:left;font-variant-numeric:tabular-nums}
.gm-studio td,.gm-pop td,.gm-pop th{border-bottom:1px solid #dfe6eb;padding:6px 9px;overflow-wrap:anywhere}
.gm-studio tr:first-child td,.gm-pop th{background:#e8f2f1;font-weight:650}
.gm-studio .gm-slot td{padding:.35cqw;text-align:center}
.gm-materials .gm-stage-empty{min-height:300px;padding:34px;background:#f9fbfc;text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px}
.gm-materials .gm-stage-empty strong{font-size:21px}
.gm-materials .gm-stage-empty p{color:var(--gm-muted);max-width:480px}
.gm-materials .gm-form-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:11px 18px;border-top:1px solid #e6ebee}
.gm-materials .gm-form-row>label,.gm-materials .gm-form-row>b{font-weight:620;font-size:14px}
.gm-studio input:not([type=checkbox]),.gm-studio textarea,.gm-studio select,.gm-pop select,.gm-pop input:not([type=checkbox]){min-width:0;font:inherit;font-size:14px;border:1px solid #cbd7df;background:white;padding:7px 9px;border-radius:6px;color:var(--gm-ink)}
.gm-studio textarea{resize:vertical;min-height:45px}
.gm-studio input[type=number],.gm-pop input[type=number]{width:72px}
.gm-studio .gm-object-list{display:flex;overflow:auto;gap:7px;padding:10px 16px;flex-wrap:wrap}
.gm-object-list .gm-button{font-size:13px;min-height:30px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.gm-studio .gm-anchor-list{display:grid;gap:9px;padding:16px}
.gm-studio .gm-anchor-item{border:1px solid #dde4e9;border-radius:9px;overflow:hidden}
.gm-materials .gm-text-block{margin:0;padding:13px 17px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:230px;overflow:auto}
.gm-materials .gm-lightbox{display:flex;justify-content:center;position:relative;background:#eef2f6;padding:14px}
.gm-materials .gm-lightbox img{display:block;max-width:100%;height:auto;max-height:47vh}
.gm-materials .gm-old-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(204px,100%),1fr));gap:12px;background:#f5f8fa;padding:18px}
.gm-materials .gm-old-list button{display:block;text-align:left;border:1px solid #dce3e8;padding:6px;cursor:pointer;min-width:0;background:white;border-radius:8px;color:var(--gm-ink);font:inherit}
.gm-materials .gm-old-list button[aria-pressed=true]{outline:2px solid var(--gm-green)}
.gm-materials .gm-old-list b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:7px 6px;font-size:13px}
.gm-materials .gm-pop{margin:auto;border:none;padding:0;max-width:94vw;width:760px;max-height:90vh;border-radius:15px;overflow:auto;background:white;color:var(--gm-ink);box-shadow:0 20px 60px #152c442e;font:inherit}
.gm-pop::backdrop{background:#162b4191}
.gm-pop .gm-toolbar{position:sticky;top:0;background:white;z-index:1}
.gm-pop .gm-foot{bottom:0;top:auto;border-top:1px solid var(--gm-line)}
.gm-popup-row{display:flex;align-items:center;gap:10px;padding:10px 4px;border-top:1px solid #e2e9ec;cursor:pointer}
.gm-popup-row input,.gm-scope-body input[type=checkbox]{accent-color:#006a63;width:17px;height:17px}
.gm-popup-row input{flex-shrink:0}
.gm-popup-row b{font-size:14px}
.gm-scope-body{padding:4px 14px 12px 24px;max-height:245px;overflow:auto;background:#f6f9fa}
.gm-scope-body label{display:flex;align-items:flex-start;gap:9px;padding:6px;font-size:14px}
.gm-scope-body pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;max-height:110px;overflow:auto;margin:3px 0}
.gm-form-row .gm-actions{align-items:center}
.gm-materials .gm-pending{color:#9a420e;font-size:13px;font-weight:600}
.gm-materials .gm-paper-figure .gm-figgrid{width:100%;height:100%;position:relative}
.gm-materials .gm-sheet-preview .gm-slot .gm-pill{font-size:1.5cqw;color:var(--gm-muted)}
.gm-materials .gm-drop-on{outline:2px dashed var(--gm-green);outline-offset:-8px}
@container gm-view (max-width:850px){
 .gm-materials .gm-studio{grid-template-columns:1fr;gap:12px}
 .gm-materials .gm-tray{max-height:238px}
 .gm-stageboard{padding:11px}
 .gm-materials .gm-stageboard>.gm-sheet-preview{width:100%}
 .gm-materials .gm-studio .gm-toolbar,.gm-materials .gm-form-row{padding:10px 12px}
 .gm-materials .gm-form-row .gm-grow{flex:1 0 66%}
 .gm-materials .gm-old-list{grid-template-columns:repeat(2,minmax(0,1fr))}
 .gm-materials .gm-panel h2{font-size:16px}
}
`;

    async function post(payload, signal, asImage = false) {
      const send = window.__DSH_TRANSPORT__?.fetch ?? globalThis.fetch;
      const response = await send(api, {
        method: 'POST', signal, credentials: 'same-origin',
        headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || '工作台材料服务不可用。');
      }
      return asImage ? response.blob() : response.json();
    }

    const branchLabels = { progress: '本周进展', result: '关键结果', blocker: '待核问题', next: '下一步' };
    const statusLabels = { pending: '待确认', accepted: '已确认', excluded: '不纳入' };
    const roles = { chapter: '标题', topic: '副标题', body: '正文' };
    const typefaces = { 'Microsoft YaHei': '微软雅黑', SimSun: '宋体', SimHei: '黑体', DengXian: '等线', Arial: 'Arial', 'Times New Roman': 'Times New Roman' };
    const referenceFormats = { original: '沿用初稿', numeric: '顺序编码 [1]', parenthetical: '括号式（文档名，位置）' };
    function control(text, onClick, disabled = false, extra = {}) {
      return h('button', { type: 'button', className: 'gm-button', onClick, disabled, ...extra }, text);
    }

    const glyphs = {
      chart: 'M3 3v18h18 M6 16l5-8 5 5 5-8',
      folder: 'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v2H6L3 19z M3 19h16l3-8',
      slide: 'M3 4h18v13H3z M12 17v4m-4 0h8 M7 13V9m4 4V7m4 6v-3',
      file: 'M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8m-8 4h6',
      arrow: 'M4 12h16m-6-6 6 6-6 6',
      next: 'm9 5 7 7-7 7',
      grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
      shield: 'M12 2 3 6v6q1 7 9 10 8-3 9-10V6z M8 12l3 3 5-6',
    };
    function glyph(name, cls = '') {
      return h('svg', { className: 'gm-icon ' + cls, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: glyphs[name] }));
    }
    // Keep the mark inline so the standalone and DSH bundles need no external assets.
    function brandMark(sidebar = false) {
      const size = sidebar ? 18 : 36;
      return h('svg', { width: size, height: size, className: sidebar ? undefined : 'gm-mark', viewBox: '0 0 48 48', 'aria-hidden': true },
        h('rect', { width: 48, height: 48, rx: 12, fill: '#08665E' }),
        h('path', { d: 'M11 37V15a4 4 0 0 1 4-4h13v6H17v6h14v6H17v8H11Z', fill: '#fff' }),
        h('circle', { cx: 35, cy: 14, r: 4, fill: '#FFB174' }));
    }
    const collections = {
      精选: [['A01', '拉伸与断裂'], ['X01', '三维响应面'], ['Y03', '甘特图']],
      材料表征: [['C02', '热分析'], ['E01', '流变与加工'], ['L03', '表面电位']],
      多图布局: [['W01', '单图'], ['W03', '三图'], ['W06', '四图']],
      三维图表: [['X02', '三维散点'], ['X03', '变温衍射谱'], ['X05', '表面形貌']],
      研究计划: [['Y01', '研究历程'], ['Y02', '复验路线'], ['Y04', '下周计划']],
      表格与周报: [['Z02', '双表对照'], ['Z03', '三表对照'], ['Z08', '周报']],
    };
    function SampleShelf({ html, unavailable, browse }) {
      const [collection, setCollection] = React.useState('精选');
      if (!html) return h('p', { className: 'gm-local-note' }, unavailable || '正在加载本地样页…');
      return h('section', { 'aria-label': '组会样页库' },
        h('div', { className: 'gm-collection-title' },
          h('h2', null, '组会样页库', h('small', null, '127 张模拟样页 · 200 张表征单图')),
          control(h(React.Fragment, null, '浏览全部样页', glyph('arrow')), () => browse(), false, { className: 'gm-link' })),
        h('div', { className: 'gm-filter', role: 'group', 'aria-label': '样页分类' },
          Object.keys(collections).map(name => control(name, () => setCollection(name), false,
            { key: name, className: '', 'aria-pressed': name === collection }))),
        h('div', { className: 'gm-grid' }, collections[collection].map(([key, title]) =>
          h('article', { key, className: 'gm-thumb' },
            h('iframe', { srcDoc: html, name: 'gm-preview-' + key, title, tabIndex: -1,
              sandbox: 'allow-scripts', referrerPolicy: 'no-referrer', 'aria-hidden': true }),
            control(h(React.Fragment, null, h('span', null, key), title, glyph('arrow')),
              () => browse(key), false, { className: '', 'aria-label': '查看' + title + '样页' })))),
        h('p', { className: 'gm-local-note' }, glyph('shield'), '样页使用模拟数据，不读取你的材料。'));
    }

    function Start({ actions, openExample, busy, html, unavailable, browse }) {
      const entry = (name, label, icon) => control(h(React.Fragment, null, glyph(icon), label,
        h('small', null, '4 页'), glyph('next')), () => openExample(name), Boolean(busy), { className: 'gm-example' });
      return h('div', { className: 'gm-start' },
        h('section', { className: 'gm-card gm-launch' },
          h('div', {className:'gm-drop'}, h('h2', null, '从本周材料开始'),
            h('p', null, '拖入文件或粘贴截图，直接在本地排版。需要 AI 梳理时，再选择发送内容。'),
            actions),
          !unavailable && h('aside', { className: 'gm-starters' }, h('h3', null, '试用模拟初稿'),
            entry('tensile', '拉伸实验周报', 'chart'), entry('bridge', '积木桥承重对比', 'slide'))),
        h(SampleShelf, { html, unavailable, browse }));
    }

    function download(blob, filename) {
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement('a');
      link.href = url;
      link.download = filename;
      window.document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function encodeDraft(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = () => reject(new Error('无法读取选中的 PPT 初稿。'));
        reader.readAsDataURL(file);
      });
    }

    function position([x, y, width, height]) {
      return { left: `${x / 12.8}%`, top: `${y / 7.2}%`, width: `${width / 12.8}%`, height: `${height / 7.2}%` };
    }

    function VectorPreview({ size, objects, region, onRegion, overlay = false }) {
      const canvasRef = React.useRef(null);
      const drag = React.useRef(null);
      React.useEffect(() => {
        const context = canvasRef.current?.getContext('2d');
        if (!context) return;
        context.clearRect(0, 0, ...size);
        for (const object of objects) {
          const [x, y, w, h] = object.box;
          context.save();
          context.translate(x + w / 2, y + h / 2);
          context.rotate(object.rotate * Math.PI / 180);
          context.scale(object.flipH ? -1 : 1, object.flipV ? -1 : 1);
          context.translate(-w / 2, -h / 2);
          context.beginPath();
          if (object.geometry === 'line' || h < 2) {
            context.moveTo(0, 0); context.lineTo(w, h);
            if (object.arrow) { context.lineTo(w - 8, h - 4); context.moveTo(w, h); context.lineTo(w - 8, h + 4); }
          } else if (object.geometry === 'ellipse') {
            context.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 2 * Math.PI);
          } else if (object.geometry === 'rightArrow') {
            context.moveTo(0, h * .27); context.lineTo(w * .68, h * .27); context.lineTo(w * .68, 0);
            context.lineTo(w, h / 2); context.lineTo(w * .68, h); context.lineTo(w * .68, h * .73);
            context.lineTo(0, h * .73); context.closePath();
          } else context.rect(0, 0, w, h);
          if (object.fill) { context.fillStyle = `#${object.fill}`; context.fill(); }
          if (object.stroke) { context.strokeStyle = `#${object.stroke}`; context.lineWidth = object.lineWidth || 1; context.stroke(); }
          if (object.text) {
            const lines = object.text.split('\n');
            const font = object.size * 4 / 3;
            context.font = `${object.bold ? 'bold ' : ''}${font}px "Microsoft YaHei", sans-serif`;
            context.fillStyle = `#${object.color}`;
            context.textBaseline = 'top';
            context.textAlign = object.align === 'ctr' ? 'center' : (object.align === 'r' ? 'right' : 'left');
            const textX = object.align === 'ctr' ? w / 2 : (object.align === 'r' ? w - 2 : 2);
            const textY = object.centerY ? Math.max(0, (h - lines.length * font) / 2) : 2;
            lines.forEach((line, i) => context.fillText(line, textX, textY + i * font * 1.16, Math.max(1, w - 3)));
          }
          context.restore();
        }
        if (region) {
          const [l, t, r, b] = region;
          context.fillStyle = '#1763481c'; context.fillRect(l, t, r - l, b - t);
          context.strokeStyle = '#176348'; context.lineWidth = 2; context.strokeRect(l, t, r - l, b - t);
        }
      }, [size, objects, region]);

      function point(event) {
        const frame = event.currentTarget.getBoundingClientRect();
        return [Math.max(0, Math.min(size[0], (event.clientX - frame.left) * size[0] / frame.width)),
          Math.max(0, Math.min(size[1], (event.clientY - frame.top) * size[1] / frame.height))];
      }
      function updateRegion(event) {
        const [x, y] = point(event), [startX, startY] = drag.current;
        onRegion([Math.min(x, startX), Math.min(y, startY), Math.max(x, startX), Math.max(y, startY)]);
      }
      return h('canvas', { ref: canvasRef, width: Math.ceil(size[0]), height: Math.ceil(size[1]),
        className: overlay ? 'gm-diagram-layer' : 'gm-source-canvas',
        'aria-label': overlay ? '原生示意图预览' : '来源页框选画布',
        onPointerDown: onRegion && (event => { drag.current = point(event); event.currentTarget.setPointerCapture(event.pointerId); updateRegion(event); }),
        onPointerMove: onRegion && (event => { if (drag.current) updateRegion(event); }),
        onPointerUp: onRegion && (event => { if (drag.current) updateRegion(event); drag.current = null; }),
        onPointerCancel: onRegion && (() => { drag.current = null; }) });
    }

    function DiagramPicker({ target, busy, error, onRead, onImport, onClose }) {
      const dialog = React.useRef(null);
      const [file, setFile] = React.useState(null);
      const [page, setPage] = React.useState('1');
      const [model, setModel] = React.useState(null);
      const [region, setRegion] = React.useState(null);
      React.useEffect(() => { dialog.current.showModal(); }, []);
      function reset() { setModel(null); setRegion(null); }
      const validPage = Number.isSafeInteger(Number(page)) && Number(page) >= 1;
      const selected = region && region[2] - region[0] > 4 && region[3] - region[1] > 4;
      return h('dialog', { ref: dialog, className: 'gm-diagram-picker', 'aria-label': '导入原生示意图', onCancel: event => {
        event.preventDefault(); if (!busy) onClose();
      } }, h('div', { className: 'gm-diagram-picker-header' }, h('h2', null, `为第 ${target} 页导入原生示意图`),
        h('label', null, '原稿 PPTX', h('input', { type: 'file', accept: '.pptx', disabled: Boolean(busy), onChange: event => { setFile(event.target.files[0]); reset(); } })),
        h('label', null, '原稿页码', h('input', { type: 'number', min: 1, value: page, disabled: Boolean(busy), onChange: event => { setPage(event.target.value); reset(); } })),
        control('预览原稿页', async () => { reset(); const loaded = await onRead(file, Number(page)); if (loaded) setModel(loaded); }, Boolean(busy) || !file || !validPage)),
        model && h(React.Fragment, null, h('p', null, '拖动框选完整示意图，连线的两端都要选中。'),
          h(VectorPreview, { size: model.size, objects: model.objects, region, onRegion: setRegion })),
        busy && h('p', { role: 'status' }, busy),
        error && h('p', { className: 'gm-error', role: 'alert' }, error),
        h('div', { className: 'gm-actions' }, control('关闭', onClose, Boolean(busy)),
          control('导入选区', async () => { if (await onImport(model.encoded, Number(page), target, region)) onClose(); },
            Boolean(busy) || !model || !selected, { className: 'gm-button gm-primary' })));
    }

    function NativeEvidencePreview({ graphic }) {
      const props = { className: 'gm-edit-object', style: { ...position(graphic.box), fontSize: '1.32cqw' } };
      if (graphic.kind === 'table') return h('div', { ...props, 'aria-label': '原生表格预览' },
        h('table', { className: 'gm-native-table' }, h('thead', null, h('tr', null, graphic.rows[0]?.map((cell, i) => h('th', { key: i }, cell)))),
          h('tbody', null, graphic.rows.slice(1).map((row, i) => h('tr', { key: i }, row.map((cell, j) => h('td', { key: j }, cell)))))));
      const { series } = graphic;
      const categories = series[0]?.labels ?? [];
      if (!categories.length) return h('div', props, '原生图表可在导出的 PPT 中查看');
      const palette = ['#156082', '#c25311', '#268056', '#76569b'];
      const max = Math.max(1, ...series.flatMap(entry => entry.values)) * 1.18;
      return h('div', { ...props, 'aria-label': '原生柱状图预览' }, h('div', { className: 'gm-bar-preview' },
        h('div', { className: 'gm-bar-groups' }, categories.map((label, i) => h('div', { className: 'gm-bar-group', key: i },
          series.map((entry, j) => h('div', { className: 'gm-bar', key: j, style: {
            height: `${Math.max(0, entry.values[i] ?? 0) / max * 100}%`, background: palette[j % palette.length],
          } }, Number.isFinite(entry.values[i]) && h('span', { className: 'gm-bar-value' }, entry.values[i].toFixed(2))))))),
        h('div', { className: 'gm-bar-labels' }, categories.map((label, i) => h('span', { key: i }, label))),
        h('div', { className: 'gm-bar-legend' }, series.map((entry, i) => h('span', { key: i },
          h('i', { className: 'gm-bar-key', style: { background: palette[i % palette.length] } }), entry.title)))));
    }

    function EvidenceImportForm({ target, busy, onImport }) {
      const [file, setFile] = React.useState(null);
      const [sourcePage, setSourcePage] = React.useState('1');
      const [labels, setLabels] = React.useState({ chartTitle: '', tableTitle: '', tableNote: '' });
      const fields = { chartTitle: '图表标题', tableTitle: '表格标题', tableNote: '表格说明' };
      return h('details', { className: 'gm-import-form' }, h('summary', null, '从原稿导入图表'),
        h('div', null,
          h('label', null, '原稿 PPTX', h('input', { type: 'file', accept: '.pptx', disabled: Boolean(busy),
            onChange: event => setFile(event.target.files[0] ?? null) })),
          h('label', null, '原稿页码', h('input', { type: 'number', value: sourcePage, min: 1, max: 9999, disabled: Boolean(busy),
            onChange: event => setSourcePage(event.target.value) })),
          h('details', null, h('summary', null, '图表标题和说明'), h('div', null,
            Object.entries(fields).map(([key, label]) => h('label', { key }, label, h('input', { type: 'text', name: key, maxLength: 100,
              value: labels[key], disabled: Boolean(busy), onChange: event => setLabels({ ...labels, [key]: event.target.value }) }))))),
          control('导入到当前页', () => onImport(file, Number(sourcePage), target, labels),
            Boolean(busy) || !file || !Number.isSafeInteger(Number(sourcePage)) || Number(sourcePage) < 1)));
    }

    function pageRow({ number, topic, detail, selected, busy, onClick, key = number, edited = false, summary }) {
      return control(h(React.Fragment, null,
        h('span', { className: 'gm-page-number' }, number),
        h('span', { className: 'gm-page-label' },
          h('span', { className: 'gm-page-topic' }, topic),
          h('span', { className: edited ? 'gm-caption gm-edited' : 'gm-caption' }, detail),
          summary && h('span', { className: 'gm-page-summary' }, summary))),
      onClick, Boolean(busy), { key, className: 'gm-button gm-row gm-page-row', 'aria-current': selected });
    }

    function DraftEditor({ paper, draft, number, setNumber, changes, setChanges, busy, error, onImport, onReadDiagram, onImportDiagram }) {
      const [role, setRole] = React.useState(null);
      const [typing, setTyping] = React.useState(false);
      const [showDiagramPicker, setShowDiagramPicker] = React.useState(false);
      const page = draft.pages[number - 1];
      const sample = page.picture?.sampleId;
      const current = changes[number] ?? {};
      const format = current.format ?? 'original';
      const active = role && { ...page.fields[role], ...current.fields?.[role] };

      function update(changeRole, property, value) {
        setChanges(previous => {
          const fields = { ...previous[number]?.fields };
          const edited = { ...fields[changeRole] };
          if (property === 'font' ? value === '' : value === page.fields[changeRole][property]) delete edited[property];
          else edited[property] = value;
          if (Object.keys(edited).length) fields[changeRole] = edited;
          else delete fields[changeRole];
          const next = { ...previous[number], fields };
          return changeSlide(previous, next);
        });
      }

      function changeSlide(previous, patch) {
        const next = { ...previous };
        if (Object.keys(patch.fields ?? {}).length || patch.format) next[number] = patch;
        else delete next[number];
        return next;
      }

      function setFormat(value) {
        setChanges(previous => changeSlide(previous, { ...previous[number], format: value === 'original' ? undefined : value }));
      }

      function clearField() {
        setChanges(previous => {
          const fields = { ...previous[number]?.fields };
          delete fields[role];
          return changeSlide(previous, { ...previous[number], fields });
        });
      }

      function edit(field, original) {
        const delta = current.fields?.[field];
        const value = delta?.text ?? original.text;
        const fonts = delta?.font ? `"${delta.font}"` : `"${original.latin}", "${original.font}"`;
        const rightAligned = field === 'topic' || (field === 'body' && original.box[1] < 100);
        const props = { key: field, className: 'gm-edit-object', 'data-role': field,
          'aria-label': roles[field], disabled: Boolean(busy),
          style: { ...position(original.box),
            ...(sample && { alignItems: 'center', paddingTop: 0, lineHeight: 1.15,
              textAlign: field === 'chapter' ? 'left' : rightAligned ? 'right' : 'center',
              justifyContent: field === 'chapter' ? 'flex-start' : rightAligned ? 'flex-end' : 'center' }),
            color: delta?.color ?? original.color,
            fontFamily: `${fonts}, sans-serif`, fontWeight: original.bold ? 700 : 400,
            fontSize: `${original.size / 9.6}cqw` } };
        if (typing && role === field) return h('textarea', { ...props, autoFocus: true, value, maxLength: 1000,
          onChange: event => update(field, 'text', event.target.value), onBlur: () => setTyping(false) });
        return h('button', { ...props, type: 'button', 'aria-pressed': role === field,
          onClick: () => { setRole(field); setTyping(true); } }, value);
      }

      const lines = format === 'original' ? page.citations.text : page.citations.styles[format];
      const cap = page.citations.caption;
      const visualNote = (text, box, style) => h('div', { className: 'gm-edit-object', role: 'note',
        style: { ...position(box), fontFamily: '"Times New Roman", "Microsoft YaHei", sans-serif', ...style } }, text);
      return h('div', { className: 'gm-edit-area' },
        h('nav', { className: 'gm-card gm-page-nav', 'aria-label': '初稿页面' },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '页面'), h('span', null, `${draft.pages.length} 页`)),
          h('div', { className: 'gm-rows' }, draft.pages.map(entry => {
            const change = changes[entry.number];
            return pageRow({
              number: entry.number,
              topic: entry.picture?.sampleId ? change?.fields?.chapter?.text ?? entry.fields.chapter.text
                : change?.fields?.topic?.text ?? entry.fields.topic.text,
              detail: change ? '已修改' : entry.picture?.sampleId || entry.fields.chapter.text, selected: entry.number === number,
              busy, edited: Boolean(change),
              onClick: () => { setNumber(entry.number); setRole(null); setTyping(false); },
            });
          }))),
        h('section', { className: 'gm-card gm-canvas-card', 'aria-label': `第 ${number} 页画布` },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '画布'), h('span', null, `第 ${number} / ${draft.pages.length} 页`)),
          h('div', { className: 'gm-layout-stage gm-edit-stage' },
            h('article', { ref: paper, className: 'gm-paper gm-edit-paper', 'data-sample': sample },
              !sample && h('div', { className: 'gm-edit-rule' }),
              page.diagram.length > 0 && h(VectorPreview, { objects: page.diagram, size: [1280, 720], overlay: true }),
              (page.pictures||[page.picture].filter(Boolean)).map((pic,i)=>h('img',{key:i,className:'gm-edit-object',style:position(pic.box),src:pic.src,alt:'原图 '+(i+1)})),
              page.graphics.map((graphic, index) => h(NativeEvidencePreview, { key: index, graphic })),
              page.labels.map(label => h('div', { key: label.text, className: 'gm-edit-object', role: 'note',
                style: { ...position(label.box), color: label.color, fontWeight: label.bold ? 700 : 400, fontSize: `${label.size / 9.6}cqw` } }, label.text)),
              Object.entries(page.fields).map(([field, original]) => edit(field, original)),
              cap && visualNote(cap.text, cap.box, { color: '#0000cc', fontWeight: 700, fontSize: '2.5cqw' }),
              lines && visualNote(format === 'original' && page.citations.bullets ? lines.split('\n').map(line => `• ${line}`).join('\n') : lines,
                page.citations.box, { fontSize: page.citations.footer ? '1.67cqw' : '1.875cqw' }))),
          h('span', { className: 'gm-caption gm-edit-caption' }, sample
            ? '点击文字即可编辑。图区为合成图片，图内样式可在组会样页库调整。'
            : '点击画布上的标题、副标题或正文进行编辑。')),
        h('aside', { className: 'gm-card gm-editor-tools', 'aria-label': '编辑此页' },
          h('h2', null, `编辑第 ${number} 页`),
          active ? h(React.Fragment, null,
            h('span', { className: 'gm-field-name' }, roles[role]),
            h('label', null, '字体', h('select', { value: current.fields?.[role]?.font ?? '', disabled: Boolean(busy),
              onChange: event => update(role, 'font', event.target.value) },
            h('option', { value: '' }, '沿用初稿'), Object.entries(typefaces).map(([font, name]) => h('option', { key: font, value: font }, name)))),
            h('label', null, '文字颜色', h('input', { type: 'color', value: active.color, disabled: Boolean(busy),
              onChange: event => update(role, 'color', event.target.value) })),
            current.fields?.[role] && control('恢复当前字段', clearField, Boolean(busy)))
            : h('span', { className: 'gm-caption' }, '点击页面文字后可调整字体和颜色。'),
          !sample && Object.keys(page.citations.styles).length > 0 && h('label', null, '参考文献格式', h('select', { value: format, disabled: Boolean(busy), onChange: event => setFormat(event.target.value) },
            Object.entries(referenceFormats).filter(([key]) => key === 'original' || page.citations.styles[key])
              .map(([key, name]) => h('option', { key, value: key }, name)))),
          !page.picture && !page.graphics.length && !page.diagram.length && h(React.Fragment, null,
            h(EvidenceImportForm, { key: number, target: number, busy, onImport }),
            control('从原稿导入示意图', () => setShowDiagramPicker(true), Boolean(busy))),
          showDiagramPicker && h(DiagramPicker, { target: number, busy, error, onRead: onReadDiagram,
            onImport: onImportDiagram, onClose: () => setShowDiagramPicker(false) })));
    }

    const displayed = page => page.display ? page.display.map(id=>page.images.find(v=>v.id===id)).filter(Boolean) : page.images;
    const pageSettings = handoff => Object.fromEntries(handoff.pages.map(p=>[p.id,{
      title:p.title?.trim()||p.chapter, display:displayed(p).map(v=>v.id),
    }]));
    function LayoutStage({ split, handoff, setHandoff, pageId, setPageId, choices, setChoices, selection, busy, downloaded }) {
      const [figure, setFigure] = React.useState(null);
      const [figureError, setFigureError] = React.useState('');
      const page = handoff.pages.find(page => page.id === pageId) ?? handoff.pages[0];
      const active = choices[page.id];
      const multi=active==='figure-grid';
      const visible=displayed(page);
      function patch(fields) {
        setHandoff(prev=>({...prev,pages:prev.pages.map(v=>v.id===page.id?{...v,...fields}:v)}));
      }
      const image=active.startsWith('figure-')&&!multi?page.image:null;
      React.useEffect(() => {
        setFigure(null);
        setFigureError('');
        if (!image) return;
        const controller = new AbortController();
        let url;
        loadImage(selection,image,controller.signal)
          .then(blob => {
            if (controller.signal.aborted) return;
            url = URL.createObjectURL(blob);
            setFigure(url);
          }).catch(error => { if (!controller.signal.aborted) setFigureError(error.message); });
        return () => { controller.abort(); if (url) URL.revokeObjectURL(url); };
      }, [selection, image]);
      const chosen = page.layouts.find(layout => layout.id === active);
      const suggested = page.layouts.find(layout => layout.id === page.recommended);
      const shownSources = page.visibleSources;
      return h('div', { className: 'gm-deck' },
        h('nav', { className: 'gm-card gm-page-nav', 'aria-label': '进入版式选择的条目' },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '已确认要点'), h('span', null, `${handoff.pages.length} 条`)),
          h('div', { className: 'gm-rows' }, handoff.pages.map((entry, index) => {
            const layout = entry.layouts.find(layout => layout.id === choices[entry.id]);
            return pageRow({
              number: index + 1, topic: entry.topic, detail: layout.label, summary: entry.text,
              selected: entry.id === page.id, busy, key: entry.id, onClick: () => setPageId(entry.id),
            });
          }))),
        h('section', { className: 'gm-card gm-deck-page', 'aria-label': '逐页选择版式' },
          h('div', { className: 'gm-deck-toolbar' },
            h('h2', { className: 'gm-preview-title' }, '版式预览'),
            h('label',{className:'gm-layout-control'},'页标题',
              h('input',{value:page.title??page.chapter,placeholder:page.chapter,maxLength:18,disabled:!!busy,
                'aria-label':'本页主题标题',onChange:e=>patch({title:e.target.value}),style:{maxWidth:'15em'}})),
            page.images.length>1&&control('每图一页',()=>split(page.origin||page.id),!!busy),
            h('label', { className: 'gm-layout-control' }, '本页版式',
              h('select', { value: active, disabled: Boolean(busy), onChange: event => {
                const layout = event.target.value;
                setChoices(previous => ({ ...previous, [page.id]: layout }));
              } }, page.layouts.map(layout => h('option', { key: layout.id, value: layout.id }, layout.label))))),
          h('p', { className: 'gm-recommendation' }, h('strong', null, `推荐 ${suggested.label}`), ` · ${page.reason}`),
          h('div', { className: 'gm-layout-stage', 'aria-label': `版式预览：${chosen.label}` },
            h('article', { className: 'gm-paper' },
              h('div', { className: 'gm-paper-title' }, page.title?.trim()||page.chapter),
              h('div', { className: `gm-paper-body ${active === 'evidence' ? 'gm-evidence-layout' : multi?'gm-figure-wide':`gm-${active}`}` },
                h('div', null, h('div', { className: 'gm-paper-topic' }, page.topic),
                  !multi&&!image && h('div', { className: 'gm-paper-point' }, page.text)),
                multi&&h('div',{className:'gm-paper-figure'},h('div',{className:'gm-figgrid'},
                  visible.map((v,i)=>h('div',{key:v.id,className:'gm-slot',
                    style:place(gridCoords(visible.length)[i].map((n,k)=>k===1?(n-.19)/.62:k===3?n/.62:n))},
                    h(Picture,{value:v,selection}))))),
                image && h('div', { className: 'gm-paper-figure' }, figure
                  ? h('img', { src: figure, alt: image.relative }) : h('span', null, figureError || '正在读取原图')),
                (multi||image) && h('div', { className: 'gm-paper-point' }, page.text),
                active === 'evidence' && h('div', { className: 'gm-paper-evidence' },
                  h('div', { className: 'gm-paper-topic', style: { fontSize: '2.55cqw' } }, '资料出处'),
                  h('ul', null, shownSources.slice(0, 4).map((source, index) => h('li', { key: index }, source)),
                    shownSources.length > 4 && h('li', null, '其余出处见演讲者备注')))))),
          page.images.length>0&&h('span',{className:multi||image?'gm-ok':'gm-pending'},
            (multi||image?'已放入 '+visible.length+' / '+page.images.length+' 张图':'只保留出处，正文不显示图片')+
            (multi?'　未勾选的图仅作出处，取消全部展示请选文字版式。':'　'+page.images.map(sourceName).join('、'))),
          multi&&h('div',{className:'gm-actions'},page.images.map(v=>{
            const on=visible.includes(v);
            return h('label',{key:v.id,className:'gm-layout-control'},
              h('input',{type:'checkbox',checked:on,disabled:!!busy||(on&&visible.length===1),
                onChange:()=>patch({display:on?visible.filter(x=>x!==v).map(x=>x.id):[...visible.map(x=>x.id),v.id]})}),sourceName(v),
              on&&visible[0]!==v&&control('移到最前',()=>patch({display:[v.id,...visible.filter(x=>x!==v).map(x=>x.id)]}),!!busy));
          })),
          h('span', { className: 'gm-download-status', role: 'status' }, downloaded ? '初稿已生成，请在浏览器下载列表中打开。' : '')
        ));
    }

    function ReviewMap({ review, busy, update, openEvidence, evidence, preview, draftItem, setDraftItem }) {
      const [selected, setSelected] = React.useState(review.items[0]?.id);
      const [answer, setAnswer] = React.useState('');
      const drag = React.useRef(null);
      const current = review.items.find(item => item.id === selected) ?? review.items[0];
      const approved = review.items.filter(item => item.status === 'accepted').length;
      const sources = new Map(review.sources.map(source => [source.id, source]));
      return h(React.Fragment, null,
        review.question && h('section', { className: 'gm-card gm-question', 'aria-label': 'AI 追问' },
          h('h2', null, 'AI 追问'), h('p', { className: 'gm-question-text' }, review.question.text),
          h('p', { className: 'gm-question-note' }, review.question.recommendation),
          h('div', { className: 'gm-actions' }, review.question.sources.map(id => {
            const source = sources.get(id);
            return control(source.label, () => openEvidence(source), Boolean(busy), { key: id });
          })),
          h('label', { className: 'gm-transcription' }, '回答', h('textarea', { value: answer, maxLength: 4000, onChange: event => setAnswer(event.target.value) })),
          muted('提交后，回答与本轮已授权的内容一同发送。'),
          control('提交回答', async () => { if (await update('answer', { text: answer })) setAnswer(''); },
            Boolean(busy) || !answer.trim(), { className: 'gm-button gm-primary' })),
        h('div', { className: 'gm-review' },
          h('section', { className: 'gm-graph', 'aria-label': '汇报要点导图' },
            h('div', { className: 'gm-graph-head' },
              h('h2', null, '导图要点'),
              h('div', { className: 'gm-root', role: 'status' }, `${approved} / ${review.items.length} 项已确认`)),
            h('div', { className: 'gm-branches' }, review.items.map((item, index) => {
              const active = current?.id === item.id;
              const text = draftItem?.id === item.id ? draftItem.text : item.text;
              const dirty = text !== item.text;
              const locked = Boolean(busy) || dirty;
              const label = branchLabels[item.branch];
              const move = target => update('move', { item: item.id, target });
              return h('article', { className: 'gm-node', 'aria-current': active, key: item.id,
                onDragOver: event => { if (drag.current && !busy) event.preventDefault(); },
                onDrop: event => {
                  event.preventDefault();
                  const source = drag.current;
                  drag.current = null;
                  if (source && source !== item.id && !busy) void update('move', { item: source, target: item.id });
                } },
                h('div', { className: 'gm-node-head' }, h('span', null,
                  h('span', { className: 'gm-handle', draggable: !busy && !draftItem, title: '拖动调整汇报顺序', 'aria-hidden': true,
                    onDragStart: event => { drag.current = item.id; event.dataTransfer.setData('text/plain', item.id); },
                    onDragEnd: () => { drag.current = null; } }, '⠿ '), label),
                  h('span', { className: 'gm-pill', 'data-status': item.status }, statusLabels[item.status])),
                active&&item.suggestion&&item.suggestion!==item.text&&h('p',{className:'gm-tip'},
                  '已保留你的措辞，请对照新材料重新确认。新建议　'+item.suggestion),
                active ? h(React.Fragment, null,
                  h('textarea', { 'aria-label': `${label}措辞`, maxLength: 1000, value: text,
                    onChange: event => {
                      const updated = event.target.value;
                      setDraftItem(updated === item.text ? null : { id: item.id, text: updated });
                    } }),
                  h('div', { className: 'gm-actions' },
                    dirty && control('保存修改', async () => { if (await update('edit', { item: item.id, text })) setDraftItem(null); }, Boolean(busy) || !text.trim()),
                    control('上移', () => move(review.items[index - 1].id), locked || index === 0),
                    control('下移', () => move(review.items[index + 1].id), locked || index === review.items.length - 1),
                    control('不纳入', () => update('confirm', { item: item.id, status: 'excluded' }), locked || item.status === 'excluded'),
                    control('确认纳入', () => update('confirm', { item: item.id, status: 'accepted' }), locked || item.status === 'accepted', { className: 'gm-button gm-primary' })))
                  : control(item.text, () => { setDraftItem(null); setSelected(item.id); openEvidence(null); }, Boolean(busy || draftItem), { className: 'gm-node-title' }));
            }))),
          h('aside', { className: 'gm-card gm-evidence' }, h('h2', null, '原材料证据'),
            h('div', { className: 'gm-rows' }, current?.sources.map(id => {
              const source = sources.get(id);
              return control(`${source.relative ? source.relative + ' · ' : ''}${source.label}`,
                () => openEvidence(source), Boolean(busy), { key: id, className: 'gm-button gm-row' });
            })),
            evidence && h('div', { className: 'gm-detail' }, h('h3', null, evidence.label),
              evidence.text && h('div', { className: 'gm-anchor-body' }, evidence.text),
              preview && h('img', { className: 'gm-preview gm-preview-small', src: preview, alt: evidence.label })))));
    }

    // Standalone has no DSH session. Only explicit notes and completed rounds
    // go to the configured provider. Keep the scratchpad in this tab.
    function BriefPanel({ open, close, useDraft }) {
      const [notes, setNotes] = React.useState('');
      const [turns, setTurns] = React.useState([]);
      const [result, setResult] = React.useState(null);
      const [answer, setAnswer] = React.useState('');
      const [pending, setPending] = React.useState(false);
      const [error, setError] = React.useState('');
      const [copied, setCopied] = React.useState(false);
      const draftField = React.useRef(null);
      const active = React.useRef(null);
      const question = result?.question;
      React.useEffect(() => () => active.current?.abort(), []);
      function reset() {
        active.current?.abort();
        active.current = null;
        setTurns([]); setAnswer(''); setResult(null); setPending(false); setError(''); setCopied(false);
      }
      async function ask(finish = false, reply = answer.trim()) {
        if (pending || !notes.trim()) return;
        const next = question && reply ? [...turns, {
          question: question.text, recommendation: question.recommendation, answer: reply,
        }] : turns;
        const controller = new AbortController();
        active.current = controller;
        setPending(true); setError(''); setCopied(false);
        try {
          const value = await post({ action: 'brief/clarify', notes, discussion: next, finish }, controller.signal);
          if (controller.signal.aborted) return;
          setResult(value); setTurns(next); setAnswer('');
        } catch (reason) {
          if (!controller.signal.aborted) setError(reason.message);
        } finally {
          if (!controller.signal.aborted) setPending(false);
        }
      }
      async function copy() {
        try {
          await navigator.clipboard.writeText(result.draft);
          setCopied(true);
        } catch {
          draftField.current?.select();
          setError('已选中指令，请手动复制。');
        }
      }
      if (!open) return null;
      const primary = { className: 'gm-button gm-primary' };
      const disabled = pending || !notes.trim();
      return h('aside', { className: 'gm-chat gm-brief', 'aria-label': '梳理需求' },
        h('div', { className: 'gm-chat-heading' }, h('strong', null, '梳理需求'),
          h('button', { type: 'button', onClick: close, 'aria-label': '收起需求梳理' }, '×')),
        h('div', { className: 'gm-brief-scroll' },
          h('label', null, result ? '最初的想法' : '你的想法', h('textarea', { rows: 4, value: notes, maxLength: 6000,
            placeholder: '例如，下周组会只有五分钟。两组拉伸曲线都想放，合成过程不讲……',
            readOnly: Boolean(result) || pending,
            onChange: e => setNotes(e.target.value) })),
          !result && h(React.Fragment, null,
            h('p', null, '只把这里的想法和后续回答交给已配置的模型。不会自动读取材料或幻灯片。'),
            h('div', { className: 'gm-actions' },
              control('开始梳理', () => ask(), disabled, primary),
              control('先出指令', () => ask(true), disabled))),
          turns.length > 0 && h('details', null, h('summary', null, '已回答 ' + turns.length + ' 个问题'),
            turns.map((turn, i) => h('div', { key: i }, h('p', null, turn.question), h('strong', null, turn.answer)))),
          question && h('section', { className: 'gm-clarify' },
            h('small', null, '第 ' + (turns.length + 1) + ' 个问题'),
            h('h2', null, question.text),
            h('p', null, question.recommendation),
            h('textarea', { value: answer, maxLength: 2000, rows: 2, disabled: pending, 'aria-label': '补充回答',
              placeholder: '写下你的决定，也可以补充或纠正之前的要求。', onChange: e => setAnswer(e.target.value) }),
            h('div', { className: 'gm-actions' }, answer.trim()
              ? control('补充回答', () => ask(), pending, primary)
              : control('按建议来', () => ask(false, '采纳本轮建议。'), pending, primary),
            control('先出指令', () => ask(true), pending))),
          pending && h('div', { role: 'status' }, '正在梳理… ', control('停止', () => {
            active.current?.abort(); setPending(false);
          })),
          error && h('p', { role: 'alert' }, error),
          result && h(React.Fragment, null,
            h('label', null, question ? '指令草稿' : '制稿指令', h('textarea', {
              ref: draftField, value: result.draft, readOnly: !!question, rows: question ? 4 : 10,
              maxLength: 4000, onChange: e => { setCopied(false); setResult({ draft: e.target.value, question: null }); },
            })),
            !question && h('div', { className: 'gm-actions' },
              control(copied ? '已复制' : '复制指令', copy, !result.draft.trim()),
              useDraft && control('填入制稿指令', () => useDraft(result.draft), !result.draft.trim(), primary)),
            !question && h('p', null, '可直接编辑指令。首次梳理材料时，可以在材料页使用这段文字。'),
            control(question ? '返回修改想法' : '继续补充', () => {
              // Keep the user's corrections when reopening the notes.
              const kept = turns.map(t => t.answer === '采纳本轮建议。' ? t.recommendation : t.answer);
              const updated = question ? [notes, ...kept, answer.trim()].filter(Boolean).join('\n') : result.draft;
              if (updated.length > 6000) { setError('问答较长，请选「先出指令」再继续补充。'); return; }
              setNotes(updated); reset();
            }, pending))),
      );
    }

    // Same module and transport in both hosts. No outside document, font or chart service.
    const primary = {className:'gm-button gm-primary'};
    const grow = () => h('span',{className:'gm-grow'});
    const muted = text => h('span',{className:'gm-muted'},text);
    const tools = (...children) => h('div',{className:'gm-toolbar'},...children);
    const form = (...children) => h('div',{className:'gm-form-row'},...children);
    const gridCoords = n => n===1 ? [[.055,.20,.89,.59]] : n===2 ?
      [[.04,.22,.45,.55],[.51,.22,.45,.55]] : n===3 ?
      [[.04,.19,.51,.62],[.57,.19,.39,.30],[.57,.51,.39,.30]] :
      [[.04,.19,.45,.30],[.51,.19,.45,.30],[.04,.51,.45,.30],[.51,.51,.45,.30]];
    const place = ([x,y,w,h])=>({left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
    const sourceName = v=>v.relative?.split('/').at(-1)||v.label;
    const supportedPictures = /^(png|jpe?g|webp|svg|tiff?)$/;
    const flatAnchors = doc=>doc.anchors.flatMap(a=>a.objects?[a,...a.objects]:[a]);
    const refsOf = page=>[page.old,...page.objects,...Object.values(page.replacements||{}),...(page.refs||[])].filter(Boolean);
    const blank = ()=>({title:'',text:'',refs:[],objects:[],edits:{},replacements:{}});
    const rangeRows = (rows,r)=>r?rows.slice(r[0]-1,r[1]).map(row=>row.slice(r[2]-1,r[3])):rows;
    const defaultRange = rows=>[1,rows.length,1,Math.max(...rows.map(r=>r.length))];
    const docsRead = (selection,file,signal)=>post({action:'read',selection,file},signal);
    const loadImage = (selection,v,signal)=>post({action:'studio/preview',selection,
      file:v.file,version:v.version,anchor:v.anchor},signal,true);
    async function getPNG(blob) {
      const url=URL.createObjectURL(blob);
      try {
        const im=new Image();
        im.src=url;
        await im.decode();
        const canvas=window.document.createElement('canvas');
        const ratio=2100/Math.max(im.width,im.height);
        canvas.width=Math.max(1,Math.round(im.width*ratio));
        canvas.height=Math.max(1,Math.round(im.height*ratio));
        canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);
        return canvas.toDataURL('image/png').split(',')[1];
      } finally { URL.revokeObjectURL(url); }
    }

    function Picture({selection,value}) {
      const [src,setSrc]=React.useState('');
      const [failure,setFailure]=React.useState('');
      const [size,measure]=React.useState(null);
      React.useEffect(()=>{
        const ctrl=new AbortController();
        let url;
        setSrc('');setFailure('');
        if(value.thumb)return;
        loadImage(selection,value,ctrl.signal).then(raw=>{
          if(!ctrl.signal.aborted){url=URL.createObjectURL(raw);setSrc(url)}
        }).catch(e=>{if(!ctrl.signal.aborted)setFailure(e.message)});
        return ()=>{ctrl.abort();if(url)URL.revokeObjectURL(url)};
      },[selection,value.file,value.version,value.anchor,value.thumb]);
      const link=value.thumb||src;
      if(!link)return h('span',{className:'gm-pill'},failure||'正在读取…');
      const crop=value.crop;
      if(!crop)return h('img',{src:link,alt:value.label||sourceName(value)});
      if(size?.link!==link)return h('img',{src:link,alt:value.label,onLoad:e=>measure({
        width:e.currentTarget.naturalWidth,height:e.currentTarget.naturalHeight,link})});
      const {width,height}=size;
      return h('svg',{viewBox:[crop[0]*width,crop[1]*height,crop[2]*width,crop[3]*height].join(' ')},
        h('image',{href:link,width,height}));
    }
    function GridTable({rows,limit=15}) {
      return h('table',null,h('tbody',null,rows.slice(0,limit).map((row,i)=>h('tr',{key:i},
        row.map((v,j)=>h('td',{key:j},String(v??'')))))));
    }
    function Chart({rows,mode,unit}) {
      if(rows.length<2||rows[0].length<2)return muted('请选择有效范围');
      const colors=['#315d92','#cb512c','#008078','#865694','#b58c24','#263c52'];
      const columns=rows[0].slice(1,7),body=rows.slice(1);
      const vals=body.flatMap(r=>columns.map((_,j)=>Number(r[j+1])));
      if(!vals.every(Number.isFinite)||body.some(r=>r.slice(1).some(v=>String(v).trim()==='')))return muted('请核对数值及空白单元格');
      const high=Math.max(0,...vals)||1,low=Math.min(0,...vals),step=470/body.length;
      const y=v=>255-(v-low)/(high-low)*192,x=i=>70+(i+.5)*step;
      return h('svg',{viewBox:'0 0 570 328',role:'img','aria-label':'数据预览'},
        h('path',{d:'M70 45V255H542',fill:'none',stroke:'#344655',strokeWidth:1.4}),
        [low,(low+high)/2,high].map((t,i)=>h('g',{key:i},
          h('text',{x:60,y:y(t)+6,textAnchor:'end',fontSize:16},Number(t.toPrecision(4))),
          h('path',{d:'M70 '+y(t)+'H542',fill:'none',stroke:t===low?'#344655':'#e2e7e9'}))),
        columns.map((name,j)=>h('g',{key:j,fill:colors[j]},
          h('rect',{x:76+j*450/columns.length,y:15,width:15,height:10}),
          h('text',{x:98+j*450/columns.length,y:26,fontSize:16,fill:'#142737'},String(name).slice(0,19)),
          mode==='line'?h('polyline',{fill:'none',stroke:colors[j],strokeWidth:3.5,points:body.map((r,i)=>x(i)+','+y(+r[j+1])).join(' ')}) :
            body.map((r,i)=>h('rect',{key:i,x:x(i)-step*.32+j*step*.64/columns.length,y:Math.min(y(+r[j+1]),y(0)),
              width:step*.61/columns.length,height:Math.abs(y(0)-y(+r[j+1]))})))),
        body.map((r,i)=>i%Math.ceil(body.length/7)===0&&h('text',{key:i,x:x(i),y:282,textAnchor:'middle',fontSize:16},String(r[0]).slice(0,12))),
        h('text',{x:300,y:316,textAnchor:'middle',fontSize:18},rows[0][0]),
        unit&&h('text',{x:64,y:32,textAnchor:'end',fontSize:14},unit));
    }
    function Visual({value:v,selection}) {
      if(v.kind==='image'||v.mode==='image')return h(Picture,{selection,value:v});
      if(v.rows) {
        const rows=rangeRows(v.rows,v.range);
        return v.mode==='table'||!v.mode?h(GridTable,{rows}):h(Chart,{rows,mode:v.mode,unit:v.unit});
      }
      return v.text||(v.kind==='other'?'原稿对象':'请重新核对材料');
    }
    function PageCanvas({page,selection,select,active,mini=false}) {
      const source=page.old,coords=gridCoords(page.objects.length);
      const entries=source?source.objects||[]:page.objects;
      return h('div',{className:'gm-sheet-preview',style:{aspectRatio:String(source?.ratio||16/9)}},
        !source&&h('div',{className:'gm-slide-head',style:{fontSize:page.title.length>26?'2.26cqw':undefined}},page.title||'本周进展'),
        entries.map((obj,i)=>{
          const key=source?String(obj.shape):String(i);
          const v=source?page.replacements[key]||{...obj,text:page.edits[key]??obj.text}:obj;
          const pickable=select&&!mini&&v.kind!=='other';
          return h('div',{key,className:'gm-slot',style:place(source?obj.box:coords[i]),'data-active':!mini&&key===active,
            ...(pickable&&{role:'button',tabIndex:0,'aria-label':'编辑对象 '+(i+1),onClick:()=>select(key),
              onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(key)}}})},
            page.layoutOnly&&!page.replacements[key]&&!page.edits[key] ?
              h('span',{className:'gm-help',style:{border:'1px dashed #8ca6a1',padding:'6px'}},
                obj.kind==='paragraph'?'点击改写':obj.kind==='other'?'':'点击替换') : h(Visual,{value:v,selection}));
        }),
        !source&&h('div',{className:'gm-slide-note',style:{fontSize:page.text.length>84?'1.45cqw':undefined,
          ...(!entries.length&&{top:'23%',height:'55%',textAlign:'left'})}},page.text));
    }
    function RangePicker({rows,value,onChange}) {
      const bounds=defaultRange(rows);
      return form(...['首行','末行','首列','末列'].map((label,i)=>h('label',{key:i},label+' ',
        h('input',{type:'number',min:1,max:bounds[i<2?1:3],value:value[i],onChange:e=>
          onChange(value.map((n,k)=>k===i?Number(e.target.value):n))}))));
    }
    function Popup({title,close,children,footer}) {
      const ref=React.useRef(null);
      React.useEffect(()=>{const d=ref.current;d.showModal();return ()=>d.close()},[]);
      return h('dialog',{ref,className:'gm-pop','aria-label':title,onCancel:e=>{e.preventDefault();close()}},
        tools(h('h2',null,title),grow(),control('关闭',close)),children,
        footer&&h('div',{className:'gm-toolbar gm-foot'},footer));
    }
    function ExportCheck({result,close,busy,run,onEdit}) {
      const {check,blob}=result;
      const [failed,setFailed]=React.useState('');
      const [ready,setReady]=React.useState(false);
      const save=()=>{download(blob,'组会汇报-可编辑.pptx');if(onEdit)onEdit()};
      const safe=()=>run('正在本机生成静态副本',async signal=>{
        try {
          const share=await post({action:'studio/share',draft:await encodeDraft(blob)},signal,true);
          if(!signal.aborted){download(share,'组会汇报-静态分享.pptx');setReady(true)}
        } catch(e){setFailed(e.message)}
      });
      return h(Popup,{title:'导出前检查',close,footer:h(React.Fragment,null,
        muted(busy||'原文件不变'),grow(),control('导出可编辑工作稿',save,!!busy),
        control('生成静态分享副本',safe,!!busy||!check.canShare,primary))},
        h('div',{className:'gm-pad'},
          h('p',{className:'gm-ok'},check.pages.length+' 页　·　'+check.pages.reduce((n,p)=>n+p.images,0)+' 张图片　·　'+
            check.pages.reduce((n,p)=>n+p.charts+p.tables,0)+' 个原生图表或表格'),
          h('table',null,h('thead',null,h('tr',null,...['页码','标题','图片','图表','表格'].map(t=>h('th',{key:t},t)))),
            h('tbody',null,check.pages.map(p=>h('tr',{key:p.number},...[p.number,p.title||'无标题',p.images,p.charts,p.tables].map((x,i)=>h('td',{key:i},x)))))),
          h('p',{style:{marginTop:18}},'显式字体　'+(check.fonts.join('、')||'继承原稿或主题')),
          h('p',{className:'gm-alert'},'工作稿保留 '+check.notes+' 页备注、'+check.embedded+' 个内嵌文件、'+check.hidden+' 张隐藏表和 '+check.external+' 个外部链接。'),
          ...check.warnings.map((v,i)=>h('p',{key:i,className:'gm-pending'},v)),
          h('b',null,'分享前请核对页面上可见的内容'),
          h('p',{className:'gm-muted'},'静态副本用本机 LibreOffice 渲染，移除工作台的出处字段、备注和内嵌工作簿。每页转为一张图片，文字、图表不可编辑。可见文字与图片仍会保留。'),
          failed&&h('p',{role:'alert'},failed),ready&&h('p',{className:'gm-ok',role:'status'},'静态副本已生成，请核对下载的页面。')));
    }

    function ScopePicker({ group, busy, close, submit, brief, manual, previous, error }) {
      const [docs,setDocs]=React.useState({});
      const [allowed,setAllowed]=React.useState({});
      const [pending,setPending]=React.useState('');
      const [issue,setIssue]=React.useState('');
      const [restart,setRestart]=React.useState(false);
      const grants=Object.values(allowed).filter(c=>c.anchors.length);
      async function toggle(file) {
        setIssue('');
        if(allowed[file.id]) {
          const next={...allowed};delete next[file.id];setAllowed(next);return;
        }
        setPending(file.id);
        try {
          const doc=docs[file.id]||await docsRead(group.selection,file.id);
          setDocs(old=>({...old,[file.id]:doc}));
          setAllowed(old=>({...old,[file.id]:{file:file.id,version:doc.version,
            anchors:doc.anchors.map(a=>a.id),ranges:{}}}));
        } catch(e){setIssue(e.message)} finally{setPending('')}
      }
      const update=(id,changes)=>setAllowed(old=>({...old,[id]:{...old[id],...changes}}));
      return h(Popup,{title:'选择发给 AI 的内容',close,footer:h(React.Fragment,null,
        h('span',{className:'gm-ok'},busy||('已选 '+grants.length+' 份 · '+grants.reduce((n,g)=>n+g.anchors.length,0)+' 项')),
        grow(),control(previous?(restart?'另开本周梳理':'仅更新所选材料'):'确认并开始梳理',
          ()=>submit(grants,restart),!grants.length||!!pending||!!busy,primary))},
        h('p',{className:'gm-tip'},'仅发送勾选的文件名、位置与下方文字。图片只发送索引，不发送像素、原文件或目录路径。后续回答沿用该范围。'),
        h('div',{className:'gm-pad'},
          previous&&h('label',{className:'gm-popup-row'},h('input',{type:'checkbox',checked:restart,onChange:e=>setRestart(e.target.checked)}),
            '另开本周，归档旧要点。默认仅重做所选材料对应的要点，其他要点保留。'),
          brief&&h('p',null,'随附制稿指令　'+brief),
          (issue||error)&&h('p',{role:'alert',className:'gm-alert'},issue||error),
          group.files.filter(f=>f.supported).map(f=>{
            const rule=allowed[f.id];
            return h('div',{key:f.id},
              h('label',{className:'gm-popup-row'},h('input',{type:'checkbox',disabled:!!pending||!!busy,
                checked:!!rule,onChange:()=>toggle(f)}),h('b',null,f.relative),grow(),muted(pending===f.id?'读取中':rule?rule.anchors.length+' 项':'仅本地')),
              rule&&h('div',{className:'gm-scope-body'},docs[f.id].anchors.map(a=>{
                const yes=rule.anchors.includes(a.id);
                const range=rule.ranges[a.id];
                const text=a.rows?rangeRows(a.rows,range).map(r=>r.join('\t')).join('\n'):
                  manual[f.id+':'+rule.version+':'+a.id]||a.text;
                return h('div',{key:a.id},
                  h('label',null,h('input',{type:'checkbox',checked:yes,disabled:!!busy,onChange:()=>update(f.id,{
                    anchors:yes?rule.anchors.filter(v=>v!==a.id):[...rule.anchors,a.id]})}),
                    h('span',{className:'gm-grow'},a.label,yes&&h('pre',null,text||'仅位置索引'))),
                  yes&&a.rows&&h(RangePicker,{rows:a.rows,value:range||defaultRange(a.rows),
                    onChange:r=>update(f.id,{ranges:{...rule.ranges,[a.id]:r}})}));
              })));
          })));
    }

    function TablePicker({ src, insert, action }) {
      const [range,change]=React.useState(defaultRange(src.rows));
      const [mode,setMode]=React.useState(src.mode||'table');
      const [unit,setUnit]=React.useState('');
      const rows=rangeRows(src.rows,range);
      const spec={...src,mode,range,unit};
      const valid=range.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=defaultRange(src.rows)[i<2?1:3])&&
        range[1]>range[0]&&range[3]>range[2];
      const over=valid&&(mode==='table'?(rows.length>15||rows[0].length>9):rows[0].length>7);
      return h('div',null,
        h(RangePicker,{rows:src.rows,value:range,onChange:change}),
        form(h('label',null,'展示方式　',h('select',{value:mode,onChange:e=>setMode(e.target.value)},
          h('option',{value:'table'},'原生表格'),h('option',{value:'column'},'柱状图'),h('option',{value:'line'},'折线图'))),
          mode!=='table'&&h('input',{placeholder:'纵轴及单位，例如 应力 (MPa)','aria-label':'纵轴及单位',
            maxLength:60,value:unit,onChange:e=>setUnit(e.target.value)}),
          grow(),control(action,()=>insert(spec),!valid||over,primary)),
        h('div',{className:'gm-pad'},
          h('p',{className:'gm-muted'},!valid?'至少选择两行、两列。':over?'请缩小范围，表格最多 15 行 9 列，图表最多 6 组数值。':
            '首行为表头，首列为类别标签。仅使用选区中的值。'+(mode==='line'?'折线横轴按类别等距排列。':'')),
          valid&&!over&&mode!=='table'&&h('div',{style:{display:'flex',justifyContent:'center',height:252}},h(Chart,{rows,mode,unit})),
          valid&&h('div',{style:{maxHeight:240,overflow:'auto'}},h(GridTable,{rows,limit:100})),
          rows.length>100&&muted('仅预览前 100 行，按完整选区生成。')));
    }

    function Cutout({ value, insert, selection, action }) {
      const [bounds,change]=React.useState([0,0,100,100]);
      const frame=React.useRef(null),start=React.useRef(null);
      const point=e=>{
        const b=(frame.current.querySelector('img')||frame.current).getBoundingClientRect();
        return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height].map(n=>Math.round(Math.max(0,Math.min(1,n))*100));
      };
      const crop=bounds.map(n=>n/100);
      return h('div',null,
        form(muted('在原页上拖出取图范围'),grow(),control('整页',()=>change([0,0,100,100])),
          control(action,()=>insert({...value,kind:'image',mode:'image',crop}),bounds[2]<1||bounds[3]<1,primary)),
        h('div',{className:'gm-lightbox'},h('div',{ref:frame,style:{position:'relative',display:'flex',maxWidth:'100%',alignSelf:'flex-start',cursor:'crosshair',touchAction:'none',lineHeight:0},
          onDragStart:e=>e.preventDefault(),onPointerDown:e=>{start.current=point(e);frame.current.setPointerCapture(e.pointerId)},
          onPointerMove:e=>{if(!start.current)return;const [x,y]=point(e),[a,b]=start.current;
            change([Math.min(x,a),Math.min(y,b),Math.abs(x-a),Math.abs(y-b)])},
          onLostPointerCapture:()=>{start.current=null},onPointerUp:()=>{start.current=null}},
          h(Picture,{selection,value}),
          h('div',{style:{position:'absolute',...place(crop),border:'2px solid #00756d',background:'#00756d0b',pointerEvents:'none'}}))));
    }

    function describeRef(file,doc,a) {
      return {...a,anchor:a.id,version:doc.version,file:file.id,relative:file.relative,ext:file.extension};
    }

    function SourcePanel({ entry, doc, selection, insert, takeText, reuse, back, replacing, manual, setManual, busy }) {
      const [number,setNumber]=React.useState(0);
      const selected=doc.anchors[number];
      const action=replacing?'替换选中对象':'放入本页';
      const ref=a=>describeRef(entry,doc,a);
      function detail(a) {
        const v=ref(a),id=entry.id+':'+doc.version+':'+a.id;
        return h('article',{className:'gm-anchor-item',key:a.id},
          tools(h('b',null,a.label),grow(),
            a.kind==='image'&&control(action,()=>insert(v),!!busy,primary),
            (a.text||manual[id])&&!a.rows&&a.kind!=='other'&&control('用作结论',()=>takeText(v,manual[id]||a.text),!!busy)),
          a.kind==='image'&&h('div',{className:'gm-lightbox'},h(Picture,{selection,value:v})),
          a.caption&&h('p',{className:'gm-text-block'},a.caption),
          a.rows&&h(TablePicker,{src:v,insert,action}),
          !a.rows&&a.text&&h('p',{className:'gm-text-block'},a.text),
          a.kind==='page'&&h(Cutout,{value:v,selection,insert,action}),
          a.status==='needs-transcription'&&form(h('label',null,'手工补录'),h('textarea',{className:'gm-grow',value:manual[id]||'',
            onChange:e=>setManual({...manual,[id]:e.target.value}),maxLength:4000})));
      }
      const old=entry.extension==='pptx';
      return h('div',null,
        tools(control('返回排版',back),h('h2',{className:'gm-grow'},entry.relative),muted('仅本地预览')),
        /^tiff?$/.test(entry.extension)&&h('p',{className:'gm-tip'},'按帧预览。16 位灰度图按全量程转为 8 位显示，原文件与标定信息留在本地。'),
        entry.extension==='svg'&&h('p',{className:'gm-tip'},'静态 SVG · 本地排版保留矢量图，附带 PNG 兼容预览。'),
        old&&h(React.Fragment,null,
          h('p',{className:'gm-tip'},'选择需要沿用的页，或单独取出图、表和文字。缩略图是结构预览，整页复用保留原稿对象。'),
          h('div',{className:'gm-old-list'},doc.anchors.map((s,i)=>h('button',{type:'button',key:i,'aria-pressed':i===number,onClick:()=>setNumber(i)},
            h(PageCanvas,{mini:true,page:{...blank(),old:s},selection}),h('b',null,(i+1)+'　'+(s.text||'未命名页'))))),
          selected&&tools(h('b',null,selected.label),grow(),
            control('只沿用版式',()=>reuse(ref(selected),true)),control('沿用这一页',()=>reuse(ref(selected)),!!busy,primary))),
        h('div',{className:'gm-anchor-list'},old?selected?.objects.map(detail):doc.anchors.map(detail)),
        !doc.anchors.length&&h('p',{className:'gm-pad'},'没有读到可用内容。请检查文件或导出为图片。'));
    }


    // Store only choices, versioned references and manual edits. Never cache image bytes or AI grants.
    function compactPage(page) {
      function slim(v) {
        if(!v)return undefined;
        const {thumb,objects,text,rows,caption,...spec}=v;
        return spec;
      }
      return {...page,old:slim(page.old),objects:page.objects.map(slim),refs:page.refs.map(slim),
        replacements:Object.fromEntries(Object.entries(page.replacements).map(([k,v])=>[k,slim(v)]))};
    }
    async function rebuildPages(pages,group,signal,update=false) {
      const cache=new Map();
      async function load(v) {
        if(!v)return undefined;
        const file=group.files.find(f=>f.id===v.file);
        if(!file)return {...v,missing:true};
        if(!cache.has(file.id))cache.set(file.id,docsRead(group.selection,file.id,signal));
        const doc=await cache.get(file.id);
        const anchor=flatAnchors(doc).find(a=>a.id===v.anchor);
        if(!anchor||(!update&&v.version!==doc.version))return {...v,missing:true};
        if(v.range&&anchor.rows&&(v.range[1]>anchor.rows.length||v.range[3]>defaultRange(anchor.rows)[3]))
          return {...v,missing:true};
        return {...v,...describeRef(file,doc,anchor),mode:v.mode,kind:v.kind,missing:false};
      }
      const result=[];
      for(const page of pages) {
        const old=await load(page.old);
        const refs=await Promise.all(page.refs.map(load));
        const objects=await Promise.all(page.objects.map(load));
        const replacements={};
        for(const [key,value] of Object.entries(page.replacements))replacements[key]=await load(value);
        if(old&&!old.missing){
          const slots=new Set((old.objects||[]).map(o=>String(o.shape)));
          if([...Object.keys(replacements),...Object.keys(page.edits)].some(k=>!slots.has(k)))old.missing=true;
        }
        const item={...page,refs,old,objects,replacements};
        if(update&&refsOf(item).some((ref,i)=>ref.version!==refsOf(page)[i]?.version))item.verify=true;
        result.push(item);
      }
      return result;
    }

    function Studio({group,run,busy,error,ask,check,review,openScope,refresh,manual,setManual,cache,initialFile}) {
      const {selection,files}=group;
      const [pages,put]=React.useState(cache.current?.pages||[blank()]);
      const [at,go]=React.useState(cache.current?.at||0);
      const [doc,setDoc]=React.useState(null);
      const [active,select]=React.useState(null);
      const [target,setTarget]=React.useState(null);
      const [message,note]=React.useState('');
      const [saved,setSaved]=React.useState(cache.current?.saved||null);
      const [baseline,setBase]=React.useState(cache.current?.baseline||review?.snapshot?.map(row=>({
        ...row,relative:files.find(f=>f.id===row.id)?.relative||review.sources.find(s=>s.file===row.id)?.relative||'已移出的文件',
      }))||files);
      const [seen,mark]=React.useState([]);
      const [versions,compare]=React.useState(null);
      const [dirty,edit]=React.useState(cache.current?.dirty||false);
      const [loaded,setLoaded]=React.useState(!!cache.current);
      const page=pages[at],old=page.old;
      const activeObject=old?old.objects?.find(o=>String(o.shape)===active):page.objects[Number(active)];
      const have=!!old||!!page.objects.length||!!page.title||!!page.text;
      const added=files.filter(f=>!baseline.some(o=>o.id===f.id));
      const changed=files.filter(f=>baseline.some(o=>o.id===f.id&&o.stamp!==f.stamp));
      const removed=baseline.filter(f=>!files.some(o=>o.id===f.id));
      const changedIds=new Set([...changed,...removed].map(f=>f.id));
      const affected=pages.flatMap((p,i)=>refsOf(p).some(v=>v.missing||changedIds.has(v.file))?[i+1]:[]);
      const hasChanges=added.length+changed.length+removed.length>0;
      const canBuild=pages.every(p=>!p.verify && p.text.length<=130 && (p.layoutOnly ?
        Object.keys(p.replacements).length||Object.values(p.edits).some(t=>t.trim()) :
        p.old||p.objects.length||p.text.trim()))&&!affected.length;
      const fromReview=review?.sources.filter(s=>s.file&&(!files.some(f=>f.id===s.file)||
        (review.snapshot?review.snapshot.find(f=>f.id===s.file)?.stamp!==files.find(f=>f.id===s.file)?.stamp:changedIds.has(s.file))))||[];
      const duplicates=files.filter(f=>supportedPictures.test(f.extension)&&files.some(o=>o.id!==f.id&&supportedPictures.test(o.extension)&&
        stem(o.relative)===stem(f.relative)));
      function stem(s){return s.split('/').at(-1).replace(/\.[^.]+$/,'').replace(/^\d+[\s_-]+/,'').replace(/[-_ ](?:v?\d+|新版|终版|final)$/i,'')}
      React.useEffect(()=>{cache.current={pages,at,dirty,saved,baseline}},[pages,at,dirty,saved,baseline]);
      React.useEffect(()=>{
        const ctrl=new AbortController();
        if(!loaded&&group.directory)post({action:'review/project',selection},ctrl.signal).then(data=>{
          if(!ctrl.signal.aborted&&data.review){setSaved(data.review);setBase(data.review.files)}
        }).catch(e=>{if(!ctrl.signal.aborted)note(e.message)});
        setLoaded(true);
        if(initialFile&&!initialFile.request)open(initialFile);
        return ()=>ctrl.abort();
      },[]);
      React.useEffect(()=>{
        if(initialFile?.request)open(initialFile);
      },[initialFile?.request]);
      React.useEffect(()=>{
        if(!dirty)return;
        const remind=e=>{e.preventDefault();e.returnValue=''};
        window.addEventListener('beforeunload',remind);
        return ()=>window.removeEventListener('beforeunload',remind);
      },[dirty]);
      function setPages(next,index=at) {
        put(next);go(index);select(null);setTarget(null);setDoc(null);edit(true);note('');
      }
      function patch(fields) {
        put(prev=>prev.map((v,i)=>i===at?{...v,...fields}:v));edit(true);note('');
      }
      function navigate(i){go(i);select(null);setTarget(null);setDoc(null);note('')}
      function open(entry,quick=false) {
        return run('正在本地读取 '+entry.relative,async signal=>{
          const data=await docsRead(selection,entry.id,signal);
          if(signal.aborted)return;
          mark(old=>[...new Set([...old,entry.id])]);
          if(quick&&data.anchors.length===1&&data.anchors[0].kind==='image')insert(describeRef(entry,data,data.anchors[0]));
          else setDoc({entry,data});
        });
      }
      function compareVersions(name) {
        return run('正在读取各版本的本地预览',async signal=>{
          const entries=duplicates.filter(f=>stem(f.relative)===name);
          const results=[];
          for(const file of entries){
            try {
              const data=await docsRead(selection,file.id,signal);
              if(data.anchors.length!==1)results.push({file,reason:'请在材料中单独选择帧。'});
              else results.push({file,value:describeRef(file,data,data.anchors[0])});
            } catch(e){if(signal.aborted)return;results.push({file,reason:e.message})}
          }
          if(!signal.aborted)compare(results);
        });
      }
      function insert(value) {
        if(target!==null) {
          if(old)patch({replacements:{...page.replacements,[target]:value}});
          else patch({objects:page.objects.map((v,i)=>i===Number(target)?value:v)});
          setTarget(null);select(null);
        } else {
          if(old){note('请先选中旧页里的对象并点击「替换」，或新建一页。');setDoc(null);return}
          if(page.objects.length>=4){note('本页已有四个对象，请新建一页。');setDoc(null);return}
          if(page.objects.some(o=>o.file===value.file&&o.anchor===value.anchor&&o.mode===value.mode&&
            JSON.stringify(o.range)===JSON.stringify(value.range)&&JSON.stringify(o.crop)===JSON.stringify(value.crop))){
            note('这个对象已经在当前页了。');setDoc(null);return;
          }
          patch({objects:[...page.objects,value],title:page.title||stem(value.relative).slice(0,36)});
        }
        setDoc(null);
      }
      function reuse(v,layoutOnly) {
        if(pages.some(p=>p.old?.file===v.file&&p.old.slide===v.slide)){note('该页已经在当前汇报中。');setDoc(null);return}
        const item={...blank(),old:v,title:v.text||v.label};
        if(layoutOnly){
          item.layoutOnly=true;
          for(const obj of v.objects)if(obj.kind==='paragraph')item.edits[obj.shape]='';
        }
        setPages(have?[...pages,item]:pages.map((p,i)=>i===at?item:p),have?pages.length:at);
        if(layoutOnly)note('版式复用会移除原页内容。点击原图框替换图片，点击文字框改写，未填入的对象不会导出。');
      }
      function takeText(v,text) {
        if(old){setDoc(null);note('请在旧稿页面点选要改写的文字。');return}
        patch({text,refs:[v],title:page.title||stem(v.relative).slice(0,36)});setDoc(null);
      }
      function split(){
        const slice=page.objects.map((obj,i)=>({...page,title:i?stem(obj.relative).slice(0,36):page.title,
          text:i?'':page.text,refs:i?[]:page.refs,objects:[obj]}));
        setPages([...pages.slice(0,at),...slice,...pages.slice(at+1)]);
      }
      const project=()=>({pages:pages.map(compactPage),files,at});
      function save() {
        if(!group.directory){
          download(new Blob([JSON.stringify(project())],{type:'application/json'}),'组会排版.gm.json');
          note('已保存排版清单。下次选择相同文件后，点「载入清单」恢复。');edit(false);return;
        }
        run('正在保存排版',async signal=>{
          const {review:plan}=await post({action:'review/project',selection,previous:saved?.revision||0,plan:project()},signal);
          if(!signal.aborted){setSaved(plan);edit(false);setBase(files);note('已在本机保存。重新选择这个目录即可继续。')}
        });
      }
      function resume(plan,update=false){
        if(!update&&dirty&&!window.confirm('载入保存的排版将替换当前未保存的内容，继续吗？'))return;
        run('正在核对材料版本',async signal=>{
          if(!Array.isArray(plan?.pages)||!plan.pages.length||plan.pages.length>80||!Array.isArray(plan.files)||
              !Number.isInteger(plan.at)||plan.at<0||!plan.files.every(f=>typeof f?.id==='string')||
              !plan.pages.every(p=>typeof p?.title==='string'&&typeof p.text==='string'&&p.edits&&p.replacements&&
                Array.isArray(p.objects)&&p.objects.length<=4&&Array.isArray(p.refs)&&p.objects.every(v=>v?.file&&v.anchor)&&
                Object.values(p.edits).every(v=>typeof v==='string')))throw new Error('排版清单格式不正确。');
          const restored=await rebuildPages(plan.pages,group,signal,update);
          if(signal.aborted)return;
          setPages(restored,Math.min(plan.at||0,restored.length-1));edit(update);setBase(update?files:plan.files);
          note(update?'已按版本更新引用。请检查标出的页面，手动文字与排序已保留。':'已恢复排版。文件内容仍从本机读取。');
        });
      }
      function build(){
        return run('正在生成并检查 PPTX',async signal=>{
          const draft=pages.map(compactPage);
          for(const p of draft) {
            if(!p.title.trim())p.title='本周进展';
            for(const obj of refsOf(p))if(obj.ext==='svg')obj.raster=await getPNG(await loadImage(selection,obj,signal));
          }
          const blob=await post({action:'studio/compose',selection,pages:draft},signal,true);
          await check(blob,signal,draft);
        });
      }
      function reset(){
        if(dirty&&!window.confirm('当前页面尚未保存。清空排版并保留材料吗？'))return;
        setPages([blank()],0);setBase(files);edit(false);
      }
      function move(dir){
        const next=[...pages];
        next.splice(at,1);next.splice(at+dir,0,page);setPages(next,at+dir);
      }
      function backdrop() {
        return h('div',{className:'gm-stage-empty'},glyph('slide'),
          h('strong',null,'先挑一张图，或沿用上周的某一页'),
          h('p',null,'点图片旁的 ＋ 直接排版。打开文档可以摘录结论、选取整表或提取插图。'),
          h('div',{className:'gm-actions'},
            files.some(f=>f.extension==='pptx')&&control('查看上周稿',()=>open(files.find(f=>f.extension==='pptx'))),
            control('输入一页文字',()=>patch({title:'本周进展'})),
            control('选择材料交给 AI',openScope,!!busy,primary)));
      }
      function contents(){
        const key=active;
        const focus=old?activeObject:page.objects[Number(key)];
        const current=old&&focus?page.replacements[key]||focus:focus;
        const selected=key!==null&&current;
        const count=page.objects.length;
        const prior=old?.objects||[];
        const slots=old?prior:page.objects;
        return h(React.Fragment,null,
          tools(h('h2',null,'页面预览'),muted(old?'沿用 '+sourceName(old)+' · '+old.label:'第 '+(at+1)+' 页'),
            grow(),count>0&&h('span',{className:'gm-ok'},'已放入 '+count+' / '+count+' 个对象'),
            control('前移',()=>move(-1),at===0),control('后移',()=>move(1),at===pages.length-1),
            control('移除此页',()=>{if(!have||window.confirm('仅移除汇报中的这一页，保留原文件。继续吗？'))
              setPages(pages.length===1?[blank()]:pages.filter((_,i)=>i!==at),Math.max(0,at-1))})),
          page.verify&&form(h('b',{className:'gm-pending'},'引用的材料已更新，请重新核对本页内容'),grow(),
            control('已核对本页',()=>patch({verify:false}),false,primary)),
          h('div',{className:'gm-stageboard'},h(PageCanvas,{page,selection,active,select:k=>{select(k);setTarget(null)}})),
          selected?form(h('b',null,current.label||sourceName(current)),grow(),
            old&&focus.kind==='paragraph'?
              h('textarea',{className:'gm-grow','aria-label':'旧页文字',value:page.edits[key]??focus.text,
                onChange:e=>patch({edits:{...page.edits,[key]:e.target.value}})}):
              h('div',{className:'gm-actions'},
                control('替换',()=>setTarget(key),!!busy,primary),
                !old&&control('移到最前',()=>{patch({objects:[focus,...page.objects.filter(o=>o!==focus)]});select('0')},key==='0'),
                !old&&control('仅作出处',()=>{patch({objects:page.objects.filter(o=>o!==focus),refs:[...page.refs,focus]});select(null)}),
                !old&&control('移除',()=>{patch({objects:page.objects.filter(o=>o!==focus)});select(null)}),
                old&&page.replacements[key]&&control('恢复原对象',()=>{
                  const replacements={...page.replacements};delete replacements[key];patch({replacements});
                })),control('完成',()=>{select(null);setTarget(null)})):
            count>1&&form(h('b',{className:'gm-grow'},'这几张图放在同一页吗？'),
              control('同页对比',()=>note('已保留同页对比，点击图可更换位置或替换。'),false,{'aria-pressed':true}),
              control('每图一页',split)),
          old&&h('div',{className:'gm-object-list'},slots.map((o,i)=>control(
            (i+1)+' · '+({paragraph:'文字',chart:'图表',table:'表格',image:'图片',other:'其他'}[o.kind]),
            ()=>{select(String(o.shape));setTarget(null)},o.kind==='other',{key:i,'aria-pressed':active===String(o.shape)}))),
          !old&&form(h('label',null,'主题标题'),h('input',{className:'gm-grow',value:page.title,'aria-label':'主题标题',maxLength:36,onChange:e=>patch({title:e.target.value})}),
            h('label',null,'结论'),h('textarea',{className:'gm-grow',rows:1,value:page.text,placeholder:'可留空，最多 130 字','aria-label':'本页结论',onChange:e=>patch({text:e.target.value,refs:[]})})),
          page.text.length>130&&h('p',{className:'gm-alert'},'请将结论缩短至 130 字以内。'),
          h('div',{className:'gm-tray-note'},old?'点选文字、图片或图表可局部修改。缩略预览不显示母版和复杂对象。':refsOf(page).map(v=>sourceName(v)+' · '+v.label).join('　/　')||'本页仅包含手动文字。'));
      }
      return h(React.Fragment,null,
        (hasChanges||affected.length>0||fromReview.length>0)&&h('div',{className:'gm-alert'},
          '新增 '+added.length+' 份，变更 '+changed.length+' 份，缺失 '+removed.length+' 份　'+
          [...added,...changed,...removed].map(f=>f.relative).join('、')+(affected.length?'　影响第 '+affected.join('、')+' 页。':'')+
          (fromReview.length?'　需要重核的 AI 要点　'+review.items.filter(item=>fromReview.some(s=>item.sources.includes(s.id)))
            .map(item=>item.text.slice(0,26)).join('、'):''),
          saved&&control('保留上次排版清单',()=>download(new Blob([JSON.stringify(saved)],{type:'application/json'}),'组会排版-上次保存.gm.json')),
          h('div',{className:'gm-actions',style:{marginTop:7}},
            affected.length>0&&control('只更新受影响页',()=>resume(project(),true),!!busy),
            review&&control('重核所选要点',openScope),control('另开本周',reset))),
        message&&h('p',{className:'gm-tip',role:'status'},message),
        h('div',{className:'gm-studio'},
          h('aside',{className:'gm-panel'},
            tools(h('h2',null,'本周材料'),muted(files.length+' 份'),grow(),control('刷新',refresh,!!busy)),
            h('div',{className:'gm-tray'},files.map(f=>{
              const used=refsOf(page).some(v=>v.file===f.id);
              const image=supportedPictures.test(f.extension);
              const isQuick=image&&!/^tiff?$/.test(f.extension)&&(!old||target!==null);
              return h('div',{key:f.id,className:'gm-line'},control(h(React.Fragment,null,
                h('span',{className:'gm-file-type','data-k':f.extension},f.extension.toUpperCase()||'文件'),
                h('span',{className:'gm-file-name'},f.relative),
                h('span',{className:used?'gm-ok':'gm-muted'},!f.supported?'请转换':used?'本页':seen.includes(f.id)?'已预览':'')),
                ()=>open(f),!f.supported||!!busy,{className:'gm-button gm-row gm-material-file','aria-current':f.id===doc?.entry.id,
                  'data-used':used,'aria-label':'预览 '+f.relative}),
                isQuick&&control('＋',()=>open(f,true),!!busy,{className:'gm-button gm-add','aria-label':'选用 '+f.relative}));})),
            duplicates.length>0&&h('div',{className:'gm-tip'},'可能有同图版本',
              h('div',{className:'gm-actions',style:{marginTop:6}},[...new Set(duplicates.map(f=>stem(f.relative)))].map(name=>
                control('对比 '+name,()=>compareVersions(name),!!busy,{key:name})))),
            versions&&h(Popup,{title:'对比原图版本',close:()=>compare(null)},
              h('p',{className:'gm-tip'},'按文件名提示相似版本。请核对坐标、图例与字体，原文件都会保留。'),
              h('div',{className:'gm-pad',style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(280px,100%),1fr))',gap:16}},
                versions.map(({file,value,reason})=>h('section',{key:file.id},
                  h('h3',null,file.relative),
                  value?h(React.Fragment,null,
                    h('div',{className:'gm-slot',style:{position:'relative',height:252}},h(Picture,{selection,value})),
                    control(target!==null?'替换选中对象':'选用此图',()=>{insert(value);compare(null)},old&&target===null,primary)):
                    h('p',null,reason))))),
            h('p',{className:'gm-tray-note'},'拖入文件或粘贴截图即可追加。预览、放入本页都不会自动发给 AI。'),
            files.some(f=>!f.supported)&&h('p',{className:'gm-tray-note'},'其他格式请先另存为 PNG、PDF 或常规 Office 文件。'),
            tools(control('选择发给 AI 的内容',openScope,!!busy),review&&control('继续确认要点',ask,!!busy))),
          h('section',{className:'gm-panel'},
            h('nav',{className:'gm-pages','aria-label':'本周页面'},
              pages.map((p,i)=>control((i+1)+'　'+(p.verify?'待核对 · ':'')+(p.title||'新页面'),()=>navigate(i),!!busy,
                {key:i,'aria-pressed':at===i&&!doc})),control('＋ 新建一页',()=>setPages([...pages,blank()],pages.length),!!busy||pages.length>=80)),
            target!==null&&tools(h('b',null,'请从材料中选择替换对象'),grow(),control('取消替换',()=>setTarget(null))),
            saved&&!dirty&&!have&&tools(muted('本机保存了 '+saved.pages.length+' 页'),grow(),
              control('继续上次排版',()=>resume(saved),!!busy,primary)),
            doc?h(SourcePanel,{key:doc.entry.id,entry:doc.entry,doc:doc.data,selection,insert,takeText,reuse,busy,
              back:()=>setDoc(null),replacing:target!==null,manual,setManual}):have?contents():backdrop(),
            tools(muted('本地排版 · 无需模型'),grow(),
              h('label',{className:'gm-button',style:{cursor:'pointer'}},'载入清单',
                h('input',{type:'file',hidden:true,accept:'.json',onChange:async e=>{
                  const f=e.target.files[0];e.target.value='';
                  try{if(f&&f.size<=2000000)resume(JSON.parse(await f.text()));else note('请选择 2 MB 以内的排版清单。')}
                  catch{note('无法读取清单。')}
                }})),
              control(group.directory?'保存进度':'保存清单',save,!!busy||!canBuild),
              control('检查并导出',build,!!busy||!canBuild,primary)))));
    }

    function Materials({ chatToggle, pane, localOpen, closeLocal }) {
      const [brief, setBrief] = React.useState('');
      const briefField = React.useRef(null);
      const paper = React.useRef(null);
      const [group, setGroup] = React.useState(null);
      const [preview, setPreview] = React.useState(null);
      const [predefined, setPredefined] = React.useState(false);
      const [native,setNative] = React.useState(false);
      const dirPicker=React.useRef(null);
      const [transcriptions, setTranscriptions] = React.useState({});
      const [review, setReview] = React.useState(null);
      const [evidence, setEvidence] = React.useState(null);
      const [draftItem, setDraftItem] = React.useState(null);
      const [handoff, setHandoff] = React.useState(null);
      const [layoutPageId, setLayoutPageId] = React.useState(null);
      const [choices, setChoices] = React.useState({});
      const [generated, setGenerated] = React.useState(null);
      const [editDraft, setEditDraft] = React.useState(null);
      const [editPageNumber, setEditPageNumber] = React.useState(1);
      const [changes, setChanges] = React.useState({});
      const [editedExported, setEditedExported] = React.useState(false);
      const [stage, setStage] = React.useState('materials');
      const [busy, setBusy] = React.useState('');
      const [error, setError] = React.useState('');
      const active = React.useRef(null);
      const draftPicker = React.useRef(null);
      const gallery = React.useRef(null);
      const sampleFrame = React.useRef(null);
      const pendingPage = React.useRef(null);
      const [sampleHTML, setSampleHTML] = React.useState('');
      const [sampleError, setSampleError] = React.useState('');
      const [opened, setOpened] = React.useState(false);
      const starting = stage === 'materials' && !group;
      // Frames have opaque origins. Never pass import paths, draft state or credentials.
      function jumpToSample() {
        if (!pendingPage.current || !sampleFrame.current) return;
        sampleFrame.current.focus();
        sampleFrame.current.contentWindow.postMessage({ type: 'gm-sample', id: pendingPage.current }, '*');
        pendingPage.current = null;
      }
      function browse(id) {
        pendingPage.current = id;
        gallery.current.showModal();
        if (opened) jumpToSample();
        else setOpened(true);
      }
      const hasEdits = Boolean(editDraft && (editDraft.imported || Object.keys(changes).length));
      const hasUnexportedEdits = hasEdits && !editedExported;
      const draftMatches = Boolean(generated && handoff && generated.revision === review?.revision &&
        JSON.stringify(generated.settings)===JSON.stringify(pageSettings(handoff)) &&
        handoff.pages.length === generated.pageIds.length &&
        handoff.pages.every((page, index) => generated.pageIds[index] === page.id && generated.layouts[page.id] === choices[page.id]));
      const oldDraft = !draftMatches || editDraft?.file !== generated?.file;
      React.useEffect(() => () => active.current?.abort(), []);
      React.useEffect(() => {
        const controller = new AbortController();
        post({ action: 'examples/read', example: 'gallery' }, controller.signal)
          .then(result => { if (!controller.signal.aborted) setSampleHTML(result.html); })
          .catch(reason => { if (!controller.signal.aborted) setSampleError(reason.message); });
        post({ action: 'materials/default' }, controller.signal)
          .then(result => { if (!controller.signal.aborted) { setPredefined(result.available); setNative(result.native); } })
          .catch(() => {});
        return () => controller.abort();
      }, []);
      React.useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

      async function operate(message, operation) {
        active.current?.abort();
        const controller = new AbortController();
        active.current = controller;
        setBusy(message);
        setError('');
        try {
          return await operation(controller.signal);
        } catch (failure) {
          if (!controller.signal.aborted) setError(failure.message);
        } finally {
          if (!controller.signal.aborted) setBusy('');
        }
      }

      const localPlan=React.useRef(null);
      const addPicker=React.useRef(null);
      const oldPicker=React.useRef(null);
      const [initialFile,setInitialFile]=React.useState(null);
      const [scopeOpen,setScope]=React.useState(false);
      const [exporting,setExporting]=React.useState(null);
      function chooseScope(){setError('');setScope(true)}
      async function sendScope(scope,restart) {
        const ok=await reviewAction(review?'refresh':'start',{scope,restart,transcriptions,
          ...(brief.trim()&&{brief:brief.trim()})});
        if(ok)setScope(false);
      }
      async function check(blob,signal,pages=null) {
        const report=await post({action:'studio/check',draft:await encodeDraft(blob)},signal);
        if(signal.aborted)return;
        if(pages) {
          if(report.pages.length!==pages.length)throw new Error('实际页数与排版不符，已停止导出。');
          for(const [i,page] of pages.entries()){
            if(page.old)continue;
            const actual=report.pages[i];
            const count=mode=>page.objects.filter(o=>mode==='image'?o.kind==='image':o.mode===mode).length;
            if(count('image')!==actual.images||count('table')!==actual.tables||count('column')+count('line')!==actual.charts)
              throw new Error('第 '+(i+1)+' 页预览和成稿对象数不符，请重新核对。');
          }
        }
        setExporting({check:report,blob});
      }
      function checkEditor(){
        return operate('核对图片、字体、备注和内嵌数据',async signal=>{
          const blob=Object.keys(changes).length?await post({action:'deck/edit',draft:editDraft.encoded,changes},signal,true):
            editDraft.imported||editDraft.file;
          await check(blob,signal);
        });
      }
      async function append(list,signal,focus=false){
        if(!list.length)return;
        if(list.some(item=>item.file.size>24*1024**2)||list.reduce((n,v)=>n+v.file.size,0)>50*1024**2)
          throw new Error('单个文件上限 24 MB，每批 50 MB。大批量请选材料文件夹。');
        const replace=group&&list.some(v=>group.files.some(f=>f.relative===v.name));
        if(replace&&!window.confirm('发现同名材料，替换工作台内的副本并重新核对受影响页吗？原文件不变。'))return;
        const files=await Promise.all(list.map(async v=>({name:v.name,data:await encodeDraft(v.file)})));
        const result=await post({action:'materials/append',selection:group?.selection,files,replace},signal);
        if(signal.aborted)return;
        const item=result.files.find(f=>f.relative===list[0].name);
        if(focus||(!group&&files.length===1&&item?.extension==='pptx'))setInitialFile(item);
        if(focus&&group)setInitialFile({...item,request:Date.now()});
        setGroup(result);
      }
      function upload(files,focus=false){
        if(!files?.length||busy)return;
        return operate('正在添加本地材料',signal=>append([...files].map(file=>({file,name:file.webkitRelativePath||file.name})),signal,focus));
      }
      function drop(e){
        e.preventDefault();
        e.currentTarget.classList.remove('gm-drop-on');
        const list=[...e.dataTransfer.items].map(item=>item.webkitGetAsEntry?.()).filter(Boolean);
        if(!list.some(i=>i.isDirectory))return upload(e.dataTransfer.files);
        return operate('正在读取拖入文件夹',async signal=>{
          const files=[];
          async function walk(item,base=''){
            if(signal.aborted||item.name.startsWith('.')||item.name.startsWith('~$'))return;
            const name=base+item.name;
            if(item.isFile){
              if(files.length>=128)throw new Error('拖入的材料超过 128 份，请改用选择材料文件夹。');
              files.push({file:await new Promise((ok,fail)=>item.file(ok,fail)),name});
            } else {
              const reader=item.createReader();
              for(;;){
                const entries=await new Promise((ok,fail)=>reader.readEntries(ok,fail));
                if(!entries.length)break;
                for(const entry of entries)await walk(entry,name+'/');
              }
            }
          }
          for(const entry of list)await walk(entry);
          return append(files,signal);
        });
      }
      React.useEffect(()=>{
        if(stage!=='materials'||scopeOpen||busy||exporting)return;
        function paste(e){
          if(e.target.closest?.('input,textarea,[contenteditable=true],.gm-chat,dialog'))return;
          const images=[...e.clipboardData.files].filter(v=>v.type.startsWith('image/'));
          if(images.length){e.preventDefault();upload(images.map((v,i)=>new File([v],'粘贴图片-'+Date.now()+'-'+i+'.'+(v.type.split('/')[1]||'png'),{type:v.type})))}
        }
        window.addEventListener('paste',paste);
        return ()=>window.removeEventListener('paste',paste);
      },[stage,group,scopeOpen,busy,exporting]);
      function refreshGroup(){
        return operate('核对新增、变更和缺失的材料',async signal=>{
          const next=await post({action:'materials/refresh',selection:group.selection},signal);
          if(!signal.aborted)setGroup(next);
        });
      }
      function fileInput(ref,label,focus){
        return h('input',{type:'file',ref,hidden:true,multiple:!focus,accept:focus?'.pptx':undefined,
          'aria-label':label,onChange:e=>{const files=[...e.target.files];e.target.value='';upload(files,focus)}});
      }

      function pick(configured = false) {
        if(localPlan.current?.dirty&&!window.confirm('切换目录将放弃尚未保存的本地排版，继续吗？'))return;
        if (hasUnexportedEdits) {
          setError('当前微调稿有未导出的修改。请先导出，再更换材料文件夹。');
          return;
        }
        return operate(configured ? '正在导入指定材料' : '请选择本周材料文件夹', async signal => {
          let selection;
          try { selection = await post({ action: 'pick', configured }, signal); }
          catch (reason) {
            if (signal.aborted || configured) throw reason;
            setNative(false);
            throw new Error(reason.message+' 再点「选择材料文件夹」可通过浏览器选取。');
          }
          if (signal.aborted || selection.cancelled) return;
          setGroup(selection);
          setBrief('');
          localPlan.current=null;setInitialFile(null);
          setPreview(null);

          setTranscriptions({});
          setDraftItem(null);
          setHandoff(null);
          setLayoutPageId(null);
          setChoices({});
          setGenerated(null);
          setEditDraft(null);
          setEditPageNumber(1);
          setChanges({});
          setEditedExported(false);
          setStage('materials');
          setReview(null);
          const saved = await post({ action: 'review/load', selection: selection.selection }, signal);
          if (!signal.aborted) setReview(saved.review);
        });
      }

      async function reviewAction(action, body = {}) {
        let success = false;
        await operate(['start','answer','refresh'].includes(action) ? 'AI 正在梳理本周材料' : '正在保存要点', async signal => {
          const result = await post({ action: `review/${action}`, selection: group.selection, revision: review?.revision, ...body }, signal);
          if (signal.aborted) return;
          if (action === 'handoff') {
            setHandoff(prev=>({...result.review,pages:result.review.pages.map(page=>{
              const existing=prev?.pages.find(p=>p.id===page.id);
              if(!existing)return page;
              const same=existing.images.map(v=>v.id).join(',')===page.images.map(v=>v.id).join(',');
              return {...page,title:existing.title,display:same?existing.display:undefined};
            })}));
            setChoices(previous => Object.fromEntries(result.review.pages.map(page => [page.id,
              page.layouts.some(layout => layout.id === previous[page.id]) ? previous[page.id] : page.recommended])));
            setLayoutPageId(previous => result.review.pages.some(page => page.id === previous) ? previous : result.review.pages[0].id);
            setStage('layouts');
          } else {
            setReview(result.review);
            if (['start','refresh'].includes(action)) {
              if(localPlan.current&&!localPlan.current.dirty&&!localPlan.current.saved)localPlan.current.baseline=group.files;
              setEvidence(null);
              setPreview(null);
              setStage('review');
            }
          }
          success = true;
        });
        return success;
      }

      function generateDraft() {
        if (hasUnexportedEdits) {
          setError('旧稿有未导出的修改。请先导出旧稿，再生成初稿。');
          return;
        }
        return operate('正在用课题组模板生成初稿', async signal => {
          const rasters={};
          const skipped=handoff.pages.filter(p=>p.images.length&&!choices[p.id].startsWith('figure-'));
          if(skipped.length&&!window.confirm('有 '+skipped.length+' 页选择了文字版式，图片仅作出处。确认继续吗？'))return;
          for(const p of handoff.pages)if(choices[p.id].startsWith('figure-')){
            for(const v of displayed(p))if(v.relative.toLowerCase().endsWith('.svg'))
              rasters[v.id]=await getPNG(await loadImage(group.selection,v,signal));
          }
          const blob = await post({ action: 'deck/build', selection: group.selection, revision: review.revision,
            layouts: choices, rasters, settings:pageSettings(handoff) }, signal, true);
          const check=await post({action:'studio/check',draft:await encodeDraft(blob)},signal);
          if(check.pages.length!==handoff.pages.length||handoff.pages.some((p,i)=>
            choices[p.id].startsWith('figure-')&&check.pages[i].images!==displayed(p).length))
            throw new Error('导出的图数和预览不符，已停止下载。');
          if (signal.aborted) return;
          download(blob, '组会PPT初稿.pptx');
          // Keep only the records bound to each generated page, even if the review is reordered later.
          const records = handoff.pages.map(page => page.references
            .filter(ref => ref.kind !== 'image' && ref.kind !== 'answer' && ref.kind !== 'priorAnswer' && ref.text).map(ref => ref.text));
          setGenerated({ file: blob, revision: review.revision, layouts: choices,settings:pageSettings(handoff), pageIds: handoff.pages.map(page => page.id), records });
        });
      }

      function openDraft(file, returnStage, pageIds = null, example = null) {
        if (hasUnexportedEdits && editDraft.file !== file) {
          setError('当前微调稿有未导出的修改。请先导出，再打开另一份初稿。');
          return;
        }
        return operate('正在读取 PPT 初稿', async signal => {
          if (example) {
            file = await post({ action: 'examples/read', example }, signal, true);
            if (signal.aborted) return;
          }
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的工作台 PPT 初稿。');
          if (editDraft?.file !== file) {
            const encoded = await encodeDraft(file);
            if (signal.aborted) return;
            let result;
            try {result=await post({action:'deck/inspect',draft:encoded},signal)}
            catch(e) {
              if(example||!file.name||!file.name.toLowerCase().endsWith('.pptx'))throw e;
              await append([{file,name:file.name}],signal,true);return;
            }
            if (signal.aborted) return;
            setEditDraft({ ...result, file, encoded, returnStage, pageIds, example,
              records: file === generated?.file ? generated.records : null });
            setChanges({});
            setEditedExported(false);
          }
          const selectedPage = pageIds?.indexOf(layoutPageId) ?? -1;
          setEditPageNumber(selectedPage < 0 ? 1 : selectedPage + 1);
          setStage('edit');
        });
      }

      function resumeOldDraft() {
        setEditDraft(previous => ({ ...previous, returnStage: 'layouts' }));
        setError('');
        setStage('edit');
      }

      function leaveEditor() {
        if (editDraft.returnStage === 'layouts') {
          const pageId = editDraft.pageIds?.[editPageNumber - 1];
          if (handoff?.pages.some(page => page.id === pageId)) setLayoutPageId(pageId);
        }
        setError('');
        setStage(editDraft.returnStage);
      }

      function exportEdits() {
        return operate('正在导出微调后的 PPT', async signal => {
          const blob = Object.keys(changes).length ? await post({ action: 'deck/edit', draft: editDraft.encoded, changes }, signal, true) : editDraft.imported;
          if (signal.aborted) return;
          download(blob, '组会PPT微调稿.pptx');
          setEditedExported(true);
        });
      }

      function importEvidence(file, sourcePage, targetPage, labels) {
        return operate('正在导入原生图表和数据工作簿', async signal => {
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的原稿 PPTX。');
          const source = await encodeDraft(file);
          if (signal.aborted) return;
          const merged = await post({ action: 'deck/import-evidence', draft: editDraft.encoded,
            source, sourcePage, targetPage, labels:{...labels,sourceName:file.name.slice(-96)} }, signal, true);
          return storeMergedDraft(merged, signal);
        });
      }

      async function storeMergedDraft(merged, signal, strip = false) {
        const encoded = await encodeDraft(merged);
        if (signal.aborted) return false;
        const result = await post({ action: 'deck/inspect', draft: encoded }, signal);
        if (signal.aborted) return false;
        setEditDraft({ ...editDraft, ...result, encoded, imported: merged, ...(strip && { records: null, example: null }) });
        setEditedExported(false);
        return true;
      }

      function readDiagram(file, sourcePage) {
        return operate('正在读取原稿页', async signal => {
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的原稿 PPTX。');
          const encoded = await encodeDraft(file);
          if (signal.aborted) return;
          const preview = await post({ action: 'deck/inspect-diagram', source: encoded, sourcePage }, signal);
          if (!signal.aborted) return { ...preview, encoded };
        });
      }

      function importDiagram(source, sourcePage, targetPage, region) {
        return operate('正在导入原生形状和连线', async signal => {
          const merged = await post({ action: 'deck/import-diagram', draft: editDraft.encoded,
            source, sourcePage, targetPage, region }, signal, true);
          return storeMergedDraft(merged, signal);
        });
      }

      function stripSources() {
        return operate('正在移除全稿来源', async signal => {
          const merged = await post({ action: 'deck/strip-sources', draft: editDraft.encoded }, signal, true);
          if (await storeMergedDraft(merged, signal, true)) setChanges(previous => Object.fromEntries(
            Object.entries(previous).filter(([, patch]) => Object.keys(patch.fields ?? {}).length)
              .map(([page, patch]) => [page, { fields: patch.fields }])));
        });
      }

      function openEvidence(source) {
        setEvidence(source);
        setPreview(null);
        if (!source?.file || (!source.page && source.kind !== 'image')) return;
        return operate('正在查看原材料', async signal => {
          const blob = source.kind==='image'?await loadImage(group.selection,source,signal):await post({ action: 'preview', selection: group.selection, file: source.file, page: source.page,
            version: source.version }, signal, true);
          if (!signal.aborted) setPreview(URL.createObjectURL(blob));
        });
      }

      const importActions = stage === 'materials' && h('div', { className: 'gm-actions' },
        fileInput(addPicker,'添加本地文件',false),fileInput(oldPicker,'选取上周汇报',true),
        control(group?'追加文件':'选择文件',()=>addPicker.current.click(),!!busy,group?{}:primary),
        !group&&control('沿用上周 PPT',()=>oldPicker.current.click(),!!busy),
        h('input',{ref:dirPicker,hidden:true,type:'file',multiple:true,webkitdirectory:'','aria-label':'浏览器选取目录',
          onChange:e=>{
            const list=[...e.target.files].filter(f=>!f.webkitRelativePath.split('/').some(s=>s.startsWith('.')||s.startsWith('~$')));
            e.target.value='';upload(list);
          }}),
        control(h(React.Fragment, null, glyph('folder'), '选择材料文件夹'), () => native?pick():dirPicker.current.click(), Boolean(busy),
          {className:'gm-button'}),
        predefined && !group && control('导入指定材料', () => pick(true), Boolean(busy), { className: 'gm-button gm-primary' }),
        h('input', { ref: draftPicker, type: 'file', accept: '.pptx', hidden: true, 'aria-label': '选取工作台初稿', onChange: event => {
          const chosen = event.target.files[0];
          event.target.value = '';
          if (chosen) void openDraft(chosen, 'materials');
        } }),
        control(h(React.Fragment, null, glyph('file'), '打开 PPT 初稿'), () => draftPicker.current.click(), Boolean(busy)),
        editDraft && control('继续微调', () => setStage('edit'), Boolean(busy), { className: 'gm-button gm-primary' }));

      const slide = React.useMemo(() => stage === 'edit' && !busy && editDraft
        ? slideSource(editDraft, editPageNumber, changes, paper) : null, [stage, busy, editDraft, editPageNumber, changes]);
      const view = h('main', { className: 'gm-materials', 'data-stage': stage,
        ...(stage==='materials'&&!scopeOpen&&!busy&&!exporting&&{
          onDrop:drop,onDragOver:e=>{e.preventDefault();e.currentTarget.classList.add('gm-drop-on')},
          onDragLeave:e=>e.currentTarget.classList.remove('gm-drop-on')}) },
        h('style', null, css),
        h('header', { className: 'gm-head' },
          h('div', { className: 'gm-brand' }, h('h1', { 'aria-label': 'FigMeet · 科研组会工作台' },
            brandMark(), 'FigMeet', starting && h('span', null, '科研组会工作台')),
            !starting && h('small', null, { materials: '本周材料', review: '梳理与确认要点', layouts: '选择版式', edit: '手动微调' }[stage]), chatToggle),
          starting ? h('ol', { className: 'gm-flow', 'aria-label': '制作流程' },
            ['导入材料', '确认要点', '逐页选版', '微调导出'].map((label, i) =>
              h('li', { key: label, 'aria-current': i === 0 ? 'step' : undefined }, h('b', null, i + 1), label))) :
          h('div', { className: 'gm-actions' },
            sampleHTML && control(h(React.Fragment, null, glyph('grid'), '组会样页库'), () => browse(), Boolean(busy)),
            importActions,
            stage==='materials'&&group&&control('AI 梳理本周材料',chooseScope,!!busy,primary),
            stage === 'review' && control('查看本周材料', () => { setDraftItem(null); setPreview(null); setStage('materials'); }, Boolean(busy || draftItem)),
            stage === 'review' && control('进入版式选择', () => reviewAction('handoff'), Boolean(busy || draftItem) || !review.items.some(item => item.status === 'accepted'), { className: 'gm-button gm-primary' }),
            stage === 'layouts' && control('返回导图', () => { setPreview(null); setStage('review'); }, Boolean(busy)),
            stage === 'layouts' && !draftMatches && control(generated ? '重新生成初稿' : '生成 PPT 初稿',
              generateDraft, Boolean(busy) || hasUnexportedEdits, { className: 'gm-button gm-primary' }),
            stage === 'layouts' && draftMatches &&
              control('下载初稿', () => download(generated.file, '组会PPT初稿.pptx'), Boolean(busy)),
            stage === 'layouts' && draftMatches && (!hasUnexportedEdits || !oldDraft) &&
              control('手动微调', () => openDraft(generated.file, 'layouts', generated.pageIds), Boolean(busy), { className: 'gm-button gm-primary' }),
            stage === 'edit' && control('返回', leaveEditor, Boolean(busy)),
            stage === 'edit' && control('检查与分享',checkEditor,!!busy),
            stage === 'edit' && editDraft.pages.some(page => page.citations.text || Object.keys(page.citations.styles).length) &&
              control('移除全稿来源', stripSources, Boolean(busy)),
            stage === 'edit' && control('导出可编辑 PPT', exportEdits, Boolean(busy) || !hasEdits,
              { className: 'gm-button gm-primary' }))),
        h('dialog', { className: 'gm-gallery', ref: gallery, 'aria-label': '组会样页库' },
          h('div', { className: 'gm-gallery-top' },
            control('返回工作台', () => gallery.current.close()),
            h('span', null, '仅含模拟示例。关闭窗口可保留本次选页，刷新工作台将清空。'),
            control('保存离线版', () => download(new Blob([sampleHTML], { type: 'text/html;charset=utf-8' }), 'meeting-gallery.html'))),
          opened && h('iframe', { name: 'gm-gallery', title: '模拟样页浏览与导出', ref: sampleFrame, onLoad: jumpToSample,
            sandbox: 'allow-scripts allow-downloads', referrerPolicy: 'no-referrer', srcDoc: sampleHTML })),
        h('div', { className: 'gm-notice', role: 'status' }, busy),
        error && h('p', { className: 'gm-error', role: 'alert' }, error),
        stage === 'materials' && group && (!review || review.brief) && h('details', { className: 'gm-instruction', ref: briefField },
          h('summary', null, '制稿指令', h('small', null, review ? '本次已采用' : brief.trim() ? '已填写 · 待梳理' : '选填')),
          review ? h('p', null, review.brief) : h(React.Fragment, null,
            h('textarea', { 'aria-label': '制稿指令', rows: Math.min(12, Math.max(4, brief.split('\n').length + 2)), maxLength: 4000, value: brief, disabled: Boolean(busy),
              placeholder: '粘贴核对过的指令，或直接写下这次汇报的重点、限制和需要讨论的问题。', onChange: e => setBrief(e.target.value) }),
            h('p', null, '选择范围并确认发送后，指令将随获准材料提交给模型，并保存在本次确认记录中。指令只用于筛选和组织要点。'))),
        stage === 'review' && h(ReviewMap, { review, busy, update: reviewAction, openEvidence, evidence, preview, draftItem, setDraftItem }),
        stage === 'layouts' && (generated && !draftMatches || hasUnexportedEdits && oldDraft) &&
          h('section', { className: 'gm-card gm-draft-status', 'aria-label': '初稿状态' },
            h('strong', { role: 'status' }, generated && !draftMatches ? '选版已更新，需重新生成初稿。' : '现有微调稿有未导出的修改。'),
            hasUnexportedEdits && h('p', null, '请先导出旧稿，再生成初稿。旧稿的修改保留在导出的文件中。'),
            !hasUnexportedEdits && editedExported && h('p', null, '旧稿已发起下载。确认下载完成后，可重新生成初稿。'),
            editDraft && h('div', { className: 'gm-actions' },
              control('继续微调旧稿', resumeOldDraft, Boolean(busy)),
              hasUnexportedEdits && control('导出旧稿', exportEdits, Boolean(busy), { className: 'gm-button gm-primary' }))),
        stage === 'layouts' && h(LayoutStage, { handoff, setHandoff, split: async item=>{
          if(await reviewAction('split',{item}))setStage('review');
        }, pageId: layoutPageId, setPageId: setLayoutPageId,
          choices, setChoices, selection: group.selection, busy, downloaded: draftMatches }),
        stage === 'edit' && h(DraftEditor, { paper, draft: editDraft, number: editPageNumber, setNumber: setEditPageNumber,
          changes, busy, error, onImport: importEvidence,
          onReadDiagram: readDiagram, onImportDiagram: importDiagram, setChanges: update => {
          setEditedExported(false);
          setChanges(update);
        } }),
        stage === 'edit' && editedExported && h('p', { className: 'gm-edit-caption', role: 'status' }, '微调稿已导出，请在浏览器下载列表中打开。'),
        starting && h(Start, { actions: importActions, busy, browse, html: sampleHTML, unavailable: sampleError,
          openExample: name => openDraft(null, 'materials', null, name) }),
        stage==='materials'&&group&&h(Studio,{key:group.selection,group,review,busy,error,run:operate,
          ask:()=>{setError('');setStage('review')},openScope:chooseScope,check,refresh:refreshGroup,
          manual:transcriptions,setManual:setTranscriptions,cache:localPlan,initialFile}),
        scopeOpen&&h(ScopePicker,{group,busy,close:()=>setScope(false),submit:sendScope,brief,manual:transcriptions,previous:review,error}),
        exporting&&h(ExportCheck,{result:exporting,run:operate,close:()=>setExporting(null),busy,
          onEdit:stage==='edit'?()=>setEditedExported(true):null}));
      return h(React.Fragment, null, h('div', { className: 'gm-view' }, view), pane?.(slide),
        closeLocal && h(BriefPanel, { open: localOpen, close: closeLocal,
          useDraft: stage === 'materials' && group && !review && !busy && !brief.trim() ? text => {
            setBrief(text);
            briefField.current.open = true;
            briefField.current.querySelector('textarea')?.focus();
            closeLocal();
          } : null }));
    }

    // Build a projection only for the current page. Never expose the PPTX,
    // speaker notes, file handles, paths or a report's other references.
    function slideSource(draft, number, changes, paper) {
      const page = draft.pages[number - 1];
      if (!page || page.number !== number) return null;
      const value = (entry, name) => changes[entry.number]?.fields?.[name]?.text ?? entry.fields[name]?.text ?? '';
      const heading = entry => [value(entry, 'chapter'), value(entry, 'topic')].filter(Boolean).join(' · ');
      return {
        number, count: draft.pages.length,
        title: value(page, page.picture?.sampleId ? 'chapter' : 'topic'),
        capture: () => capturePaper(paper.current, number),
        text: () => [heading(page), value(page, 'body'), ...page.labels.map(label => label.text)].filter(Boolean).join('\n'),
        outline: () => draft.pages.map(entry => entry.number + '. ' + heading(entry)).join('\n'),
        async records(signal) {
          const lines = [];
          for (const graphic of page.graphics) {
            if (graphic.kind === 'table') lines.push(graphic.rows.map(row => row.join('\t')).join('\n'));
            else for (const series of graphic.series ?? []) {
              const points = series.values.map((n, i) => (series.labels[i] ?? i + 1) + ' = ' + (n ?? '缺失'));
              lines.push([series.title, ...points].filter(Boolean).join('  '));
            }
          }
          if (draft.example) {
            const result = await post({ action: 'examples/records', example: draft.example, page: number }, signal);
            lines.push(...result.lines);
          } else if (draft.records) {
            lines.push(...(draft.records[number - 1] ?? []));
          }
          return lines.join('\n');
        },
      };
    }

    // Rasterize just the rendered slide, including unsaved text and chart
    // layers. Rebuild a passive, self-contained node tree without page chrome.
    async function capturePaper(paper, number) {
      if (!paper?.isConnected) throw new Error('请先打开需要讨论的页面。');
      const rect = paper.getBoundingClientRect();
      if (!rect.width || !rect.height) throw new Error('当前页还未显示完成，请稍后再试。');
      const props = ('display position top left right bottom width height box-sizing margin padding border border-collapse ' +
        'background-color color text-align font-family font-size font-weight line-height letter-spacing white-space ' +
        'overflow-wrap align-items justify-content flex-direction gap grid-template-rows vertical-align object-fit').split(' ');
      function freeze(node) {
        if (node.nodeType === 3) return document.createTextNode(node.textContent);
        const name = node.localName;
        if (!['article','div','button','textarea','img','canvas','table','thead','tbody','tr','th','td','span','i'].includes(name)) {
          throw new Error('当前页包含暂不支持的绘图对象，请改用文字或数据。');
        }
        const copy = document.createElement(name === 'canvas' ? 'img' : ['button','textarea'].includes(name) ? 'div' : name);
        const style = getComputedStyle(node);
        for (const key of props) copy.style.setProperty(key, style.getPropertyValue(key));
        copy.style.overflow = 'hidden';
        if (style.backgroundImage.startsWith('repeating-linear-gradient(')) copy.style.backgroundImage = style.backgroundImage;
        if (name === 'canvas') copy.src = node.toDataURL('image/png');
        else if (name === 'img') {
          if (!node.src.startsWith('data:image/png;base64,') || !node.naturalWidth) throw new Error('原图未加载，请稍后重试。');
          copy.src = node.src;
        } else if (name === 'textarea') copy.textContent = node.value;
        else for (const child of node.childNodes) copy.append(freeze(child));
        return copy;
      }
      const sheet = freeze(paper);
      const markup = new XMLSerializer().serializeToString(sheet);
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" preserveAspectRatio="none" viewBox="0 0 ' +
        rect.width + ' ' + rect.height + '"><foreignObject width="100%" height="100%">' + markup + '</foreignObject></svg>';
      const image = new Image();
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 900;
      canvas.getContext('2d').drawImage(image, 0, 0);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('截图失败，请重试。');
      return new File([blob], 'slide-' + number + '.png', { type: 'image/png' });
    }

    const shareLabels = { image: '本页截图', text: '本页文字与结论', data: '本页实验数据', outline: '整份 PPT 大纲' };

    // DSH owns the draft, including quote removal and image preview. Stage
    // browser-only images, never submit here, and roll back on a locked draft.
    function addToComposer({ sessionId, inputActions, host, limits, existing }, number, selected, parts) {
      const keys = Object.keys(shareLabels).filter(key => key !== 'image' && selected[key]);
      const content = keys.map(key => '【' + shareLabels[key] + '】\n' + parts[key].trim()).join('\n\n');
      const label = keys.length === 1 && keys[0] === 'outline' ? 'PPT 大纲' : 'PPT 第 ' + number + ' 页';
      let images = [];
      let attached = false;
      try {
        if (selected.image) {
          const file = parts.image;
          if (limits) {
            const prior = host.resolveDraftAttachments(existing).filter(item => item.kind === 'image');
            const size = prior.reduce((sum, item) => sum + item.file.size, file.size);
            if (!limits.mediaTypes.includes(file.type) || prior.length >= limits.maxImagesPerMessage ||
                file.size > limits.maxImageBytes || size > limits.maxMessageImageBytes) {
              throw new Error('图片数量或大小超过会话限制，请减少附件后再试。');
            }
          }
          images = host.createDrafts(sessionId, [file], false);
          attached = inputActions.addAttachments(images.map(item => item.id));
          if (!attached) throw new Error('当前输入框正忙，请稍后重试。');
        }
        if (content && !inputActions.insertQuote(label + '\n' + content,
          { label, title: label, body: keys.map(key => shareLabels[key]).join('、') + '\n' + content })) {
          throw new Error('无法加入当前输入框，请先结束指令或等待发送完成。');
        }
        return { number, image: images[0]?.id, quote: content && label !== 'PPT 大纲' ? label : null };
      } catch (error) {
        if (attached) for (const image of images) inputActions.removeAttachment(image.id);
        if (images.length) host.releaseDraftAttachments(images);
        throw error;
      }
    }

    function AttachmentPanel({ slide, onClose, onAdd, imagesAllowed }) {
      const [selected, setSelected] = React.useState({});
      const [parts, setParts] = React.useState({});
      const [fail, setFail] = React.useState({});
      const [notice, setNotice] = React.useState('');
      const [url, setUrl] = React.useState('');
      const pending = React.useRef(new Map());
      const first = React.useRef(null);
      React.useEffect(() => {
        first.current?.focus();
        return () => { for (const task of pending.current.values()) task.abort(); };
      }, []);
      React.useEffect(() => {
        if (!parts.image) { setUrl(''); return; }
        const preview = URL.createObjectURL(parts.image);
        setUrl(preview);
        return () => URL.revokeObjectURL(preview);
      }, [parts.image]);

      async function pick(key, checked) {
        setNotice('');
        pending.current.get(key)?.abort();
        setSelected(prev => ({ ...prev, [key]: checked }));
        setFail(prev => ({ ...prev, [key]: '' }));
        if (!checked || parts[key] !== undefined) return;
        const task = new AbortController();
        pending.current.set(key, task);
        try {
          const value = key === 'image' ? await slide.capture() : key === 'data' ? await slide.records(task.signal) : slide[key]();
          if (!task.signal.aborted) setParts(prev => ({ ...prev, [key]: value }));
        } catch (error) {
          if (!task.signal.aborted) setFail(prev => ({ ...prev, [key]: error.message || '读取失败，请取消勾选后重试。' }));
        }
      }

      const keys = Object.keys(shareLabels).filter(key => selected[key]);
      const blocked = !keys.length || keys.some(key => fail[key] || (key === 'image' ? !url : !parts[key]?.trim()));
      const summary = { image: '需支持识图的模型', text: '含未导出的修改', data: '可核对和删减', outline: slide.count + ' 页标题' };
      return h('section', { className: 'gm-share', 'aria-label': '附加内容预览',
        onKeyDown: event => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } } },
        h('div', { className: 'gm-share-head' },
          h('strong', null, '附加当前页'), h('span', null, '第 ' + slide.number + ' 页'),
          h('button', { type: 'button', onClick: onClose, 'aria-label': '取消附加', ref: first }, '×')),
        h('div', { className: 'gm-share-scroll' },
          h('div', { className: 'gm-share-options' }, Object.entries(shareLabels).map(([key, label]) => {
            const unavailable = key === 'image' && !imagesAllowed;
            return h('label', { key, 'data-on': !!selected[key] },
              h('input', { type: 'checkbox', checked: !!selected[key], 'aria-label': label, disabled: unavailable,
                onChange: e => pick(key, e.target.checked) }), label,
              h('small', null, unavailable ? '会话暂不支持截图' : summary[key]));
          })),
          !keys.length && h('p', { className: 'gm-share-help' }, '勾选需要讨论的内容，在这里预览。'),
          keys.length > 0 && h('h3', null, '附加预览'),
          keys.map(key => h('div', { key, className: 'gm-share-preview' },
            fail[key] ? h('p', { role: 'alert' }, fail[key]) :
            (key === 'image' ? !url : parts[key] === undefined) ? h('p', { role: 'status' }, '正在准备' + shareLabels[key] + '…') :
            key === 'image' ? h('img', { src: url, alt: '第 ' + slide.number + ' 页截图预览' }) :
            h(React.Fragment, null, h('strong', null, shareLabels[key]),
              key === 'data' ? h('textarea', { 'aria-label': '核对实验数据', value: parts.data, rows: 5,
                placeholder: '没有关联的原始记录。可粘贴核对过的数据，或取消勾选。',
                onChange: e => { const data = e.target.value; setParts(prev => ({ ...prev, data })); } }) :
              h('div', { className: 'gm-share-copy' }, parts[key] || '没有可附加的文字。'))))),
        h('div', { className: 'gm-share-footer' },
          notice && h('p', { role: 'alert' }, notice),
          h('span', null, '仅加入草稿，确认后再发送。'),
          h('button', { type: 'button', disabled: blocked, onClick: () => {
            try { onAdd(selected, parts); onClose(); }
            catch (error) { setNotice(error.message); }
          } }, '加入输入框')));
    }

    // Insert just the native command. Replacing the draft would destroy quotes
    // and file references. DSH invokes it only when the user submits the message.
    function BriefCommand({ inputActions, useInput, locked }) {
      const draft = useInput(state => state.draft || '');
      const [failure, setFailure] = React.useState('');
      const rest = draft.slice(briefCommand.length);
      const prefix = draft.startsWith(briefCommand) && (!rest || /^\s/u.test(rest))
        ? briefCommand + (rest.startsWith(' ') ? ' ' : '') : '';
      const conflict = !prefix && draft.trimStart().startsWith('/');
      function toggle() {
        const { draftRev } = inputActions.captureInsertion();
        const changed = inputActions.insertText(prefix ? '' : briefCommand + ' ',
          { start: 0, end: prefix?.length ?? 0, draftRev });
        setFailure(changed ? '' : '草稿正在更新，请稍后再试。');
        if (changed) inputActions.focus?.();
      }
      return h(React.Fragment, null,
        h('button', { type: 'button', className: 'gm-attach-button', disabled: locked || conflict,
          title: conflict ? '请先处理输入框中的其他命令' : '把零散想法整理成制稿指令',
          'aria-pressed': !!prefix, 'aria-label': '梳理需求', onClick: toggle },
          h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
            strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
            h('path', { d: 'M5 3h14v14H9l-4 4z M9 8h6m-6 4h4' })), prefix ? '取消梳理' : '梳理需求'),
        failure && h('span', { role: 'alert' }, failure),
        prefix && h('span', { className: 'gm-hint', role: 'status' }, '写下想法再发送，也可以说「先出指令」。'));
    }

    function AttachCurrent({ slide, sessionId, inputActions, useAccess, useInput, useSession, useProjection, getHost }) {
      const [preview, setPreview] = React.useState(null);
      const [staged, setStaged] = React.useState([]);
      // Page changes must never mutate a draft the user already approved.
      // Only observe markers we placed in this session's current composer.
      const activePages = useInput(state => staged.filter(item =>
        (item.image && state.attachmentIds.includes(item.image)) || (item.quote && state.draft.includes(item.quote)))
        .map(item => item.number).join(','));
      React.useEffect(() => { setPreview(null); }, [slide]);
      React.useEffect(() => {
        setStaged(entries => {
          const keep = entries.filter(item => activePages.split(',').includes(String(item.number)));
          return keep.length === entries.length ? entries : keep;
        });
      }, [activePages]);
      const prompt = useAccess('session/prompt');
      const upload = useAccess('fileUploads/upload');
      const available = useSession(state => !state.removed && (!state.subagent || state.subagent.address.mode === 'continuable'));
      const phase = useInput(state => state.phase);
      const existing = useInput(state => state.attachmentIds);
      const limits = useProjection?.('imageLimits');
      const host = getHost?.();
      const button = React.useRef(null);
      const blocked = phase !== 'plain';
      if (prompt === false || !available) return null;
      const canGuide = !!inputActions.insertText && !!inputActions.captureInsertion;
      if (!canGuide && !slide) return null;
      const imagesAllowed = upload !== false && !!host?.createDrafts && !!host?.releaseDraftAttachments &&
        !!host?.resolveDraftAttachments && !!inputActions.addAttachments && !!inputActions.removeAttachment;
      function close() { setPreview(null); button.current?.focus(); }
      return h('div', { className: 'gm-attach' },
        canGuide && h(BriefCommand, { inputActions, useInput, locked: blocked }),
        slide && h('button', { ref: button, type: 'button', className: 'gm-attach-button', disabled: blocked,
          'aria-expanded': preview === slide, onClick: () => setPreview(slide) },
          h('svg', { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
            strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': true },
            h('path', { d: 'M20 11 11 20a6 6 0 0 1-8-9l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 1 1-3-3l8-8' })), '附加当前页'),
        slide && h('span', { role: 'status', 'data-different': !!activePages && activePages !== String(slide.number) },
          activePages ? '草稿已附第 ' + activePages.replaceAll(',', '、') + ' 页' : '第 ' + slide.number + ' 页 · ' + slide.title),
        slide && preview === slide && h(AttachmentPanel, { slide, onClose: close, imagesAllowed, onAdd: (selected, parts) => {
          if (blocked || (selected.image && !imagesAllowed)) throw new Error('当前会话暂时无法接收附件。');
          const marker = addToComposer({ sessionId, inputActions, host, limits, existing }, slide.number, selected, parts);
          if (marker.image || marker.quote) setStaged(entries => [...entries.filter(item => item.number !== marker.number), marker]);
        } }));
    }

    // Both surfaces use DSH's selected session and composer. No transcript is copied or submitted here.
    function ChatView({ renderSlot }) {
      return renderSlot('conversation.session', { view: 'chat' });
    }

    function ChatTitle({ sessionId, useSessions }) {
      const title = useSessions(state => state.byId[sessionId]?.displayTitle);
      return h('strong', null, title || '当前对话');
    }

    function SessionChat(props) {
      const { sessionId, useSessions, renderFactorySlot, part, open, toggle, slide } = props;
      if (!sessionId || !useSessions || !renderFactorySlot) return null;
      if (part === 'toggle') return h('button', {
        className: 'gm-button gm-chat-toggle', type: 'button', onClick: toggle,
        'aria-expanded': open, 'aria-label': '当前对话', title: '继续当前 DSH 会话',
      }, open ? '收起对话' : '当前对话');
      return h('aside', { className: 'gm-chat', 'aria-label': '当前 DSH 对话' },
        h('div', { className: 'gm-chat-heading' }, h(ChatTitle, { sessionId, useSessions }),
          h('button', { type: 'button', 'aria-label': '收起对话', onClick: toggle }, '×')),
        h('div', { className: 'gm-chat-body' },
          renderFactorySlot('conversation.content', { variant: 'embedded', phase: 'active', hero: false }, {
            slots: { views: ChatView }, fallback: h('p', null, '当前版本请从 DSH 侧栏打开原对话。'),
          })),
        props.inputActions?.insertQuote && props.useSession && props.useInput && props.useAccess &&
          h(AttachCurrent, { ...props, key: sessionId }));
    }

    function Workbench({ renderSlot }) {
      const [panel, setPanel] = React.useState('');
      const open = panel === 'chat';
      const local = panel === 'brief';
      const chat = (part, slide) => renderSlot?.('gm.current-session', {
        part, slide, open, toggle: () => setPanel(open ? '' : 'chat'),
      });
      return h('div', { className: 'gm-layout' },
        h(Materials, {
          pane: open ? slide => chat('pane', slide) : null,
          localOpen: local, closeLocal: () => setPanel(''),
          chatToggle: h(React.Fragment, null,
            control(local ? '收起梳理' : '梳理需求', () => setPanel(local ? '' : 'brief'), false,
              { className: 'gm-button gm-chat-toggle', 'aria-expanded': local }),
            chat('toggle')),
        }));
    }

    const icon = () => brandMark(true);
    return {
      inject: ['slots'],
      apply(ctx) {
        if (ctx.slots.inject && ctx.effect) {
          ctx.slots.register({ name: 'main', key: id,
            children: { 'gm.current-session': { kind: 'single', scope: 'session-maybe' } },
          }, Workbench);
          ctx.effect(() => ctx.slots.inject('gm.current-session', () =>
            ctx.slots.register({ name: 'gm.current-session' }, props =>
              h(SessionChat, { ...props, getHost: () => ctx.get?.('conversation') }))));
        } else {
          ctx.slots.register({ name: 'main', key: id }, () => h(Workbench));
        }
        ctx.slots.register({ name: 'sidebar.panellist', id, order: 50, label: 'FigMeet · 组会 PPT' }, icon);
      },
    };
  },
});
