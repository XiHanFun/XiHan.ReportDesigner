import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

// 浏览器用例：真实 Chromium。焦点跟着鼠标走、拖放按真实布局命中，jsdom 演不出来。
// 与 vitest.config.ts 的 jsdom 单测各跑各的目录
export default defineConfig({
  test: {
    name: 'report-designer-browser',
    include: ['tests/browser/**/*.spec.ts'],
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true,
      screenshotFailures: false,
      // 外框按宽度换布局，视口固定才能让左右两栏与画布都在
      viewport: { width: 1280, height: 800 },
    },
  },
})
