/*
 * Copyright (c) 2021-Present XiHanFun and contributors.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 */

// 焦点与快捷键（真实 Chromium）：鼠标按下时焦点跟着走，按钮变得不可用时浏览器要不要把焦点收走，jsdom 都演不出来。

import type { DashboardView, ReportDocument } from '@xihan-report/core'
import type { XhReportDesigner } from '../../src'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineReportDesigner } from '../../src'
import { panelTab } from '../helpers'
import '@xihan-ui/styles/index.css'
import '@xihan-ui/designer-shell/style.css'
import '@xihan-report/runtime/style.css'
import '../../style.css'

defineReportDesigner()

const board: ReportDocument = {
  schemaVersion: 1,
  id: 'board',
  datasets: [{ id: 'sales', fields: [{ name: 'region', type: 'string' }, { name: 'amount', type: 'number' }] }],
  body: {
    type: 'dashboard',
    grid: { columns: 12, rowHeight: 40 },
    cards: [{
      id: 'total',
      kind: 'metric',
      title: '合计',
      layout: { x: 0, y: 0, w: 4, h: 3 },
      dataset: 'sales',
      query: { dimensions: [], measures: [{ id: 'amount', aggregate: 'sum', field: 'amount' }] },
      metric: { value: 'amount' },
    }],
  },
}

beforeEach(() => {
  document.body.style.cssText = 'margin:0;block-size:100vh'
})

afterEach(() => {
  document.body.replaceChildren()
})

/** 挂上设计器，等外框排好、画布有了大小。 */
async function open(setup?: (designer: XhReportDesigner) => void): Promise<XhReportDesigner> {
  const designer = document.createElement('xh-report-designer')
  designer.autoTour = false
  designer.style.blockSize = '100%'
  setup?.(designer)
  designer.schema = board
  document.body.append(designer)
  await designer.updateComplete
  await vi.waitFor(() => expect(canvas(designer).clientWidth).toBeGreaterThan(300))
  return designer
}

/** 画布：能停焦点的滚动区。 */
function canvas(designer: XhReportDesigner): HTMLElement {
  return designer.querySelector<HTMLElement>('[data-part="scroller"]')!
}

/** 把左栏翻到一块面板。选项卡可能被收进行尾的「更多」，这里不经鼠标直接点它。 */
async function show(designer: XhReportDesigner, panel: string): Promise<void> {
  panelTab(designer, panel)!.click()
  await settle(designer)
}

/** 物料面板里的一条。 */
function item(designer: XhReportDesigner, id: string): HTMLElement {
  return designer.querySelector<HTMLElement>(`[data-part="palette"] button[data-part="item"][data-id="${id}"]`)!
}

/** 工具栏上的一条命令。 */
function command(designer: XhReportDesigner, id: string): HTMLButtonElement {
  return designer.querySelector<HTMLButtonElement>(`[data-part="command-bar"] button[value="${id}"]`)!
}

/** 看板上的卡片。 */
function cards(designer: XhReportDesigner): DashboardView['cards'] {
  return (designer.schema!.body as DashboardView).cards
}

/** 记下设计器派发 save 的次数。 */
function saves(designer: XhReportDesigner): () => number {
  let count = 0
  designer.addEventListener('save', () => {
    count += 1
  })
  return () => count
}

/** 设计器更新后再等两帧：按钮刚变得可用时，工具栏下一轮才认它是焦点位，真人的手没有这么快。 */
async function settle(designer: XhReportDesigner): Promise<void> {
  await designer.updateComplete
  for (let frame = 0; frame < 2; frame++)
    await new Promise(resolve => window.requestAnimationFrame(resolve))
}

/** 给那张卡片创建几个副本，等工具栏读到撤销、重做的可用状态。 */
async function duplicate(designer: XhReportDesigner, count: number): Promise<void> {
  for (let index = 0; index < count; index++) {
    designer.select({ cards: ['total'] })
    designer.duplicate()
  }
  await settle(designer)
}

