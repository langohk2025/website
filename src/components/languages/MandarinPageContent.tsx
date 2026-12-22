'use client'

import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import ExamFaq from '@/components/exam/ExamFaq'
import { LanguageTrackTabs } from '@/components/languages/LanguageTrackTabs'
import { GlassCard } from '@/components/ui/GlassCard'
import { PressableLink, Reveal, Stagger, StaggerItem } from '@/components/ui/motion'
import { PageContainer, Section } from '@/components/ui/section'
import {
  H1Gradient,
  H1Sub,
  H2,
  Label2,
  Label3,
  Label6,
  P1,
  P3,
} from '@/components/ui/typography'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  mandarinClassics,
  mandarinCourses,
  mandarinCtaPoints,
  mandarinFaqs,
  mandarinModes,
  mandarinScenes,
  mandarinScores,
} from '@/data/mandarin'
import { cn } from '@/lib/utils'

export function MandarinPageContent() {
  const { t } = useLanguage()
  const featuredCourse = mandarinCourses.find((course) => course.featured)
  const stackedCourses = mandarinCourses.filter((course) => !course.featured)

  return (
    <>
      <Section className="bg-bg-500 pb-16 pt-6 lg:pb-24 lg:pt-10">
        <PageContainer>
          <div className="mb-10 flex justify-center lg:mb-12 lg:justify-start">
            <LanguageTrackTabs />
          </div>
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col gap-8">
              <Reveal>
                <div className="flex flex-col gap-3">
                  <H1Gradient as="h1">{t('mandarin.hero.title')}</H1Gradient>
                  <H1Sub as="p">{t('mandarin.hero.subtitle')}</H1Sub>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="flex flex-wrap items-center gap-5">
                  <PressableLink href="#contact" variant="primary">
                    <Label2 className="whitespace-nowrap text-bg-100">
                      {t('mandarin.hero.cta')}
                    </Label2>
                  </PressableLink>
                  <PressableLink href="#courses" variant="secondary">
                    <Label2 className="whitespace-nowrap text-[#4f0b52]">
                      {t('mandarin.hero.cta_secondary')}
                    </Label2>
                  </PressableLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="w-full shrink-0 lg:w-[480px]">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
                <Image
                  src="/figma/app/vocabulary.png"
                  alt={t('mandarin.hero.image_alt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      <Section className="bg-bg-500 pb-16 lg:pb-20">
        <PageContainer>
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <P1 className="max-w-[36rem]">{t('mandarin.scenes.subtitle')}</P1>
              <ul className="flex flex-wrap gap-3">
                {mandarinScenes.map((scene) => (
                  <li
                    key={scene.labelKey}
                    className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-bg-100/80 px-4 py-2"
                  >
                    <scene.icon className="size-4 text-brand-500" strokeWidth={1.5} />
                    <Label6>{t(scene.labelKey)}</Label6>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </PageContainer>
      </Section>

      <Section id="courses" className="bg-bg-400 py-16 lg:py-20">
        <PageContainer>
          <div className="flex flex-col gap-12">
            <Reveal>
              <div className="flex max-w-[40rem] flex-col gap-4">
                <H2>{t('mandarin.courses.title')}</H2>
                <P1>{t('mandarin.courses.subtitle')}</P1>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              {featuredCourse && (
                <Reveal>
                  <GlassCard className="flex h-full flex-col justify-between gap-8 p-8 lg:p-10">
                    <div className="flex flex-col gap-4">
                      <Label3 as="h3">{t(featuredCourse.titleKey)}</Label3>
                      <P3>{t(featuredCourse.descKey)}</P3>
                    </div>
                    <div className="overflow-hidden rounded-[28px]">
                      <Image
                        src="/figma/product/lango-class.png"
                        alt={t(featuredCourse.titleKey)}
                        width={470}
                        height={475}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </GlassCard>
                </Reveal>
              )}
              <Stagger className="flex flex-col gap-6">
                {stackedCourses.map((course) => (
                  <StaggerItem key={course.slug}>
                    <GlassCard className="flex h-full flex-col gap-3 p-8">
                      <Label3 as="h3">{t(course.titleKey)}</Label3>
                      <P3>{t(course.descKey)}</P3>
                    </GlassCard>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section className="bg-bg-500 py-16 lg:py-20">
        <PageContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-start">
            <Reveal className="flex max-w-[40rem] flex-col gap-5">
              <H2>{t('mandarin.culture.title')}</H2>
              <P1>{t('mandarin.culture.body')}</P1>
              <div className="flex flex-col gap-3">
                <Label3 as="h3">{t('mandarin.classics.title')}</Label3>
                <P3>{t('mandarin.classics.body')}</P3>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex flex-col gap-6 rounded-[32px] bg-bg-400 px-8 py-10">
                {mandarinClassics.map((key) => (
                  <p
                    key={key}
                    className="font-poppins text-[28px] font-medium leading-[1.3] text-font-500"
                  >
                    {t(key)}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      <Section className="bg-bg-400 py-16 lg:py-20">
        <PageContainer>
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
            <Reveal className="w-full max-w-[28rem] shrink-0">
              <Image
                src="/figma/app/speaking.png"
                alt={t('mandarin.modes.dialogue.title')}
                width={720}
                height={1280}
                className="mx-auto h-auto w-full max-w-[320px] object-contain"
              />
            </Reveal>
            <div className="flex w-full flex-col gap-8">
              <Reveal>
                <H2>{t('mandarin.modes.title')}</H2>
              </Reveal>
              <ol className="flex flex-col">
                {mandarinModes.map((mode, index) => (
                  <li
                    key={mode.titleKey}
                    className={cn(
                      'flex gap-5 py-6',
                      index < mandarinModes.length - 1 && 'border-b border-font-200/50'
                    )}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-300/50 font-poppins text-lg font-bold text-brand-500">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-2">
                      <Label3 as="h3">{t(mode.titleKey)}</Label3>
                      <P3>{t(mode.descKey)}</P3>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section className="bg-bg-500 py-16 lg:py-20">
        <PageContainer>
          <Reveal>
            <GlassCard hover={false} className="flex flex-col gap-10 p-8 lg:p-12">
              <div className="flex max-w-[40rem] flex-col gap-4">
                <H2>{t('mandarin.feedback.title')}</H2>
                <P1>{t('mandarin.feedback.body')}</P1>
              </div>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {mandarinScores.map((key) => (
                  <div key={key} className="flex flex-col gap-2">
                    <Label3 as="p">{t(key)}</Label3>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </PageContainer>
      </Section>

      <Section id="faq" className="bg-bg-500 pb-16 lg:pb-20">
        <PageContainer>
          <div className="flex flex-col items-center gap-12">
            <Reveal>
              <div className="flex max-w-[40rem] flex-col items-center gap-4 text-center">
                <H2>{t('mandarin.faq.title')}</H2>
                <P1>{t('mandarin.faq.subtitle')}</P1>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="w-full max-w-3xl">
              <ExamFaq items={mandarinFaqs} />
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      <Section className="bg-bg-500 pb-16 lg:pb-24">
        <PageContainer>
          <Reveal>
            <GlassCard
              hover={false}
              className="flex flex-col items-center gap-8 px-8 py-12 text-center lg:px-16 lg:py-16"
            >
              <div className="flex flex-col gap-4">
                <H2 className="bg-gradient-to-r from-brand-gradient-start to-brand-gradient-end bg-clip-text text-transparent">
                  {t('mandarin.cta.title')}
                </H2>
                <P1 className="max-w-2xl">{t('mandarin.cta.body')}</P1>
              </div>
              <PressableLink href="#contact" variant="primary" className="gap-3">
                <Label2 className="text-bg-100">{t('mandarin.cta.button')}</Label2>
                <ArrowRight className="size-5 text-bg-100" />
              </PressableLink>
              <div className="flex flex-wrap items-center justify-center gap-6">
                {mandarinCtaPoints.map((key) => (
                  <span key={key} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-brand-500" />
                    <Label6>{t(key)}</Label6>
                  </span>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </PageContainer>
      </Section>
    </>
  )
}
