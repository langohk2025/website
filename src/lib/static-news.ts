import type { LanguageCode } from './languages'
import type { LocalizedValue, NewsArticle } from './sanity.locales'
import { newsItems } from '@/data/news'
import { getNewsTextOverride } from '@/data/news-localizations'
import en from '@/translations/en.json'
import zhTW from '@/translations/zh-TW.json'
import zhCN from '@/translations/zh-CN.json'
import ja from '@/translations/ja.json'
import ms from '@/translations/ms.json'
import id from '@/translations/id.json'
import my from '@/translations/my.json'

const translationMap: Record<LanguageCode, Record<string, string>> = {
  en,
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  ja,
  ms,
  id,
  my,
}

const staticDateIso: Record<number, string> = {
  15: '2023-06-29T00:00:00.000Z',
  16: '2023-07-08T00:00:00.000Z',
  17: '2023-07-07T00:00:00.000Z',
  18: '2023-12-15T00:00:00.000Z',
  19: '2024-01-29T00:00:00.000Z',
  11: '2026-04-18T00:00:00.000Z',
  12: '2023-05-07T00:00:00.000Z',
  13: '2023-10-29T00:00:00.000Z',
  14: '2025-01-02T00:00:00.000Z',
  10: '2026-12-15T00:00:00.000Z',
  9: '2026-12-18T00:00:00.000Z',
  8: '2026-09-03T00:00:00.000Z',
  1: '2024-12-07T00:00:00.000Z',
  2: '2025-05-15T00:00:00.000Z',
  3: '2025-04-25T00:00:00.000Z',
  4: '2025-04-03T00:00:00.000Z',
  5: '2024-12-20T00:00:00.000Z',
  6: '2025-04-15T00:00:00.000Z',
  7: '2025-12-31T00:00:00.000Z',
}

function localizedFromKey(key: string): LocalizedValue {
  const value: LocalizedValue = {}
  for (const [locale, translations] of Object.entries(translationMap) as [
    LanguageCode,
    Record<string, string>,
  ][]) {
    value[locale] = translations[key] ?? translationMap.en[key] ?? key
  }
  return value
}

export function getStaticNewsArticles(): NewsArticle[] {
  return newsItems.map((item) => {
    const textOverride = getNewsTextOverride(String(item.id))
    return {
    slug: String(item.id),
    title: Object.keys(textOverride?.title ?? {}).length ? textOverride!.title : localizedFromKey(item.titleKey),
    excerpt: Object.keys(textOverride?.excerpt ?? {}).length ? textOverride!.excerpt : localizedFromKey(item.excerptKey),
    date: staticDateIso[item.id] ?? item.date,
    author: item.author,
    categoryKey: item.categoryKey,
    imageSrc: item.imageSrc,
    href: item.href,
    openInDetail: item.openInDetail,
    body: textOverride?.body ?? item.body,
    source: 'static' as const,
    }
  })
}

export function getAlwaysIncludedStaticNewsArticles(): NewsArticle[] {
  const alwaysIncludedIds = new Set(newsItems.filter((item) => item.alwaysInclude).map((item) => item.id))
  return getStaticNewsArticles().filter((item) => alwaysIncludedIds.has(Number(item.slug)))
}
