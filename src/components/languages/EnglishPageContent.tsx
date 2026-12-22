'use client'

import Link from 'next/link'
import { ArrowRight, Globe2, GraduationCap, ShieldCheck } from 'lucide-react'
import { LanguageTrackTabs } from '@/components/languages/LanguageTrackTabs'
import { GlassCard } from '@/components/ui/GlassCard'
import { PressableLink, Reveal, Stagger, StaggerItem } from '@/components/ui/motion'
import { PageContainer, Section } from '@/components/ui/section'
import { H1Gradient, Label2, Label3, P1, P3 } from '@/components/ui/typography'
import { useLanguage } from '@/contexts/LanguageContext'
import { INTERNATIONAL_SCHOOLS_PATH, SPM_EXAM_PATH, TRUST_PATH } from '@/lib/site'

const englishTracks = [
  {
    icon: Globe2,
    href: INTERNATIONAL_SCHOOLS_PATH,
    titleKey: 'english.track.intl.title',
    descKey: 'english.track.intl.desc',
    ctaKey: 'english.track.intl.cta',
  },
  {
    icon: GraduationCap,
    href: SPM_EXAM_PATH,
    titleKey: 'english.track.spm.title',
    descKey: 'english.track.spm.desc',
    ctaKey: 'english.track.spm.cta',
  },
] as const

export function EnglishPageContent() {
  const { t } = useLanguage()

  return (
    <Section className="bg-bg-500 pb-24 pt-6 lg:pt-10">
      <PageContainer>
        <div className="mb-10 flex justify-center lg:mb-12 lg:justify-start">
          <LanguageTrackTabs />
        </div>
        <div className="flex flex-col gap-12">
          <div className="flex max-w-[46rem] flex-col gap-8">
            <Reveal>
              <div className="flex flex-col gap-3">
                <H1Gradient as="h1">{t('english.coming.title')}</H1Gradient>
                <P1>{t('english.coming.body')}</P1>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex flex-wrap items-center gap-4">
                <PressableLink href={INTERNATIONAL_SCHOOLS_PATH} variant="primary" className="gap-2">
                  <Label2 className="whitespace-nowrap text-bg-100">
                    {t('english.coming.cta_intl')}
                  </Label2>
                  <ArrowRight className="size-5 text-bg-100" />
                </PressableLink>
                <PressableLink href={SPM_EXAM_PATH} variant="secondary">
                  <Label2 className="whitespace-nowrap text-[#4f0b52]">
                    {t('english.coming.cta_spm')}
                  </Label2>
                </PressableLink>
                <PressableLink href="/product/" variant="secondary">
                  <Label2 className="whitespace-nowrap text-[#4f0b52]">
                    {t('english.coming.cta_product')}
                  </Label2>
                </PressableLink>
              </div>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2" stagger={0.08}>
            {englishTracks.map((track) => (
              <StaggerItem key={track.href}>
                <Link href={track.href} className="group block h-full">
                  <GlassCard hover className="flex h-full flex-col gap-4 p-7 lg:p-8">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-300/40 text-brand-500">
                      <track.icon className="size-6" strokeWidth={1.75} />
                    </div>
                    <Label3 as="h2">{t(track.titleKey)}</Label3>
                    <P3>{t(track.descKey)}</P3>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-poppins text-sm font-semibold text-brand-500">
                      {t(track.ctaKey)}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </GlassCard>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <Link
              href={TRUST_PATH}
              className="inline-flex items-center gap-2 font-poppins text-sm font-semibold text-font-500 underline-offset-4 hover:text-brand-500 hover:underline"
            >
              <ShieldCheck className="size-4 text-brand-500" />
              {t('english.trust_link')}
            </Link>
          </Reveal>
        </div>
      </PageContainer>
    </Section>
  )
}