describe('画布的焦点', () => {
  it('从物料面板拖进卡片后焦点交给画布，Ctrl+Z 直接撤销，不用先点一下画布', async () => {
    const designer = await open()
    await show(designer, 'palette')
    await userEvent.dragAndDrop(item(designer, 'metric'), canvas(designer), { targetPosition: { x: 300, y: 300 } })
    await settle(designer)
    expect(cards(designer)).toHaveLength(2)
    expect(document.activeElement).toBe(canvas(designer))

    await userEvent.keyboard('{Control>}z{/Control}')
    expect(cards(designer)).toHaveLength(1)
  })

  it('物料来源的条目放下后焦点也交给画布', async () => {
    const insert = vi.fn()
    const designer = await open((element) => {
      element.extensions = [{ id: 'stock', paletteSources: [{ id: 'mine', groups: () => [{ id: 'mine', label: '我的物料', items: [{ id: 'saved', label: '存下的卡片' }] }], insert }] }]
    })
    await show(designer, 'palette')
    const source = await vi.waitFor(() => {
      const found = item(designer, 'saved')
      expect(found).not.toBeNull()
      return found
    })
    await userEvent.dragAndDrop(source, canvas(designer), { targetPosition: { x: 300, y: 300 } })
    expect(insert).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(canvas(designer))
  })

  it('字段拖到卡片上之后焦点也交给画布', async () => {
    const designer = await open()
    await show(designer, 'datasets')
    const field = await vi.waitFor(() => {
      const found = Array.from(designer.querySelectorAll<HTMLElement>('[data-part="dataset-tree"] [data-xh-part="item"]')).find(element => element.textContent!.includes('region'))
      expect(found?.checkVisibility()).toBe(true)
      return found!
    })
    const before = JSON.stringify(designer.schema)
    await userEvent.dragAndDrop(field, designer.querySelector('[data-part="card"][data-card="total"]')!)
    await settle(designer)
    expect(JSON.stringify(designer.schema)).not.toBe(before)
    expect(document.activeElement).toBe(canvas(designer))

    await userEvent.keyboard('{Control>}z{/Control}')
    expect(JSON.stringify(designer.schema)).toBe(before)
  })
})

describe('焦点停在工具栏时的快捷键', () => {
  it('点过撤销、重做之后，Ctrl+S 照样保存', async () => {
    const designer = await open()
    const saved = saves(designer)
    await duplicate(designer, 3)

    await userEvent.click(command(designer, 'undo'))
    await userEvent.keyboard('{Control>}s{/Control}')
    expect(saved()).toBe(1)

    await userEvent.click(command(designer, 'undo'))
    await userEvent.click(command(designer, 'redo'))
    await userEvent.keyboard('{Control>}s{/Control}')
    expect(saved()).toBe(2)
  })

  it('键盘操作工具栏时焦点不被抢走，方向键接着走', async () => {
    const designer = await open()
    const saved = saves(designer)
    await duplicate(designer, 2)

    command(designer, 'undo').focus()
    await userEvent.keyboard('{Enter}')
    expect(cards(designer)).toHaveLength(2)
    expect(document.activeElement).toBe(command(designer, 'undo'))

    await userEvent.keyboard('{Control>}s{/Control}')
    expect(saved()).toBe(1)
    expect(document.activeElement).toBe(command(designer, 'undo'))

    await settle(designer)
    await userEvent.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(command(designer, 'redo'))
  })

  it('不带 Ctrl 的键留给工具栏，画布上选中的卡片不动', async () => {
    const designer = await open()
    designer.select({ cards: ['total'] })
    await settle(designer)
    command(designer, 'zoom-in').focus()
    await userEvent.keyboard('{Delete}{Backspace}')
    expect(cards(designer)).toHaveLength(1)
  })

  it('在输入框里按 Ctrl+Z 是输入框自己的撤销，报表不动', async () => {
    const designer = await open()
    await duplicate(designer, 1)
    await show(designer, 'palette')
    const search = designer.querySelector<HTMLInputElement>('[data-part="palette"] input')!
    await userEvent.click(search)
    await userEvent.keyboard('a')
    expect(search.value).toBe('a')
    await userEvent.keyboard('{Control>}z{/Control}')
    expect(search.value).toBe('')
    expect(cards(designer)).toHaveLength(2)
  })
})
