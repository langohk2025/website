'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { ENGLISH_TRACK_PATH, MANDARIN_PATH } from '@/lib/site'
import { cn } from '@/lib/utils'

const tracks = [
  { href: MANDARIN_PATH, labelKey: 'nav.languages.mandarin' },
  { href: ENGLISH_TRACK_PATH, labelKey: 'nav.languages.english' },
] as const

function isLanguagesPath(pathname: string) {
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`
  return current === MANDARIN_PATH || current.startsWith('/languages/')
}

type LanguagesNavProps = {
  variant: 'desktop' | 'mobile'
  onNavigate?: () => void
}

export function LanguagesNav({ variant, onNavigate }: LanguagesNavProps) {
  const { t } = useLanguage()
  const pathname = usePathname() ?? '/'
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const active = isLanguagesPath(pathname)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (variant === 'mobile') {
    return (
      <div className="flex flex-col">
        <Link
          href={MANDARIN_PATH}
          className="pressable rounded-xl px-3 py-2.5 font-inter text-base text-font-500"
          onClick={onNavigate}
        >
          {t('nav.languages')}
        </Link>
        <div className="ml-4 flex flex-col border-l border-font-200/60">
          {tracks.map((track) => (
            <Link
              key={track.href}
              href={track.href}
              className="pressable rounded-xl px-3 py-2 font-inter text-sm text-font-400"
              onClick={onNavigate}
            >
              {t(track.labelKey)}
            </Link>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className={cn(
          'btn-ghost inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-4 py-2 font-inter text-sm text-font-400',
          active && 'text-font-500'
        )}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        {t('nav.languages')}
        <ChevronDown
          className={cn(
            'size-4 shrink-0 transition-transform duration-200 ease-out',
            open && 'rotate-180'
          )}
        />
      </button>
      {open && (
        <div className="glass absolute left-1/2 top-full z-[60] mt-2 min-w-[160px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[rgba(199,126,185,0.22)] py-2 shadow-[0px_8px_32px_rgba(104,50,102,0.12)]">
          {tracks.map((track) => (
            <Link
              key={track.href}
              href={track.href}
              className="block px-4 py-2.5 font-inter text-sm text-font-500 transition-colors duration-150 hover:bg-brand-300/30"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
            >
              {t(track.labelKey)}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
