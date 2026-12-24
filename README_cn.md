<div align="center">

<h1>XiHan.ReportDesigner</h1>

<h3>框架无关的可视化报表设计器</h3>

<p>
  <a href="https://github.com/XiHanFun/XiHan.ReportDesigner/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/XiHanFun/XiHan.ReportDesigner/ci.yml?branch=dev&style=flat-square&label=CI" /></a>
  <a href="https://www.npmjs.com/package/@xihan-report/designer"><img alt="npm" src="https://img.shields.io/npm/v/@xihan-report/designer?style=flat-square&logo=npm&logoColor=white&color=cb3837" /></a>
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/github/license/XiHanFun/XiHan.ReportDesigner?style=flat-square&color=green" /></a>
  <a href="https://github.com/XiHanFun/XiHan.ReportDesigner/stargazers"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/XiHanFun/XiHan.ReportDesigner?style=flat-square&logo=github&label=Stars&color=1f6feb" /></a>
  <a href="https://gitee.com/XiHanFun/XiHan.ReportDesigner"><img alt="Gitee Stars" src="https://gitee.com/XiHanFun/XiHan.ReportDesigner/badge/star.svg" /></a>
  <a href="https://gitcode.com/XiHanFun/XiHan.ReportDesigner"><img alt="GitCode Stars" src="https://gitcode.com/XiHanFun/XiHan.ReportDesigner/star/badge.svg" /></a>
</p>

<p>
  <a href="https://report.docs.xihanfun.com"><b>文档</b></a> ·
  <a href="#快速开始"><b>快速开始</b></a> ·
  <a href="https://report.docs.xihanfun.com/changelog"><b>更新日志</b></a>
</p>

<p><a href="./README.md">English</a> | <b>简体中文</b></p>

</div>

XiHan.ReportDesigner 基于 Web Components，Vue、React、Angular、原生 HTML 都能直接用。拖拽设计明细表、交叉表和看板，内置多类图表，支持图表联动、表格下钻，可导出 Excel（xlsx）。数据由业务方通过回调提供，组件不发网络请求，零第三方依赖。属曦寒懿（XiHanFun）开源生态。

## 特性

| 特性 | 说明 |
| --- | --- |
| 框架无关 | 原生 Web Components，适用于 Vue、React、Angular 与无框架页面 |
| 零第三方依赖 | 运行时不引入第三方包 |
| 模板即数据 | 模板为 JSON，不含也不执行代码 |
| 数据自主 | 组件不发网络请求，数据、存储与权限经回调交由使用方 |
| 报表与看板 | 明细、透视与看板查看，支持导出 xlsx |

## 快速开始

```bash
pnpm add @xihan-report/core @xihan-report/runtime @xihan-ui/styles
```

```ts
import { defineReportViewer } from '@xihan-report/runtime'
import '@xihan-ui/styles/index.css'
import '@xihan-report/runtime/style.css'

defineReportViewer()

const viewer = document.createElement('xh-report-viewer')
viewer.dataProvider = dataProvider
viewer.schema = schema
document.body.append(viewer)
```

报表定义与取数回调的写法见[快速开始](https://report.docs.xihanfun.com/quickstart)。

## 包结构

| 包 | 说明 |
| --- | --- |
| `@xihan-report/core` | 模型层：报表 schema、数据集描述、计算与编辑命令，不依赖 DOM |
| `@xihan-report/runtime` | 运行时：报表与看板查看，`/xlsx` 子入口导出 |
| `@xihan-report/designer` | 设计器：可视化报表设计 |

依赖方向为 `designer → runtime → core`，业务页面仅需 `runtime`。

## 本地开发

需 Node.js 24+ 与 pnpm 11+。先构建各包，再启动文档站，在 `http://localhost:5173/preview` 预览设计器。

```bash
cd report
pnpm install
pnpm build
cd ../docs
pnpm install
pnpm dev
```

## 生态

| 项目 | 说明 |
| --- | --- |
| [XiHan.Framework](https://github.com/XiHanFun/XiHan.Framework) | 基于 .NET 的微内核开发框架 |
| [XiHan.UI](https://github.com/XiHanFun/XiHan.UI) | 框架无关的 Headless UI 组件库 |
| [XiHan.BasicApp](https://github.com/XiHanFun/XiHan.BasicApp) | 基于 .NET + Vue 的超高颜值通用中后台开发框架 |
| [XiHan.FlowDesigner](https://github.com/XiHanFun/XiHan.FlowDesigner) | 框架无关的可视化流程设计器 |
| [XiHan.FormDesigner](https://github.com/XiHanFun/XiHan.FormDesigner) | 框架无关的可视化表单设计器 |
| [XiHan.PrintDesigner](https://github.com/XiHanFun/XiHan.PrintDesigner) | 框架无关的可视化打印设计器 |

## 文档

[查看器](https://report.docs.xihanfun.com/guide/viewer) · [设计器](https://report.docs.xihanfun.com/guide/designer) · [看板](https://report.docs.xihanfun.com/guide/dashboard) · [更新日志](https://report.docs.xihanfun.com/changelog)

## 参与

欢迎提交 [Issue](https://github.com/XiHanFun/XiHan.ReportDesigner/issues) 与 Pull Request，提交遵循 Conventional Commits，改动须通过 CI 门禁。交流：QQ 群 [749791256](https://qm.qq.com/q/VS40ld0zKs)。支持项目：[赞助页](https://docs.xihanfun.com/cosmos/sponsor)。

## 许可证

[MIT](./LICENSE) © 2021-Present XiHanFun and contributors。XiHan.ReportDesigner 的名称、界面视觉设计与原创视觉表达归作者所有。
