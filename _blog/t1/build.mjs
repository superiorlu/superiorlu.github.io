import { buildSync } from 'esbuild'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { ASSETS, PREVIEWS } from './media.mjs'

const require = createRequire(import.meta.url)
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex')
const common = { bundle: true, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } }

// Render the same component at build time so the blog, photos, links and PDF work before JS loads.
function articleHTML() {
  const server = 'node_modules/.cache/neolu/t1.cjs'
  buildSync({
    ...common, platform: 'node', outfile: server,
    stdin: {
      contents: "import App from './main'; import {renderToString} from 'react-dom/server'; module.exports = renderToString(<App/>);",
      resolveDir: join(process.cwd(), 't1'), loader: 'jsx'
    }
  })
  return require(join(process.cwd(), server))
}

export function buildTrial(out, files) {
  const directory = join(out, 't1')
  mkdirSync(join(directory, 'media'), { recursive: true })
  for (const url of [...Object.values(ASSETS), ...Object.values(PREVIEWS)]) {
    const file = url.slice(1)
    copyFileSync(file, join(out, file))
    files.add(file)
  }
  // Only the approved three-page edition is public.
  assert.equal(digest(join(out, ASSETS.pdf)), 'a2e001cfe8c788351206eda31e81c1eec9df9ad239bad5ed18d5cd360a17090f')
  buildSync({
    ...common, entryPoints: ['t1/client.jsx'], target: 'es2020', minify: true,
    outfile: join(directory, 'trial.js'), charset: 'utf8', legalComments: 'eof'
  })
  for (const file of ['trial.js', 'trial.css']) files.add('t1/' + file)
  const licenses = ['react', 'react-dom', 'scheduler'].map(name =>
    name + '\n\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8').trimEnd())
  writeFileSync(join(directory, 'LICENSE.txt'), licenses.join('\n\n') + '\n')
  files.add('t1/LICENSE.txt')
  const template = readFileSync('t1/page.html', 'utf8')
  const page = template.replace('<!--app-->', () => articleHTML())
    .replaceAll(/trial\.(css|js)/g, name => name + '?v=' + digest(join(directory, name)).slice(0, 12))
  writeFileSync(join(directory, 'index.html'), page)
  return 't1/index.html'
}
