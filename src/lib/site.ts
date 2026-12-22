/** Canonical production origin. Override with NEXT_PUBLIC_SITE_URL for previews. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lango.ai'
).replace(/\/$/, '')

export const SITE_NAME = 'Lango.ai'
export const LEGAL_NAME = 'Lango Innovation Limited'

export const SITE_DESCRIPTION =
  'Practice English speaking with our AI robot. Gamified experience with role-play exercises, immediate grading, and immersive conversational scenarios.'

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Lango logo',
} as const

export const ORGANIZATION = {
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/Lango_Logo.svg`,
  email: 'info@lango.ai',
  telephone: '+852-9354-1948',
  foundingLocation: 'Hong Kong',
  address: {
    streetAddress: '4/F, KOHO, 73-75 Hung To Road, Kwun Tong',
    addressLocality: 'Hong Kong',
    addressCountry: 'HK',
  },
  sameAs: [
    'https://www.instagram.com/lango_learning/',
    'https://www.facebook.com/LangoEnglish/',
    'https://www.youtube.com/@langohk',
    'https://hk.linkedin.com/company/lango-language',
  ],
} as const

/** SPM English Speaking landing page (trailing slash). */
export const SPM_EXAM_PATH = '/ljec-spm-english-speaking-AI-app/' as const

/** International schools & IB / IGCSE / EAL curriculum alignment page (trailing slash). */
export const INTERNATIONAL_SCHOOLS_PATH = '/international-schools/' as const

/** Data privacy & child safeguarding trust page (trailing slash). */
export const TRUST_PATH = '/trust/' as const

/** Language tracks. Mandarin is the default Languages landing page. */
export const LANGUAGES_PATH = '/languages/' as const
export const MANDARIN_PATH = LANGUAGES_PATH
export const ENGLISH_TRACK_PATH = '/languages/english/' as const

/** Public routes included in the sitemap (trailing-slash paths). */
export const PUBLIC_STATIC_PATHS = [
  '/',
  '/product/',
  INTERNATIONAL_SCHOOLS_PATH,
  '/storyworld/',
  SPM_EXAM_PATH,
  LANGUAGES_PATH,
  ENGLISH_TRACK_PATH,
  '/news/',
  TRUST_PATH,
  '/privacy-policy/',
  '/terms/',
] as const

/** Internal / tool routes that must not be indexed. */
export const NOINDEX_PATH_PREFIXES = [
  '/admin/',
  '/ecosystem-edit/',
  '/map-calibrate/',
] as const

/** Ensure a site-relative path uses a trailing slash (matches next.config). */
export function withTrailingSlash(path: string): string {
  if (!path || path === '/') return '/'
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized.endsWith('/') ? normalized : `${normalized}/`
}

export function absoluteUrl(path = '/'): string {
  const pathname = withTrailingSlash(path)
  return pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`
}

/** Lango App entry points. */
export const LANGO_APP_LINKS = {
  web: 'https://app.lango.ai',
  android: 'https://play.google.com/store/apps/details?id=com.nexsoftech.lango3',
  ios: 'https://apps.apple.com/us/app/lango-app/id6805812320',
} as const
