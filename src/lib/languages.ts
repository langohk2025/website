export const languages = {
  'en': {
    code: 'en',
    name: 'English',
    nativeName: 'English',
  },
  'zh-TW': {
    code: 'zh-TW',
    name: 'Traditional Chinese',
    nativeName: '繁體中文',
  },
  'zh-CN': {
    code: 'zh-CN',
    name: 'Simplified Chinese',
    nativeName: '简体中文',
  },
  'ms': {
    code: 'ms',
    name: 'Malay',
    nativeName: 'Bahasa Melayu',
  },
  'id': {
    code: 'id',
    name: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
  },
  'ja': {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
  },
  'my': {
    code: 'my',
    name: 'Myanmar',
    nativeName: 'မြန်မာ',
  }
} as const;

export type LanguageCode = keyof typeof languages;
export type Language = typeof languages[LanguageCode];