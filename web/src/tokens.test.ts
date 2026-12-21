import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

const srcDir = import.meta.dirname

function files(dir: string, pattern: RegExp): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return files(path, pattern)
    return pattern.test(name) ? [path] : []
  })
}

const COLOUR = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla)\(/i
const FONT_FAMILY = /font-family\s*:(?!\s*var\()/i

describe('design tokens', () => {
  const cssFiles = files(srcDir, /\.css$/).filter((f) => !f.endsWith(join('styles', 'tokens.css')))

  it('finds the CSS files', () => {
    expect(cssFiles.length).toBeGreaterThan(3)
  })

  it.each(cssFiles.map((f) => [relative(srcDir, f), f]))('%s uses tokens for colours and fonts', (_name, file) => {
    const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    expect(css).not.toMatch(COLOUR)
    expect(css).not.toMatch(FONT_FAMILY)
  })

  it('has no inline style colours in components', () => {
    for (const file of files(srcDir, /\.tsx$/)) {
      expect(readFileSync(file, 'utf8'), relative(srcDir, file)).not.toMatch(/style=\{\{/)
    }
  })

  it('defines the Christmas palette, fonts and spacing in tokens.css', () => {
    const tokens = readFileSync(join(srcDir, 'styles', 'tokens.css'), 'utf8')
    for (const name of ['pine', 'cranberry', 'snow', 'gold', 'night']) {
      expect(tokens).toContain(`--color-${name}:`)
    }
    expect(tokens).toContain('--font-heading:')
    expect(tokens).toContain('--font-body:')
    for (let i = 1; i <= 8; i++) expect(tokens).toContain(`--space-${i}:`)
  })
})
