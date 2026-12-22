#!/usr/bin/env node
/**
 * Copies Parent Portal static files from LangoHome and adapts paths for parent.lango.ai.
 *
 * Env:
 *   LANGO_HOME_DIR  — path to LangoHome repo (default: ../../LangoHome from website root)
 *   STUDENT_LOGIN_URL — student app sign-in link (default: https://home.lango.ai/login)
 */

import { copyFileSync, mkdirSync, readFileSync, writeFileSync, cpSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const portalRoot = resolve(here, '..')
const websiteRoot = resolve(portalRoot, '..')

const langoHomeDir = resolve(
  process.env.LANGO_HOME_DIR || join(websiteRoot, '..', 'LangoHome'),
)
const distDir = join(portalRoot, 'dist')
const assetsDir = join(distDir, 'assets')
const loginDir = join(distDir, 'login')

const studentLoginUrl =
  process.env.STUDENT_LOGIN_URL?.trim() || 'https://home.lango.ai/login'

function patchParentHtml(html) {
  return html
    .replaceAll('/parent/login?next=/parent', '/login?next=/')
    .replaceAll('/parent/login', '/login')
}

function patchParentLoginHtml(html) {
  return html
    .replace(
      'const nextUrl = new URLSearchParams(location.search).get("next") || "/parent";',
      'const nextUrl = new URLSearchParams(location.search).get("next") || "/";',
    )
    .replace(
      'location.href = nextUrl.startsWith("/") ? nextUrl : "/parent";',
      'location.href = nextUrl.startsWith("/") ? nextUrl : "/";',
    )
    .replace(
      '<a href="/login" data-i18n="loginStudent">',
      `<a href="${studentLoginUrl}" data-i18n="loginStudent" target="_blank" rel="noopener noreferrer">`,
    )
}

function ensureDir(path) {
  mkdirSync(path, { recursive: true })
}

function main() {
  const parentHtmlPath = join(langoHomeDir, 'parent.html')
  const parentLoginPath = join(langoHomeDir, 'parent-login.html')
  const logoPath = join(langoHomeDir, 'assets', 'parent-logo.png')

  ensureDir(assetsDir)
  ensureDir(loginDir)

  const parentHtml = patchParentHtml(readFileSync(parentHtmlPath, 'utf8'))
  const loginHtml = patchParentLoginHtml(readFileSync(parentLoginPath, 'utf8'))

  writeFileSync(join(distDir, 'index.html'), parentHtml)
  writeFileSync(join(loginDir, 'index.html'), loginHtml)
  copyFileSync(logoPath, join(assetsDir, 'parent-logo.png'))
  cpSync(join(portalRoot, '_routes.json'), join(distDir, '_routes.json'))
  writeFileSync(
    join(distDir, '_redirects'),
    '/login\t/login/\t200\n/login/\t/login/index.html\t200\n',
  )

  console.log(`Synced parent portal → ${distDir}`)
  console.log(`  Source: ${langoHomeDir}`)
  console.log(`  Student login link: ${studentLoginUrl}`)
}

main()
