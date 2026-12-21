---
'@xihan-report/designer': patch
---

**修复** 新手引导自动开始的时机：设计器放在还没有尺寸的容器里时不再提前开始，等显示出来才开始；从藏着到显示出来、引导自动开始时，页面不再报 `ResizeObserver loop completed with undelivered notifications`。
