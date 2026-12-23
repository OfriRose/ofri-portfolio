import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { build } from 'vite'

// Render the same page that React hydrates. No server is needed at runtime.
await build({
  build: { ssr: 'src/App.jsx', outDir: 'dist-ssr', copyPublicDir: false },
})
const { default: App } = await import('../dist-ssr/App.js')
const page = renderToString(createElement(App))
const html = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('Missing React mount point')
await writeFile('dist/index.html', html.replace(root, () => `<div id="root">${page}</div>`))
