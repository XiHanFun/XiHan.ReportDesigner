#!/usr/bin/env node
// 检查提交信息是否只有一行标题、说明不超过 40 个字（按 Unicode 字符计，末尾的 ADR 注不计）、不用「：」「；」展开；不合规时列出问题并以 1 退出。
// 用法：node check-msg.mjs [消息文件]；不给文件时读标准输入。

import { readFileSync } from 'node:fs'
import process from 'node:process'

const LIMIT = 40
const lines = readFileSync(process.argv[2] ?? 0, 'utf8')
  .split(/\r?\n/)
  .filter(line => !line.startsWith('#'))
while (lines.length > 0 && lines.at(-1).trim() === '')
  lines.pop()

const problems = []
if (lines.length === 0)
  problems.push('消息为空')
else {
  if (lines.slice(1).some(line => line.trim() !== ''))
    problems.push('只写一行标题，不写正文')

  const match = /^[a-z]+(\([^)]+\))?!?: (\S.*)$/.exec(lines[0])
  if (!match)
    problems.push('标题不是 <type>(<scope>): <中文说明> 的形式')
  else {
    const description = match[2].replace(/（ADR-\d+(、ADR-\d+)*）$/, '')
    const length = [...description].length
    if (length > LIMIT)
      problems.push(`说明 ${length} 个字，超过 ${LIMIT}`)
    if (/[：；]/.test(description))
      problems.push('说明里不要用「：」「；」往下展开')
  }
}

for (const problem of problems)
  console.error(problem)

process.exit(problems.length > 0 ? 1 : 0)
