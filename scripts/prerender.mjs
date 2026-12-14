import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const htmlPath = path.resolve('dist/index.html')
const ssrEntry = path.resolve('dist-ssr/entry-server.js')

const html = await readFile(htmlPath, 'utf8')
const { render } = await import(pathToFileURL(ssrEntry).href)
const appHtml = render()

const out = html.replace(
  /<div id="root">\s*<\/div>/,
  () => `<div id="root">${appHtml}</div>`,
)

if (out === html) {
  console.error('prerender failed: could not find <div id="root"></div> in dist/index.html')
  process.exit(1)
}

await writeFile(htmlPath, out, 'utf8')
await rm(path.resolve('dist-ssr'), { recursive: true, force: true })

console.log(`prerender: index.html is now ${(out.length / 1024).toFixed(1)} kB with the page inside`)
