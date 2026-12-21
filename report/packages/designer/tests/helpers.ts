/*
 * Copyright (c) 2021-Present XiHanFun and contributors.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 */

import type { XhReportDesigner } from '../src'

/** 一块面板在它那一栏里的选项卡。 */
export function panelTab(designer: Element, panel: string): HTMLElement | null {
  return designer.querySelector<HTMLElement>(`[data-part="dock"] [data-xh-part="trigger"][value="${panel}"]`)
}

/** 停在一栏里的面板的一颗操作钮：排在选项卡行右侧，part 是它的 data-part。 */
export function panelTool(designer: Element, panel: string, part: string): HTMLElement | null {
  return designer.querySelector<HTMLElement>(`[data-part="tab-tools"][data-panel="${panel}"] [data-part="${part}"]`)
}

/** 从面板「更多」菜单里隐藏它。 */
export async function hidePanel(designer: XhReportDesigner, panel: string): Promise<void> {
  const frame = designer.querySelector<HTMLElement & { updateComplete: Promise<unknown> }>('xh-designer-frame')!
  await frame.updateComplete
  const trigger = panelTool(designer, panel, 'panel-menu-trigger')!
  trigger.click()
  await frame.updateComplete
  const menu = Array.from(designer.querySelectorAll<HTMLElement & { anchor?: Element | null }>('[data-part="menus"] > xh-menu')).find(item => item.anchor === trigger)!
  menu.dispatchEvent(new CustomEvent('item-select', { detail: { value: 'hide' }, bubbles: true }))
  await designer.updateComplete
  await frame.updateComplete
}

/** 工具栏上的按钮此刻不可用：外壳写 aria-disabled，按钮照样能停焦点。 */
export function isDisabled(button: Element): boolean {
  return button.getAttribute('aria-disabled') === 'true'
}
