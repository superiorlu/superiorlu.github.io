// Assemble only the files in use. A failed build must not overwrite the live copy.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { buildTrial } from './t1/build.mjs'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const out = 'public'
const read = file => readFileSync(join(out, file), 'utf8')
const files = new Set(['CNAME', 'css/main.css', 'css/neolu.css', 'css/noscript.css', 'images/neolu.svg', 'images/site.webmanifest', 'js/config.js', 'js/utils.js', 'js/sidebar.js', 'js/next-boot.js', 'js/third-party/search/local-search.js', 'search.xml', 'atom.xml'])
function include(src, dest) {
  mkdirSync(dirname(join(out, dest)), { recursive: true })
  copyFileSync('node_modules/' + src, join(out, dest))
  files.add(dest)
}
const fa = '@fortawesome/fontawesome-free/'
include(fa + 'css/all.min.css', 'vendor/fa/css/all.min.css')
include(fa + 'LICENSE.txt', 'vendor/fa/LICENSE.txt')
for (const font of readdirSync('node_modules/' + fa + 'webfonts')) {
  if (font.endsWith('.woff2')) include(fa + 'webfonts/' + font, 'vendor/fa/webfonts/' + font)
}
include('hexo-generator-searchdb/dist/search.js', 'vendor/search/search.js')
include('hexo-generator-searchdb/LICENSE', 'vendor/search/LICENSE.txt')
for (const doc of ['LICENSE.md', 'docs/AUTHORS.md', 'docs/AGPL3.md']) include('hexo-theme-next/' + doc, 'vendor/next/' + doc)
const articles = readdirSync('source/_posts').filter(n => !n.startsWith('.'))
const trial = buildTrial(out, files)
const pages = readdirSync(out, { recursive: true }).filter(p => p.endsWith('index.html'))
assert.ok(pages.includes(trial))
const t1Post = read('2026/12/21/xtc-t1-android-12l/index.html')
for (const link of ['href="/t1/"','href="/t1/#read"']) assert.ok(t1Post.includes(link), link)
assert.ok(pages.length >= articles.length + 4)
assert.equal(read('CNAME').trim(), 'blog.aisa.top')
assert.equal((read('index.html').match(/class="post-title-link"/g) || []).length, articles.length)
const results = [...read('search.xml').matchAll(/<url>(.*?)<\/url>/g)].map(m => m[1])
assert.equal(new Set(results).size, articles.length)
for (const url of results) assert.ok(/^\/[^/]/.test(url) && pages.includes(url.slice(1) + 'index.html'), url)
for (const p of pages) {
  let html = read(p).replace(/<ul class="breadcrumb">[\s\S]*?<\/ul>/g,'').replace(/https:\/\/cdnjs.cloudflare.com\/ajax\/libs\/font-awesome\/[\d.]+\/css\/all.min.css/g, '/vendor/fa/css/all.min.css')
    .replace(/https:\/\/cdnjs.cloudflare.com\/ajax\/libs\/hexo-generator-searchdb\/[\d.]+\/search.js/g, '/vendor/search/search.js')
  const expected = p === trial
    ? ['href="https://blog.aisa.top/t1/"','id="check"','id="compare"','id="read"','/t1/media/t1-sample.pdf','/2026/12/21/xtc-t1-android-12l/']
    : ['编程爱好者','https://theme-next.js.org','/css/neolu.css','/vendor/search/search.js','/vendor/fa/css/all.min.css']
  for (const test of ['https://ifdian.net/a/NeoLu','</html>',...expected]) assert.ok(html.includes(test), p+' missing '+test)
  assert.doesNotMatch(html,/LuYingRui|Rui(?:&#39;|')s Blog|blog\.lovecoding\.org|独立开发者|https:\/\/cdnjs\.cloudflare\.com/)
  for (const [_,file,signature] of html.matchAll(/(?:src|href)="\/(vendor\/[^"]+)" integrity="sha256-([^"]+)"/g)) {
    assert.equal(createHash('sha256').update(readFileSync(join(out,file))).digest('base64'),signature,file)
  }
  for (const [_,link] of html.matchAll(/(?:src|href)="\/(?!\/)([^"?#]*)/g)) {
    const target = decodeURIComponent(link)
    const file = !target || target.endsWith('/') ? target+'index.html' : target
    assert.ok(pages.includes(file) || files.has(file) || file === 'dashboards.html', p+' -> '+file)
  }
  html = html.replace(/[ \t]+$/gm,'').trimEnd()+'\n'
  writeFileSync(join(out,p),html)
  files.add(p)
}
for (const f of ['css/main.css','atom.xml','search.xml']) {
  writeFileSync(join(out,f), read(f).replace(/[ \t]+$/gm, '').trimEnd()+'\n')
}
for (const f of files) assert.ok(statSync(join(out,f)).size > 0,f)
console.log('Checked', pages.length, 'pages,', articles.length, 'posts,',files.size,'files')
if (process.argv.includes('--export')) {
  for (const f of files) {
    mkdirSync(dirname(join('..',f)),{recursive:true})
    copyFileSync(join(out,f),join('..',f))
  }
  console.log('Export complete. Inspect the Git diff before publishing.')
}
