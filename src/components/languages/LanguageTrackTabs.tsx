'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { ENGLISH_TRACK_PATH, MANDARIN_PATH } from '@/lib/site'
import { cn } from '@/lib/utils'

const tracks = [
  { href: MANDARIN_PATH, labelKey: 'lang.tab.mandarin' },
  { href: ENGLISH_TRACK_PATH, labelKey: 'lang.tab.english' },
] as const

function isActivePath(pathname: string, href: string) {
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`
  if (href === MANDARIN_PATH) {
    return current === MANDARIN_PATH
  }
  return current === href || current.startsWith(href)
}

export function LanguageTrackTabs() {
  const { t } = useLanguage()
  const pathname = usePathname() ?? '/'

  return (
    <nav
      aria-label={t('nav.languages')}
      className="glass inline-flex items-center rounded-full border-[3px] border-[rgba(199,126,185,0.22)] p-1 shadow-[0px_4px_24px_rgba(104,50,102,0.08)]"
    >
      {tracks.map((track) => {
        const active = isActivePath(pathname, track.href)
        return (
          <Link
            key={track.href}
            href={track.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'rounded-full px-5 py-2 font-poppins text-sm font-semibold transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60',
              'active:scale-[0.97]',
              active
                ? 'bg-gradient-to-r from-brand-gradient-start to-brand-gradient-end text-bg-100 shadow-[0px_8px_16px_rgba(201,43,151,0.2)]'
                : 'text-font-400 hover:text-font-500'
            )}
          >
            {t(track.labelKey)}
          </Link>
        )
      })}
    </nav>
  )
}
