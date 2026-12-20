'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Label2 } from '@/components/ui/typography'
import { useLanguage } from '@/contexts/LanguageContext'
import { LANGO_APP_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

const links = [
  { href: LANGO_APP_LINKS.web, labelKey: 'nav.app.web' },
  { href: LANGO_APP_LINKS.android, labelKey: 'nav.app.android' },
  { href: LANGO_APP_LINKS.ios, labelKey: 'nav.app.ios' },
] as const

type AppNavProps = {
  variant: 'desktop' | 'mobile'
  onNavigate?: () => void
}

/** "Play Lango App" call-to-action styled like the Book a Demo button, with a store dropdown. */
export function AppNav({ variant, onNavigate }: AppNavProps) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isMobile = variant === 'mobile'

  const trigger = (
    <button
      type="button"
      className={cn(
        'btn-primary pressable inline-flex items-center justify-center gap-2 whitespace-nowrap',
        isMobile ? 'w-full px-8 py-3' : 'px-6 py-3 xl:px-8 2xl:px-[38px]'
      )}
      aria-expanded={open}
      aria-haspopup="true"
      onClick={() => setOpen((value) => !value)}
    >
      <Label2 className="whitespace-nowrap text-base text-bg-100">{t('nav.app')}</Label2>
      <ChevronDown
        className={cn('size-4 shrink-0 text-bg-100 transition-transform duration-200 ease-out', open && 'rotate-180')}
      />
    </button>
  )

  const items = links.map((link) => (
    <a
      key={link.href}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        isMobile
          ? 'pressable rounded-xl px-3 py-2.5 text-center font-inter text-base text-font-500'
          : 'block px-4 py-2.5 font-inter text-sm text-font-500 transition-colors duration-150 hover:bg-brand-300/30'
      }
      onClick={() => {
        setOpen(false)
        onNavigate?.()
      }}
    >
      {t(link.labelKey)}
    </a>
  ))

  if (isMobile) {
    return (
      <div className="mt-3 flex flex-col gap-1" ref={rootRef}>
        {trigger}
        {open && <div className="flex flex-col">{items}</div>}
      </div>
    )
  }

  return (
    <div className="relative hidden lg:block" ref={rootRef}>
      {trigger}
      {open && (
        <div className="glass absolute right-0 top-full z-[60] mt-2 min-w-[180px] overflow-hidden rounded-2xl border border-[rgba(199,126,185,0.22)] py-2 shadow-[0px_8px_32px_rgba(104,50,102,0.12)]">
          {items}
        </div>
      )}
    </div>
  )
}
