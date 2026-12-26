import { readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves publications.html at /publications with a 200 status.
// Without this file the page falls back to 404.html, which search engines skip.
function publicationsPage() {
  const description =
    'Publications by Haein Yeo on human-AI interaction, large language models, and user modeling.'

  return {
    name: 'publications-page',
    apply: 'build',
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8')
        .replace('<title>Haein Yeo</title>', '<title>Publications | Haein Yeo</title>')
        .replace(/(property="og:title" content=")[^"]*/, '$1Publications | Haein Yeo')
        .replace(/((?:name|property)="(?:og:)?description" content=")[^"]*/g, `$1${description}`)
        .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*/g, '$1https://haaaein.github.io/publications')
      writeFileSync('dist/publications.html', html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), publicationsPage()],
})
