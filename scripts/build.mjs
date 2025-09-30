import * as esbuild from 'esbuild'
import { rimraf } from 'rimraf'
import stylePlugin from 'esbuild-style-plugin'
import autoprefixer from 'autoprefixer'
import tailwindcss from 'tailwindcss'

const args = process.argv.slice(2)
const isProd = args[0] === '--production'

await rimraf('dist')

/**
 * @type {esbuild.BuildOptions}
 */
const esbuildOpts = {
  color: true,
  entryPoints: ['src/main.tsx', 'index.html'],
  outdir: 'dist',
  entryNames: isProd ? '[name]-[hash]' : '[name]',
  write: true,
  bundle: true,
  format: 'esm',
  splitting: true,
  target: ['es2020'],
  sourcemap: isProd ? false : 'linked',
  minify: isProd,
  treeShaking: true,
  jsx: 'automatic',
  loader: {
    '.html': 'copy',
    '.png': 'file',
  },
  plugins: [
    stylePlugin({
      postcss: {
        plugins: [tailwindcss, autoprefixer],
      },
    }),
  ],
}

async function injectHtmlScript() {
  const fs = await import('fs')
  const path = await import('path')
  const distDir = 'dist'
  const files = fs.readdirSync(distDir)
  // Основной JS
  const mainJs = files.find(f => /^main(-[A-Za-z0-9]+)?\.js$/.test(f))
  // Основной CSS (esbuild-style-plugin создаёт main-*.css или main.css)
  const mainCss = files.find(f => /^main(-[A-Za-z0-9]+)?\.css$/.test(f))
  if (!mainJs) {
    console.warn('[build] main js not found for injection')
    return
  }
  // Находим html (в проде может быть index-[hash].html). Берём самый свежий index*.html
  const htmlFiles = files.filter(f => /^index(-[A-Za-z0-9]+)?\.html$/.test(f)).sort((a, b) => {
    const aStat = fs.statSync(path.join(distDir, a)).mtimeMs
    const bStat = fs.statSync(path.join(distDir, b)).mtimeMs
    return bStat - aStat
  })
  const indexHtml = htmlFiles[0]
  if (!indexHtml) {
    console.warn('[build] index html not found for injection')
    return
  }
  const indexPath = path.join(distDir, indexHtml)
  let html = fs.readFileSync(indexPath, 'utf-8')
  // Заменяем плейсхолдер
  html = html.replace('<!-- APP_SCRIPT -->', `<script type="module" src="${mainJs}"></script>`)
  // Обновляем CSS линк если найден mainCss и в html ещё старая ссылка
  if (mainCss) {
    html = html.replace(/<link href="main\.css" rel="stylesheet">/, `<link href="${mainCss}" rel="stylesheet">`)
  }
  fs.writeFileSync(indexPath, html)
  console.log('[build] Injected script & css ->', { js: mainJs, css: mainCss, html: indexHtml })
}

if (isProd) {
  await esbuild.build(esbuildOpts)
  await injectHtmlScript()
} else {
  const ctx = await esbuild.context(esbuildOpts)
  await ctx.watch()
  const { hosts, port } = await ctx.serve()
  console.log(`Running on:`)
  hosts.forEach((host) => {
    console.log(`http://${host}:${port}`)
  })
  await injectHtmlScript()
}
