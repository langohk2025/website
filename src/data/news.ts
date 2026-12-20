import type { PortableTextBlock } from '@portabletext/types'
import type { LanguageCode } from '@/lib/languages'

export type NewsItem = {
  id: number
  titleKey: string
  excerptKey: string
  date: string
  author: string
  categoryKey: string
  imageSrc: string
  /** External article URL. Internal detail pages use `/news/{id}`. */
  href?: string
  /** Show the article in a Lango detail page before offering the external source link. */
  openInDetail?: boolean
  /** Keep this item visible when the CMS supplies the rest of the news feed. */
  alwaysInclude?: boolean
  body?: Partial<Record<LanguageCode, PortableTextBlock[]>>
}

export function getNewsById(id: number): NewsItem | undefined {
  return newsItems.find((item) => item.id === id)
}

export const newsItems: NewsItem[] = [
  {
    id: 8,
    titleKey: 'news.item8.title',
    excerptKey: 'news.item8.excerpt',
    date: 'September 3, 2026',
    author: 'Sing Tao Headline · Oh!爸媽',
    categoryKey: 'news.category.education',
    // Lango's own ABGPS classroom photo; the linked publisher image is not reused.
    imageSrc: '/news-4.jpg',
    href: 'https://www.stheadline.com/ohpama/3611228/%E5%BE%9E-LANGO-%E5%88%B0-TeachTech-%E6%84%9B%E5%AE%98%E6%89%93%E9%80%A0%E5%85%B7%E6%BA%AB%E5%BA%A6-AI-%E8%AA%B2%E5%A0%82-%E8%AE%93%E7%A7%91%E6%8A%80%E6%88%90%E7%82%BA%E5%AD%B8%E7%AB%A5%E6%80%9D%E8%80%83%E5%B0%8E%E5%B8%AB',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      en: [
        {
          _type: 'block',
          _key: 'ai-journey-heading-en',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'ai-journey-heading-en-text', text: 'A five-year AI learning journey', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'ai-journey-copy-en',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'ai-journey-copy-en-text', text: 'Aldrich Bay Government Primary School has been exploring how AI can make learning more personal, practical and engaging. LANGO’s AI conversation robot, including the familiar Uncle Tommy character, gives students more opportunities to practise English speaking beyond the usual limits of lesson time.', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'teacher-heading-en',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'teacher-heading-en-text', text: 'Technology that supports teachers', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'teacher-copy-en',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'teacher-copy-en-text', text: 'The school is also using AI tools to help teachers understand students’ learning needs more clearly. Writing feedback and classroom-insight tools can surface patterns in grammar, vocabulary, structure, participation and lesson design, helping teachers plan more focused support.', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'thinking-heading-en',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'thinking-heading-en-text', text: 'Helping children think, not just use AI', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'thinking-copy-en',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'thinking-copy-en-text', text: 'The goal is not for AI to think on a child’s behalf. It is to help children question information, ask better questions, protect privacy and use technology responsibly—while keeping real-life experience, curiosity and creativity at the centre of learning.', marks: [] }],
        },
      ],
      'zh-TW': [
        {
          _type: 'block',
          _key: 'ai-journey-heading-zh',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'ai-journey-heading-zh-text', text: '五年的 AI 教育探索', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'ai-journey-copy-zh',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'ai-journey-copy-zh-text', text: '愛秩序灣官立小學一直探索如何用 AI 令學習更個人化、更實用、更投入。LANGO 的 AI 對話機械人，包括學生熟悉的 Tommy 叔叔，讓學生突破課堂時間限制，有更多機會練習英語口語。', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'teacher-heading-zh',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'teacher-heading-zh-text', text: '用科技支援老師', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'teacher-copy-zh',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'teacher-copy-zh-text', text: '學校亦運用 AI 工具，協助老師更清楚了解學生的學習需要。寫作回饋及課堂分析工具可呈現學生在文法、詞彙、結構、課堂參與及教學設計上的學習模式，讓老師安排更有針對性的支援。', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'thinking-heading-zh',
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: 'thinking-heading-zh-text', text: '教小朋友思考，而不只是使用 AI', marks: [] }],
        },
        {
          _type: 'block',
          _key: 'thinking-copy-zh',
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: 'thinking-copy-zh-text', text: '重點不是讓 AI 代替小朋友思考，而是幫助他們辨別資訊、提出更好的問題、保護私隱，以及負責任地使用科技，同時把真實體驗、好奇心和創意放在學習的核心。', marks: [] }],
        },
      ],
    },
  },
  {
    id: 1,
    titleKey: 'news.item1.title',
    excerptKey: 'news.item1.excerpt',
    date: 'December 7, 2024',
    author: 'nexsoftech',
    categoryKey: 'news.category.competition',
    imageSrc: '/news-1.jpg',
  },
  {
    id: 2,
    titleKey: 'news.item2.title',
    excerptKey: 'news.item2.excerpt',
    date: 'May 15, 2025',
    author: 'nexsoftech',
    categoryKey: 'news.category.partnership',
    imageSrc: '/news-2.jpg',
  },
  {
    id: 3,
    titleKey: 'news.item3.title',
    excerptKey: 'news.item3.excerpt',
    date: 'April 25, 2025',
    author: 'nexsoftech',
    categoryKey: 'news.category.expansion',
    imageSrc: '/news-3.jpg',
  },
  {
    id: 4,
    titleKey: 'news.item4.title',
    excerptKey: 'news.item4.excerpt',
    date: 'April 3, 2025',
    author: 'nexsoftech',
    categoryKey: 'news.category.education',
    imageSrc: '/news-4.jpg',
  },
  {
    id: 5,
    titleKey: 'news.item5.title',
    excerptKey: 'news.item5.excerpt',
    date: 'December 20, 2024',
    author: 'nexsoftech',
    categoryKey: 'news.category.event',
    imageSrc: '/news-5.jpg',
  },
  {
    id: 6,
    titleKey: 'news.item6.title',
    excerptKey: 'news.item6.excerpt',
    date: 'April 15, 2025',
    author: 'nexsoftech',
    categoryKey: 'news.category.exhibition',
    imageSrc: '/news-6.jpg',
  },
  {
    id: 7,
    titleKey: 'news.item7.title',
    excerptKey: 'news.item7.excerpt',
    date: 'December 31, 2025',
    author: 'nexsoftech',
    categoryKey: 'news.category.partnership',
    imageSrc: '/news-7.jpg',
    href: 'https://www.linkedin.com/posts/lango-language_langoschool-ricohthailand-partnership-activity-7412008449531871232-Atel',
  },
]
