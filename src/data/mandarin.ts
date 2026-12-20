import { Hotel, Plane, ShoppingBag, type LucideIcon } from 'lucide-react'

export const mandarinScenes: {
  icon: LucideIcon
  labelKey: string
}[] = [
  { icon: ShoppingBag, labelKey: 'mandarin.scenes.shop' },
  { icon: Hotel, labelKey: 'mandarin.scenes.hotel' },
  { icon: Plane, labelKey: 'mandarin.scenes.travel' },
]

export const mandarinCourses: {
  slug: string
  titleKey: string
  descKey: string
  featured?: boolean
}[] = [
  {
    slug: 'daily',
    titleKey: 'mandarin.courses.daily.title',
    descKey: 'mandarin.courses.daily.desc',
    featured: true,
  },
  {
    slug: 'shop',
    titleKey: 'mandarin.courses.shop.title',
    descKey: 'mandarin.courses.shop.desc',
  },
  {
    slug: 'chat',
    titleKey: 'mandarin.courses.chat.title',
    descKey: 'mandarin.courses.chat.desc',
  },
]

export const mandarinClassics = [
  'mandarin.classics.analects',
  'mandarin.classics.chushi',
] as const

export const mandarinModes: {
  titleKey: string
  descKey: string
}[] = [
  {
    titleKey: 'mandarin.modes.vocab.title',
    descKey: 'mandarin.modes.vocab.desc',
  },
  {
    titleKey: 'mandarin.modes.sentence.title',
    descKey: 'mandarin.modes.sentence.desc',
  },
  {
    titleKey: 'mandarin.modes.dialogue.title',
    descKey: 'mandarin.modes.dialogue.desc',
  },
]

export const mandarinScores = [
  'mandarin.feedback.fluency',
  'mandarin.feedback.completeness',
  'mandarin.feedback.accuracy',
] as const

export const mandarinCtaPoints = [
  'mandarin.cta.point1',
  'mandarin.cta.point2',
  'mandarin.cta.point3',
] as const

export const mandarinFaqs = [
  { questionKey: 'mandarin.faq.1.q', answerKey: 'mandarin.faq.1.a' },
  { questionKey: 'mandarin.faq.2.q', answerKey: 'mandarin.faq.2.a' },
  { questionKey: 'mandarin.faq.3.q', answerKey: 'mandarin.faq.3.a' },
  { questionKey: 'mandarin.faq.4.q', answerKey: 'mandarin.faq.4.a' },
] as const
