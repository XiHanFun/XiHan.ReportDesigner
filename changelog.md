来源：https://report.docs.xihanfun.com/changelog

# 更新日志

只记录使用者能感知的变更，按 **新增 / 调整 / 优化 / 修复 / 移除** 排列，要动手的事写在各版的「升级须知」里。`@xihan-report/core`、`@xihan-report/runtime`、`@xihan-report/designer` 总是同一个版本号一起发布，逐包的完整记录见仓库里各包的 `CHANGELOG.md`。

## v1.1.0（2026-12-01）

::: warning 升级须知
- `@xihan-ui/*` 的 peer 范围改为 `^6.0.1`，宿主要把 XiHan.UI 一起升到 6.0；自己用到 UI 的代码先运行 `npx -y @xihan-ui/cli migrate 5 6`，没改到的按 [UI 6.0 的升级须知](https://ui.docs.xihanfun.com/changelog#v6-0-0-2026-12-01)处理
:::

- **调整** 外观随 XiHan.UI 6.0 变化：树展开收起、列表增删换位有了过渡，多选树与列表改为行首勾选框，弹层从锚点一侧放大，面板关闭钮的叉缩到 12px

## v1.0.0（2026-11-08）

首个正式版，以原生 Web Components 交付，不绑定前端框架，需要 XiHan.UI 5.4.0 及以上。报表定义是纯 JSON，取数后在浏览器里算出明细表、分组报表、交叉表与看板。

- **新增** `@xihan-report/core`：报表定义的结构、校验、撤销重做与计算，纯 TypeScript，不依赖 DOM（见[报表结构](./guide/structure)）
- **新增** `@xihan-report/runtime`：`<xh-report-viewer>` 按取数回调显示报表，带参数栏、卡片联动与表格下钻（见[查看器](./guide/viewer)）
- **新增** `<xh-report-viewer>` 的 `export('xlsx')`：把当前结果导出成 Excel（见[导出](./guide/export)）
- **新增** `@xihan-report/designer`：`<xh-report-designer>` 可视化设计器，能从 JSON 样例或 Schema 导入字段（见[设计器](./guide/designer)）
- **新增** 扩展点 `extensions`：登记卡片与视图种类、导出器、取数中间件、命令与面板（见[扩展](./guide/extensions)）
- **新增** 界面语言包：与 XiHan.UI 内建语言一一对应（见[界面文字](./guide/viewer#界面文字)）
