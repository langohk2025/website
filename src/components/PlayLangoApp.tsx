'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { AppDownloadBadges } from '@/components/AppDownloadBadges'
import { Reveal } from '@/components/ui/motion'
import { PageContainer, Section } from '@/components/ui/section'
import { H2, P1 } from '@/components/ui/typography'

export default function PlayLangoApp() {
  const { t } = useLanguage()

  return (
    <Section id="app" className="bg-bg-500 py-12 lg:py-20">
      <PageContainer>
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-[32px] border border-[rgba(199,126,185,0.22)] bg-bg-100 px-6 py-10 text-center shadow-[0px_4px_24px_rgba(104,50,102,0.08)] lg:gap-8 lg:px-16 lg:py-14">
            <H2 className="bg-gradient-to-r from-brand-gradient-start to-brand-gradient-end bg-clip-text text-transparent">
              {t('home.app.title')}
            </H2>
            <P1 className="max-w-2xl text-base lg:text-lg">{t('home.app.subtitle')}</P1>
            <AppDownloadBadges className="justify-center" />
          </div>
        </Reveal>
      </PageContainer>
    </Section>
  )
}
