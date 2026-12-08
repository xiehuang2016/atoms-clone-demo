import { access, copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(projectRoot, 'dist')
const indexPath = path.join(distDir, 'index.html')
const fallbackPath = path.join(distDir, '404.html')
const noJekyllPath = path.join(distDir, '.nojekyll')

try {
  await access(indexPath)
  await copyFile(indexPath, fallbackPath)
  await writeFile(noJekyllPath, '')
  console.log('Pages bundle prepared: dist/404.html and dist/.nojekyll')
} catch (error) {
  console.error('Unable to prepare the Pages bundle. Run `pnpm build` first.')
  console.error(error)
  process.exitCode = 1
}
