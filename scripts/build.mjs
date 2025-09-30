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
  // Ищем основной JS (main-*.js или main.js)
  const mainJs = files.find(f => /^main(-[A-Z0-9a-z]+)?\.js$/.test(f))
  if (!mainJs) return
  const indexPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexPath)) return
  let html = fs.readFileSync(indexPath, 'utf-8')
  html = html.replace('<!-- APP_SCRIPT -->', `<script type="module" src="${mainJs}"></script>`) 
  fs.writeFileSync(indexPath, html)
  console.log('[build] Injected script tag ->', mainJs)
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
