---
name: xihan-report-changelog-collect
description: 收集 XiHan.ReportDesigner 两个版本或引用之间使用者能感知的变化、核对变更集或更新文档站 docs/changelog.md 时使用。适用于“更新日志”“changelog”“这版改了什么”“补变更集”；不提升版本、不消费变更集，也不发布。
---

# XiHan.ReportDesigner 更新日志整理

## 事实源

- 用户给的起止标签或提交；没给终点用当前 HEAD，没给起点时先提出最近的 `v*` 标签（`git describe --tags --abbrev=0 --match "v*"`）请用户确认。
- `git log <from>..<to>`、实际 diff、`report/.changeset/*.md`。预发布期间已消费的变更集名记在 `report/.changeset/pre.json` 的 `changesets` 里，文件还留在目录中，不要当成新的再收一遍。
- 三个包的 `CHANGELOG.md`（`report/packages/{core,runtime,designer}/`）与 `docs/changelog.md` 现有的分类与写法。

## 收录规则

- 只收使用者能感知的变化：公开 API、`<xh-report-viewer>` 与 `<xh-report-designer>` 的属性 / 事件 / 方法、报表定义结构、计算结果、导出的文件、扩展点、样式外观、语言包文案与问题码。
- CI、测试、文档站、playground、构建与发版脚本、README 不收，除非改变了发出去的产物或用法。
- 只在开发分支上出现过的写法、没有使用者会直接用到的导出不收。
- 每条写使用者得到什么、要做什么，不写「改了某个函数」；包名、元素名、属性与事件用反引号。官方平实口径，不写营销语。
- 同一变化跨 core、runtime、designer 的合成一条。
- 三个包锁步同版，`docs/changelog.md` 一版一节，不按包分开写。

## 写法

读者是宿主应用的开发者，只写他们得到什么、要改什么，简明扼要。

- 每版一节 `## v<版本>（YYYY-MM-DD）`，日期写计划发布的那天。依次写：一两句概述（条目少的版本不写）、升级须知、改名对照、条目。
- 条目以加粗的类别开头，按 **新增 / 调整 / 优化 / 修复 / 移除** 的顺序排列，不穿插；类别后面先写包名、元素名或视图、图表的名字。
- 一条只写一个结果，一行写完，尽量不超过 80 个字（末尾的链接不计）；同一个包或元素的几处小修复合并成一条。
- 不写原因、实现过程和「此前怎样、现在怎样」的长对比，不复制变更集正文。性能只给前后两个数字。
- 「升级须知」用 `::: warning 升级须知`，只放要动手的事，每条写「改了什么 + 怎么改」，给出旧写法与新写法；报表定义结构变了写明存量定义怎么读进来，`@xihan-ui/*` 的 peer 范围变了写明宿主要一起升。没有要动手的事就不写这一栏，已写进须知的变化不在条目里重复。
- 成批改名（约 10 处以上）放进 `::: details 改名对照` 的表格，按旧名、新名两列列出，更细的指向各包 CHANGELOG。
- 提示块不互相嵌套：GitHub Release 的说明由 `report/scripts/release/release-notes.mjs` 从这一节转出，只认一层。
- 需要读文档才会用的新能力，条目末尾附站内相对链接，如 `（见[导出](./guide/export)）`，转成 Release 说明时会换成完整地址。

变更集是逐笔的发布输入，`docs/changelog.md` 是版本级摘要，两者互相核对：使用者能感知的改动没有附变更集的，列出来请用户决定补不补，级别按 `report/.changeset/README.md`。本技能不跑 `VersionUpgrade` 或 `changeset version`，不删变更集，不改版本号；定版本见 `xihan-report-version-release`。
