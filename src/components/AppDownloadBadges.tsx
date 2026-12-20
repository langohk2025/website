'use client'

import type { ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faApple, faGooglePlay } from '@fortawesome/free-brands-svg-icons'
import { Globe } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { LANGO_APP_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

type BadgeProps = {
  href: string
  icon: ReactNode
  small: string
  large: string
  label: string
}

function Badge({ href, icon, small, large, label }: BadgeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="pressable inline-flex h-12 min-w-[156px] items-center gap-2.5 rounded-xl border border-white/20 bg-black px-4 text-white shadow-[0px_6px_16px_rgba(0,0,0,0.18)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
    >
      <span className="flex size-6 shrink-0 items-center justify-center text-2xl">{icon}</span>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[10px] font-medium tracking-wide opacity-80">{small}</span>
        <span className="mt-0.5 text-[17px] font-semibold">{large}</span>
      </span>
    </a>
  )
}

type AppDownloadBadgesProps = {
  className?: string
}

/** App Store / Google Play / Web badges linking to the Lango App. */
export function AppDownloadBadges({ className }: AppDownloadBadgesProps) {
  const { t } = useLanguage()

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <Badge
        href={LANGO_APP_LINKS.ios}
        icon={<FontAwesomeIcon icon={faApple} />}
        small="Download on the"
        large="App Store"
        label="Download Lango App on the App Store"
      />
      <Badge
        href={LANGO_APP_LINKS.android}
        icon={<FontAwesomeIcon icon={faGooglePlay} className="text-xl" />}
        small="GET IT ON"
        large="Google Play"
        label="Get Lango App on Google Play"
      />
      <Badge
        href={LANGO_APP_LINKS.web}
        icon={<Globe className="size-6" />}
        small={t('home.app.open_web')}
        large="app.lango.ai"
        label="Open Lango App in your browser"
      />
    </div>
  )
}
