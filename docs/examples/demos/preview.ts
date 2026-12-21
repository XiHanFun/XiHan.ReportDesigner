/*
 * Copyright (c) 2021-Present XiHanFun and contributors.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 */

// 整页预览（/preview）里的设计器：打开一块销售看板，画布按示例数据显示，可以直接拖字段、加图表、改属性。页面没有接后端，修改不保存。

import { defineReportDesigner } from '@xihan-report/designer'
import { createExpressionEngine } from '@xihan-ui/expression'
import { rows, schema } from '../reports/dashboard.ts'
import '@xihan-ui/styles/index.css'
import '@xihan-ui/designer-shell/style.css'
import '@xihan-report/runtime/style.css'
import '@xihan-report/designer/style.css'

defineReportDesigner()

export function mount(host: HTMLElement): () => void {
  const designer = document.createElement('xh-report-designer')
  designer.expressionEngine = createExpressionEngine()
  designer.dataProvider = async () => ({ kind: 'rows', rows })
  designer.schema = schema
  // 设置不存盘，每次打开都是第一次：新手引导从「帮助」菜单开始
  designer.autoTour = false
  // 与文档页上的设计器各用一个草稿键，打开自动保存时草稿不串
  designer.draftKey = 'docs-preview'

  // slot="menubar-center" 的标题在菜单栏正中，slot="status-end" 的说明在状态栏右端
  const title = document.createElement('span')
  title.slot = 'menubar-center'
  title.textContent = '销售看板'
  const status = document.createElement('span')
  status.slot = 'status-end'
  status.textContent = '在线预览，修改不会保存'
  designer.append(title, status)

  host.append(designer)
  return () => host.replaceChildren()
}
