import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const output = 'src/styles/theme.css'
const cli = fileURLToPath(import.meta.resolve('@google/design.md'))
const css = execFileSync(process.execPath, [cli, 'export', '--format', 'css-tailwind', 'DESIGN.md'], {
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'inherit'],
}).replaceAll('\r\n', '\n')

if (process.argv[2] === '--write') {
  writeFileSync(output, css)
} else if (readFileSync(output, 'utf8').replaceAll('\r\n', '\n') !== css) {
  console.error(`${output} 与 DESIGN.md 不一致，请运行 npm run design:export。`)
  process.exitCode = 1
}
