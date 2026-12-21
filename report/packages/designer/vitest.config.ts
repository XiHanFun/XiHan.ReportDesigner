import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // 浏览器用例要真实 Chromium，由 vitest.browser.config.ts 跑
    exclude: [...configDefaults.exclude, 'tests/browser/**'],
    // 单条用例的超时上限，约为本机最慢一条的十倍
    testTimeout: 45_000,
  },
})
