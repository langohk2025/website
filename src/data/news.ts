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
  body?: Partial<Record<LanguageCode, Array<PortableTextBlock | { _type: string; [key: string]: unknown }>>>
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
  {
    id: 9,
    titleKey: 'news.item9.title',
    excerptKey: 'news.item9.excerpt',
    date: 'December 18, 2026',
    author: 'Aldrich Bay Government Primary School · GoStudy.HK',
    categoryKey: 'news.category.education',
    imageSrc: '/news-9.jpg',
    href: 'https://www.facebook.com/abgps1957/posts/pfbid02DPctPXikTBTw4mK8br54ECD8B91bwdMYoWzLHw573gBLYHuoQRujPqwJuC4Xde6Ml',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      en: [
            {
                  "_type": "block",
                  "_key": "n9-en-1",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-1-t",
                              "text": "Aldrich Bay Government Primary School (愛秩序灣官立小學) in Shau Kei Wan, Hong Kong, has been featured in an in-depth report by local education media GoStudy.HK (學好啲) for its forward-looking use of AI in language learning — including the Lango AI English speaking platform.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-2",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-2-t",
                              "text": "Zero-pressure AI English speaking practice",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-3",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-3-t",
                              "text": "The school uses the Lango AI English conversation platform to create a zero-pressure, judgement-free speaking environment. The system gives instant feedback on fluency and pronunciation — including difficult sounds such as \"th\", \"k\" and \"l\" — helping students move from being shy about speaking English to speaking with confidence. Teachers also use the platform's data analytics to give more targeted guidance.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-4-t",
                              "text": "Instant AI feedback for Chinese writing",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-5-t",
                              "text": "Alongside Lango, the school adopted the M-Lang AI Chinese writing assessment system. Students upload a photo of their writing and receive encouraging, constructive feedback instantly instead of waiting one to two weeks — dramatically shortening the write-feedback-revise cycle and even inspiring some students to aspire to become novelists.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-6",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-6-t",
                              "text": "Resetting the starting line",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-7",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-7-t",
                              "text": "Principal Chui Ka-cheung (崔家祥校長) put it simply: \"肯做、肯用，就可以重新起跑線\" — \"If you are willing to try and to use it, you can reset your starting line.\" With low-cost AI tools available anytime, every student — regardless of family resources — gets the same personalised learning support. AI handles repetitive practice and data analysis, freeing teachers to focus on inspiring thinking, caring for wellbeing and sparking interest.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-en-8",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n9-en-8-md",
                              "href": "https://www.facebook.com/abgps1957/posts/pfbid02DPctPXikTBTw4mK8br54ECD8B91bwdMYoWzLHw573gBLYHuoQRujPqwJuC4Xde6Ml"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-en-8-a",
                              "text": "Read the school's own post about the report on ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n9-en-8-b",
                              "text": "Facebook",
                              "marks": [
                                    "n9-en-8-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n9-en-8-c",
                              "text": ".",
                              "marks": []
                        }
                  ]
            }
      ],
      'zh-TW': [
            {
                  "_type": "block",
                  "_key": "n9-tw-1",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-1-t",
                              "text": "位於筲箕灣嘅愛秩序灣官立小學獲本地教育媒體《學好啲 GoStudy.HK》深入報道，介紹學校以 AI 推動語文學習嘅前瞻實踐——當中包括 Lango AI 英語會話平台。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-2",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-2-t",
                              "text": "零壓力 AI 英語會話練習",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-3",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-3-t",
                              "text": "學校引入 Lango AI 英語會話平台，打造零壓力、唔會取笑人嘅語言環境。系統即時分析流暢度、精準糾正「th」、「k」、「l」等難點發音，令同學由怕羞退縮變成自信開口；老師亦透過平台數據分析，作出更具針對性嘅指導。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-4-t",
                              "text": "中文寫作即時 AI 回饋",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-5-t",
                              "text": "同時學校採用 M-Lang AI 中文寫作評改系統。同學一寫完、拍照上載，即時獲得「先肯定亮點、再提改善建議」嘅專業回饋，唔使再等一兩星期，大大加快「寫作－回饋－修改」循環，甚至啟發同學立志成為小說家。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-6",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-6-t",
                              "text": "為孩子重設起跑線",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-7",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-7-t",
                              "text": "崔家祥校長一句總結：「肯做、肯用，就可以重新起跑線。」低成本 AI 工具隨時隨地可用，無論家庭資源多寡，每位同學都享有同樣優質嘅個人化學習支援。AI 負責重複練習同數據分析，老師就騰出空間啟發思考、關顧心靈同燃點興趣。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-tw-8",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n9-tw-8-md",
                              "href": "https://www.facebook.com/abgps1957/posts/pfbid02DPctPXikTBTw4mK8br54ECD8B91bwdMYoWzLHw573gBLYHuoQRujPqwJuC4Xde6Ml"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-tw-8-a",
                              "text": "學校喺 ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n9-tw-8-b",
                              "text": "Facebook",
                              "marks": [
                                    "n9-tw-8-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n9-tw-8-c",
                              "text": " 分享咗今次報道。",
                              "marks": []
                        }
                  ]
            }
      ],
      'zh-CN': [
            {
                  "_type": "block",
                  "_key": "n9-cn-1",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-1-t",
                              "text": "位于筲箕湾的愛秩序灣官立小學获本地教育媒体《学好啲 GoStudy.HK》深入报道，介绍学校以 AI 推动语文学习的前瞻实践——当中包括 Lango AI 英语会话平台。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-2",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-2-t",
                              "text": "零压力 AI 英语会话练习",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-3",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-3-t",
                              "text": "学校引入 Lango AI 英语会话平台，打造零压力、不会取笑人的语言环境。系统即时分析流畅度、精准纠正「th」「k」「l」等难点发音，让同学从怕羞退缩变得自信开口；老师也通过平台数据分析，作出更具针对性的指导。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-4-t",
                              "text": "中文写作即时 AI 反馈",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-5-t",
                              "text": "同时学校采用 M-Lang AI 中文写作评改系统。同学一写完、拍照上传，即时获得先肯定亮点、再提改善建议的专业反馈，不用再等一两个星期，大大加快写作—反馈—修改循环，甚至启发同学立志成为小说家。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-6",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-6-t",
                              "text": "为孩子重设起跑线",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-7",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-7-t",
                              "text": "崔家祥校长一句总结：“肯做、肯用，就可以重新起跑线。”低成本 AI 工具随时随地可用，无论家庭资源多寡，每位同学都享有同样优质的个性化学习支持。AI 负责重复练习和数据分析，老师就腾出空间启发思考、关顾心灵和点燃兴趣。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n9-cn-8",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n9-cn-8-md",
                              "href": "https://www.facebook.com/abgps1957/posts/pfbid02DPctPXikTBTw4mK8br54ECD8B91bwdMYoWzLHw573gBLYHuoQRujPqwJuC4Xde6Ml"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n9-cn-8-a",
                              "text": "学校在 ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n9-cn-8-b",
                              "text": "Facebook",
                              "marks": [
                                    "n9-cn-8-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n9-cn-8-c",
                              "text": " 分享了这次报道。",
                              "marks": []
                        }
                  ]
            }
      ],
    },
  },

  {
    id: 10,
    titleKey: 'news.item10.title',
    excerptKey: 'news.item10.excerpt',
    date: 'December 15, 2026',
    author: 'Lango × Aspire House (志居)',
    categoryKey: 'news.category.education',
    imageSrc: '/news-10.jpg',
    href: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7538552492419162112/',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      en: [
            {
                  "_type": "video",
                  "_key": "n10-en-v",
                  "src": "/aspire-house-cantonese.mp4"
            },
            {
                  "_type": "block",
                  "_key": "n10-en-1",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-1-t",
                              "text": "AI Cantonese class in a real living room",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-2",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-2-t",
                              "text": "On 15 December 2026, Aspire House — a co-living community in Hong Kong — hosted a fun AI-powered Cantonese class built on Lango. Residents, including newcomers to Hong Kong, scanned a QR code and joined an interactive AI classroom right in their shared living room: no textbook, no pressure, just speaking.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-3",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-3-t",
                              "text": "Scanning to play: LangoClass in action",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-3a",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-3a-t",
                              "text": "The session showcased what LangoClass does best — a demo-driven AI classroom where every participant practises Cantonese conversation with AI assistance, in a real-life setting instead of a traditional classroom.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-4-t",
                              "text": "From co-living to lifelong learning",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-5-t",
                              "text": "This was LangoClass's first non-school community deployment, proving the same AI classroom works for co-living spaces, companies and event organisers — anywhere people want to learn together.",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-en-6",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n10-en-md",
                              "href": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7538552492419162112/"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-en-6-a",
                              "text": "Eric also shared the highlights on ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n10-en-6-b",
                              "text": "LinkedIn",
                              "marks": [
                                    "n10-en-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n10-en-6-c",
                              "text": ".",
                              "marks": []
                        }
                  ]
            }
      ],
      'zh-TW': [
            {
                  "_type": "video",
                  "_key": "n10-tw-v",
                  "src": "/aspire-house-cantonese.mp4"
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-1",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-1-t",
                              "text": "AI 廣東話課堂搬入真實客廳",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-2",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-2-t",
                              "text": "2026 年 12 月 15 日，香港 co-living 社群志居 Aspire House 舉辦「AI 廣東話趣味课堂」，以 Lango 平台授課。住客（包括新來港人士）掃描 QR code 即刻喺共享客廳入堂互動——冇教科書、冇壓力，只管開口講。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-3",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-3-t",
                              "text": "掃碼即玩：LangoClass 活示範",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-3a",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-3a-t",
                              "text": "今次課堂正正示範咗 LangoClass 嘅強項——demo-driven AI 課堂：每位參加者喺真實生活場景入面以 AI 輔助練習廣東話會話，唔使坐喺傳統課室。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-4-t",
                              "text": "由 co-living 到終身學習",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-5-t",
                              "text": "呢堂係 LangoClass 首個非學校社群落地案例，證明同一套 AI 課堂可以用喺 co-living 空間、企業同活動主辦方——凡係想一齊學嘅地方都用到。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-tw-6",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n10-tw-md",
                              "href": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7538552492419162112/"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-tw-6-a",
                              "text": "Eric 亦喺 ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n10-tw-6-b",
                              "text": "LinkedIn",
                              "marks": [
                                    "n10-tw-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n10-tw-6-c",
                              "text": " 分享咗精華片段。",
                              "marks": []
                        }
                  ]
            }
      ],
      'zh-CN': [
            {
                  "_type": "video",
                  "_key": "n10-cn-v",
                  "src": "/aspire-house-cantonese.mp4"
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-1",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-1-t",
                              "text": "AI 广东话课堂搬进真实客厅",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-2",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-2-t",
                              "text": "2026 年 12 月 15 日，香港 co-living 社群志居 Aspire House 举办「AI 广东话趣味课堂」，以 Lango 平台授课。住客（包括新来港人士）扫描 QR code 即刻在共享客厅入堂互动——没有教科书、没有压力，只管开口讲。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-3",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-3-t",
                              "text": "扫码即玩：LangoClass 活示范",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-3a",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-3a-t",
                              "text": "这次课堂正正示范了 LangoClass 的强项——demo-driven AI 课堂：每位参加者在真实生活场景中以 AI 辅助练习广东话会话，不用坐在传统课室。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-4",
                  "style": "h2",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-4-t",
                              "text": "从 co-living 到终身学习",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-5",
                  "style": "normal",
                  "markDefs": [],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-5-t",
                              "text": "这堂是 LangoClass 首个非学校社群落地案例，证明同一套 AI 课堂可以用在 co-living 空间、企业和活动主办方——凡是想一起学的地方都用得上。",
                              "marks": []
                        }
                  ]
            },
            {
                  "_type": "block",
                  "_key": "n10-cn-6",
                  "style": "normal",
                  "markDefs": [
                        {
                              "_type": "link",
                              "_key": "n10-cn-md",
                              "href": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7538552492419162112/"
                        }
                  ],
                  "children": [
                        {
                              "_type": "span",
                              "_key": "n10-cn-6-a",
                              "text": "Eric 也在 ",
                              "marks": []
                        },
                        {
                              "_type": "span",
                              "_key": "n10-cn-6-b",
                              "text": "LinkedIn",
                              "marks": [
                                    "n10-cn-md"
                              ]
                        },
                        {
                              "_type": "span",
                              "_key": "n10-cn-6-c",
                              "text": " 分享了精华片段。",
                              "marks": []
                        }
                  ]
            }
      ],
    },
  },
  {
    id: 11,
    titleKey: 'news.item11.title',
    excerptKey: 'news.item11.excerpt',
    date: 'April 18, 2026',
    author: "Oh!爸媽",
    categoryKey: 'news.category.education',
    imageSrc: '/news-11.jpg',
    href: 'https://www.ohpama.com/1016535/',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n11-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-1-t", text: "A 24-hour AI tutor for every child", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-2-t", text: "In an in-depth feature by Hong Kong parenting media Oh!爸媽 (18 April 2026), Aldrich Bay Government Primary School shared how AI has become part of everyday learning — with Lango at the centre of English speaking practice since 2019. Principal Chui Ka-cheung (崔家祥校長) describes AI as \"a high-quality tutor online 24 hours a day\": for a school community where many families cannot afford private tutoring, Lango and the MLang writing platform help narrow the learning gap, so that every student starts on a fairer line.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-3",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-3-t", text: "English: speaking practice with Tommy Uncle", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-4-t", text: "The school first adopted Lango during the pandemic, when remote lessons left little room for interaction. With Lango, students could hold real conversations with AI while teachers monitored participation and fluency data from the back end. Head of application promotion Soong Wai-ling (宋慧玲主任) explained that the school chose a local partner that keeps refining content with the school: customised scenarios (campus, travel), objective unified assessment instead of five teachers' subjective variation, strict content filtering, and the beloved AI character \"Tommy Uncle\" who pushes daily new vocabulary and corrects pronunciation with examples. Grade 5 students cited Tommy Uncle as their daily helper for homework and word learning.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-5",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-5-t", text: "Chinese: writing feedback in two to three minutes", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-6",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-6-t", text: "After schools reopened, the same AI-assisted approach extended to Chinese writing with MLang, a platform vetted by the HKU team of Professor Lo Ka-yi and aligned with Hong Kong TSA and PS1 marking criteria. Instead of waiting three weeks for written comments, students photograph their handwritten essays and receive constructive AI feedback in two to three minutes; teachers reclaim marking time for class-level and one-to-one guidance. The school keeps a \"tools as tools\" rule: essays must be handwritten, exams are still marked by teachers, and AI provides suggestions only.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-7",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-7-t", text: "Beyond the classroom", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-8",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-en-8-t", text: "The feature also covers the school's wider AI campus: the \"Wild e-learning\" VR360 field-trip platform, students winning STEM and AI competitions, and an EduHK AI lesson-review system for teachers — all part of the school's goal to let AI empower, not replace, thinking.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-en-9",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n11-en-md', href: 'https://www.ohpama.com/1016535/' },],
          children: [{ _type: 'span', _key: "n11-en-9-a", text: "Read the full interview on ", marks: [] }, { _type: 'span', _key: "n11-en-9-b", text: "Oh!爸媽", marks: ['n11-en-md'] }, { _type: 'span', _key: "n11-en-9-c", text: ".", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n11-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-1-t", text: "每個孩子身邊嘅 24 小時 AI 補習老師", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-2-t", text: "香港親子媒體《Oh!爸媽》（2026 年 4 月 18 日）深入專訪愛秩序灣官立小學，介紹學校點樣將 AI 融入日常學習——由 2019 年起 Lango 一直係英語會話練習嘅核心。崔家祥校長形容 AI 就係「24 小時在線嘅高水準補習老師」：喺好多家庭冇能力請補習嘅社區，Lango 同 MLang 寫作平台幫學校收窄學習差距，令每位同學企喺更公平嘅起跑線。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-3",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-3-t", text: "英文：同 Tommy 叔叔開口講", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-4-t", text: "學校喺疫情期間率先採用 Lango——當時網課好難互動，用咗 Lango 之後同學可以直接同 AI 對話，老師喺後台監察參與度同流暢度數據。負責推廣應用嘅宋慧玲主任解釋，學校選擇本地合作夥伴持續優化內容：情境度身訂造（校園、旅行主題）、客觀統一評估取代五位老師嘅主觀差異、嚴格內容篩選，同深受同學歡迎嘅 AI 角色「Tommy 叔叔」每日推新詞、糾正發音並提供運用示例。五年級同學話做功課遇到難題就會搵 Tommy 叔叔。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-5",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-5-t", text: "中文：兩三分鐘收到寫作評語", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-6",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-6-t", text: "復課後同一套 AI 輔助模式延伸至中文寫作——MLang 平台由港大羅嘉怡教授團隊把關，嚴格對應香港 TSA 同 PS1 評分標準。以前作文評語要等三個星期，而家同學手寫作文、拍照 OCR 上傳，兩三分鐘就收到先肯定亮點、再提改善建議嘅回饋；老師慳返大量評改時間，放喺課堂總評同個別指導。學校堅持「工具為本」：作文必須手寫、考試仍由老師批改，AI 只提供建議。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-7",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-7-t", text: "課堂以外", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-8",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-tw-8-t", text: "專訪仲涵蓋學校整體 AI 校園：「野 e-learning」VR360 野外考察平台、同學喺 STEM 同 AI 比賽屢獲獎項、教大 AI 觀課評課系統——全部圍繞同一目標：AI 賦能，唔取代思考。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-tw-9",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n11-tw-md', href: 'https://www.ohpama.com/1016535/' },],
          children: [{ _type: 'span', _key: "n11-tw-9-a", text: "全文請睇 ", marks: [] }, { _type: 'span', _key: "n11-tw-9-b", text: "Oh!爸媽", marks: ['n11-tw-md'] }, { _type: 'span', _key: "n11-tw-9-c", text: "。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n11-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-1-t", text: "每个孩子身边的 24 小时 AI 补习老师", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-2-t", text: "香港亲子媒体《Oh!爸媽》（2026 年 4 月 18 日）深入专访爱秩序湾官立小学，介绍学校如何将 AI 融入日常学习——自 2019 年起 Lango 一直是英语会话练习的核心。崔家祥校长形容 AI 就是「24 小时在线的高水平补习老师」：在许多家庭没有能力请补习的社区，Lango 和 MLang 写作平台帮助学校收窄学习差距，让每位同学站在更公平的起跑线上。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-3",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-3-t", text: "英文：与 Tommy 叔叔开口说", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-4-t", text: "学校在疫情期间率先采用 Lango——当时网课很难互动，用上 Lango 之后同学可以直接与 AI 对话，老师在后台监察参与度和流畅度数据。负责推广应用工作的宋慧玲主任解释，学校选择本地合作伙伴持续优化内容：情境量身订造（校园、旅行主题）、客观统一评估取代五位老师的主观差异、严格内容筛选，以及深受同学欢迎的 AI 角色「Tommy 叔叔」每日推新词、纠正发音并提供运用示例。五年级同学说做功课遇到难题就会找 Tommy 叔叔。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-5",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-5-t", text: "中文：两三分钟收到写作评语", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-6",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-6-t", text: "复课后同一套 AI 辅助模式延伸至中文写作——MLang 平台由港大罗嘉怡教授团队把关，严格对应香港 TSA 和 PS1 评分标准。以前作文评语要等三个星期，如今同学手写作文、拍照 OCR 上传，两三分钟就收到先肯定亮点、再提改善建议的反馈；老师省下大量评改时间，放在课堂总评和个别指导。学校坚持「工具为本」：作文必须手写、考试仍由老师批改，AI 只提供建议。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-7",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-7-t", text: "课堂以外", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-8",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n11-cn-8-t", text: "专访还涵盖学校整体 AI 校园：「野 e-learning」VR360 野外考察平台、同学在 STEM 和 AI 比赛屡获奖项、教大 AI 观课评课系统——全部围绕同一目标：AI 赋能，不取代思考。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n11-cn-9",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n11-cn-md', href: 'https://www.ohpama.com/1016535/' },],
          children: [{ _type: 'span', _key: "n11-cn-9-a", text: "全文请看 ", marks: [] }, { _type: 'span', _key: "n11-cn-9-b", text: "Oh!爸媽", marks: ['n11-cn-md'] }, { _type: 'span', _key: "n11-cn-9-c", text: "。", marks: [] }],
        },
      ],
    },
  },
  {
    id: 12,
    titleKey: 'news.item12.title',
    excerptKey: 'news.item12.excerpt',
    date: 'May 7, 2023',
    author: "Lango · YouTube",
    categoryKey: 'news.category.education',
    imageSrc: '/news-12.jpg',
    href: 'https://www.youtube.com/watch?v=AeAz3u1tv-I',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'youtube',
          _key: "yt12-en",
          videoId: "AeAz3u1tv-I",
          title: "2023 Oi Kwan Cup: online inter-school English speaking competition",
        },
      ],
      "zh-TW": [
        {
          _type: 'youtube',
          _key: "yt12-zh-TW",
          videoId: "AeAz3u1tv-I",
          title: "2023愛官盃 線上校際英文會話比賽",
        },
      ],
      "zh-CN": [
        {
          _type: 'youtube',
          _key: "yt12-zh-CN",
          videoId: "AeAz3u1tv-I",
          title: "2023爱官杯 线上校际英文会话比赛",
        },
      ],
      "ja": [
        {
          _type: 'youtube',
          _key: "yt12-ja",
          videoId: "AeAz3u1tv-I",
          title: "2023 Oi Kwan Cup オンライン英語会話大会",
        },
      ],
      "ms": [
        {
          _type: 'youtube',
          _key: "yt12-ms",
          videoId: "AeAz3u1tv-I",
          title: "Piala Oi Kwan 2023: Pertandingan perbualan Bahasa Inggeris dalam talian",
        },
      ],
      "id": [
        {
          _type: 'youtube',
          _key: "yt12-id",
          videoId: "AeAz3u1tv-I",
          title: "Piala Oi Kwan 2023: Kompetisi percakapan Bahasa Inggris online",
        },
      ],
      "my": [
        {
          _type: 'youtube',
          _key: "yt12-my",
          videoId: "AeAz3u1tv-I",
          title: "၂၀၂၃ Oi Kwan Cup အွန်လိုင်းအင်္ဂလိပ်စကားပြောပြိုင်ပွဲ",
        },
      ],
    },
  },
  {
    id: 13,
    titleKey: 'news.item13.title',
    excerptKey: 'news.item13.excerpt',
    date: 'October 29, 2023',
    author: "Lango · YouTube",
    categoryKey: 'news.category.education',
    imageSrc: '/news-13.jpg',
    href: 'https://www.youtube.com/watch?v=tcbmFzAJ5F0',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'youtube',
          _key: "yt13-en",
          videoId: "tcbmFzAJ5F0",
          title: "Behind the scenes of the 2023 Oi Kwan Cup",
        },
      ],
      "zh-TW": [
        {
          _type: 'youtube',
          _key: "yt13-zh-TW",
          videoId: "tcbmFzAJ5F0",
          title: "2023愛官盃 幕後花絮",
        },
      ],
      "zh-CN": [
        {
          _type: 'youtube',
          _key: "yt13-zh-CN",
          videoId: "tcbmFzAJ5F0",
          title: "2023爱官杯 幕后花絮",
        },
      ],
      "ja": [
        {
          _type: 'youtube',
          _key: "yt13-ja",
          videoId: "tcbmFzAJ5F0",
          title: "2023 Oi Kwan Cup メイキング",
        },
      ],
      "ms": [
        {
          _type: 'youtube',
          _key: "yt13-ms",
          videoId: "tcbmFzAJ5F0",
          title: "Di sebalik tabir Piala Oi Kwan 2023",
        },
      ],
      "id": [
        {
          _type: 'youtube',
          _key: "yt13-id",
          videoId: "tcbmFzAJ5F0",
          title: "Di balik layar Piala Oi Kwan 2023",
        },
      ],
      "my": [
        {
          _type: 'youtube',
          _key: "yt13-my",
          videoId: "tcbmFzAJ5F0",
          title: "၂၀၂၃ Oi Kwan Cup နောက်ကွယ်ဇာတ်လမ်း",
        },
      ],
    },
  },
  {
    id: 14,
    titleKey: 'news.item14.title',
    excerptKey: 'news.item14.excerpt',
    date: 'January 2, 2025',
    author: "Lango · YouTube",
    categoryKey: 'news.category.education',
    imageSrc: '/news-14.jpg',
    href: 'https://www.youtube.com/watch?v=8uh0misaiSM',
    openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'youtube',
          _key: "yt14-en",
          videoId: "8uh0misaiSM",
          title: "Behind the scenes of the 2024 Oi Kwan Cup",
        },
      ],
      "zh-TW": [
        {
          _type: 'youtube',
          _key: "yt14-zh-TW",
          videoId: "8uh0misaiSM",
          title: "2024愛官盃 幕後花絮",
        },
      ],
      "zh-CN": [
        {
          _type: 'youtube',
          _key: "yt14-zh-CN",
          videoId: "8uh0misaiSM",
          title: "2024爱官杯 幕后花絮",
        },
      ],
      "ja": [
        {
          _type: 'youtube',
          _key: "yt14-ja",
          videoId: "8uh0misaiSM",
          title: "2024 Oi Kwan Cup メイキング",
        },
      ],
      "ms": [
        {
          _type: 'youtube',
          _key: "yt14-ms",
          videoId: "8uh0misaiSM",
          title: "Di sebalik tabir Piala Oi Kwan 2024",
        },
      ],
      "id": [
        {
          _type: 'youtube',
          _key: "yt14-id",
          videoId: "8uh0misaiSM",
          title: "Di balik layar Piala Oi Kwan 2024",
        },
      ],
      "my": [
        {
          _type: 'youtube',
          _key: "yt14-my",
          videoId: "8uh0misaiSM",
          title: "၂၀၂၄ Oi Kwan Cup နောက်ကွယ်ဇာတ်လမ်း",
        },
      ],
    },
  },

  {
    id: 15,
    titleKey: 'news.item15.title',
    excerptKey: 'news.item15.excerpt',
    date: 'June 29, 2023',
    author: "HK01",
    categoryKey: 'news.category.education',
    imageSrc: '/news-15.jpg',
    href: 'https://www.hk01.com/%E7%A4%BE%E6%9C%83%E6%96%B0%E8%81%9E/913669/%E7%94%9F%E6%88%90%E5%BC%8F%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E8%A7%A3%E6%B1%BA%E7%94%9F%E6%B4%BB%E5%95%8F%E9%A1%8C-%E6%99%BA%E8%83%BD%E7%89%A9%E7%AE%A1%E5%89%B5%E8%BE%A6%E4%BA%BA-%E6%9C%80%E5%9B%B0%E9%9B%A3%E6%98%AF%E6%8D%89%E4%BD%8F%E7%97%9B%E9%BB%9E',
        openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n15-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-en-1-t", text: "Lango featured in HK01: generative AI solving everyday problems", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-en-2-t", text: "On 29 June 2023, HK01 profiled Hong Kong generative-AI startups in the Cyberport community, and Lango was featured as the English-speaking case: the article describes how Lango uses generative AI to build instant-response teaching features across three conversation scenarios — talking with a virtual exchange student, DSE group discussion practice, and everyday conversation.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-en-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-en-3-t", text: "Lango co-founder Eric Poon (潘浩翔) told HK01 that generative AI lets students practise speaking any time, with instant feedback that no worksheet can give. The feature also covered sister startups using the same technology for property management and customer service — a snapshot of Hong Kong's Cyberport AI wave in mid-2023.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-en-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n15-en-md', href: 'https://www.hk01.com/%E7%A4%BE%E6%9C%83%E6%96%B0%E8%81%9E/913669/%E7%94%9F%E6%88%90%E5%BC%8F%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E8%A7%A3%E6%B1%BA%E7%94%9F%E6%B4%BB%E5%95%8F%E9%A1%8C-%E6%99%BA%E8%83%BD%E7%89%A9%E7%AE%A1%E5%89%B5%E8%BE%A6%E4%BA%BA-%E6%9C%80%E5%9B%B0%E9%9B%A3%E6%98%AF%E6%8D%89%E4%BD%8F%E7%97%9B%E9%BB%9E' },],
          children: [{ _type: 'span', _key: "n15-en-4-a", text: "Read the original HK01 feature ", marks: [] }, { _type: 'span', _key: "n15-en-4-b", text: "here", marks: ['n15-en-md'] }, { _type: 'span', _key: "n15-en-4-c", text: ".", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n15-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-tw-1-t", text: "HK01 專題：生成式 AI 初創，Lango 獲推介", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-tw-2-t", text: "2023 年 6 月 29 日，HK01 專題報道數碼港社群入面應用生成式 AI 嘅香港初創，Lango 作為英語會話代表被介紹：文章講到 Lango 用生成式 AI 建立即時回應嘅教學功能，涵蓋三個會話場景——同虛擬交換生對話、DSE 小組討論練習、同日常生活會話。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-tw-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-tw-3-t", text: "Lango 聯合創辦人潘浩翔（Eric Poon）喺報道中講到，生成式 AI 令同學隨時隨地都可以開口練英語，即時回饋係傳統練習冇嘅能力。同一篇專題亦介紹咗用同一技術做物業管理同客戶服務嘅初創，係 2023 年年中香港數碼港 AI 浪潮嘅一頁快照。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-tw-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n15-tw-md', href: 'https://www.hk01.com/%E7%A4%BE%E6%9C%83%E6%96%B0%E8%81%9E/913669/%E7%94%9F%E6%88%90%E5%BC%8F%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E8%A7%A3%E6%B1%BA%E7%94%9F%E6%B4%BB%E5%95%8F%E9%A1%8C-%E6%99%BA%E8%83%BD%E7%89%A9%E7%AE%A1%E5%89%B5%E8%BE%A6%E4%BA%BA-%E6%9C%80%E5%9B%B0%E9%9B%A3%E6%98%AF%E6%8D%89%E4%BD%8F%E7%97%9B%E9%BB%9E' },],
          children: [{ _type: 'span', _key: "n15-tw-4-a", text: "原文請睇 ", marks: [] }, { _type: 'span', _key: "n15-tw-4-b", text: "HK01", marks: ['n15-tw-md'] }, { _type: 'span', _key: "n15-tw-4-c", text: "。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n15-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-cn-1-t", text: "HK01 专题：生成式 AI 初创，Lango 获推介", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-cn-2-t", text: "2023 年 6 月 29 日，HK01 专题报道数码港社群内应用生成式 AI 的香港初创，Lango 作为英语会话代表被介绍：文章讲到 Lango 用生成式 AI 建立即时回应的教学功能，涵盖三个会话场景——与虚拟交换生对话、DSE 小组讨论练习、和日常生活会话。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-cn-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n15-cn-3-t", text: "Lango 联合创办人潘浩翔（Eric Poon）在报道中讲到，生成式 AI 令同学随时随地都可以开口练英语，即时回馈是传统练习没有的能力。同一篇专题亦介绍了用同一技术做物业管理和客户服务的初创，是 2023 年年中香港数码港 AI 浪潮的一页快照。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n15-cn-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n15-cn-md', href: 'https://www.hk01.com/%E7%A4%BE%E6%9C%83%E6%96%B0%E8%81%9E/913669/%E7%94%9F%E6%88%90%E5%BC%8F%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E8%A7%A3%E6%B1%BA%E7%94%9F%E6%B4%BB%E5%95%8F%E9%A1%8C-%E6%99%BA%E8%83%BD%E7%89%A9%E7%AE%A1%E5%89%B5%E8%BE%A6%E4%BA%BA-%E6%9C%80%E5%9B%B0%E9%9B%A3%E6%98%AF%E6%8D%89%E4%BD%8F%E7%97%9B%E9%BB%9E' },],
          children: [{ _type: 'span', _key: "n15-cn-4-a", text: "原文请看 ", marks: [] }, { _type: 'span', _key: "n15-cn-4-b", text: "HK01", marks: ['n15-cn-md'] }, { _type: 'span', _key: "n15-cn-4-c", text: "。", marks: [] }],
        },
      ],
    },
  },
  {
    id: 16,
    titleKey: 'news.item16.title',
    excerptKey: 'news.item16.excerpt',
    date: 'July 8, 2023',
    author: "TVB · 創科導航",
    categoryKey: 'news.category.education',
    imageSrc: '/news-16.jpg',
    href: 'https://www.mytvsuper.com/tc/programme/innovationgps_110004/%E5%89%B5%E7%A7%91%E5%B0%8E%E8%88%AA/',
        openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n16-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-en-1-t", text: "TVB Innovation GPS (創科導航): Lango on air", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-en-2-t", text: "On 8 July 2023, Lango was featured on TVB's technology programme Innovation GPS (創科導航), the channel's flagship show on Hong Kong innovation and technology. The episode introduced how local startups apply AI, with Lango's AI English speaking practice shown at work in Hong Kong classrooms.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-en-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-en-3-t", text: "By mid-2023 Lango's AI speaking trainer — built around virtual characters such as the exchange-student buddy and the AI English teacher — had spread through word of mouth across dozens of local primary schools. The TVB feature brought that story to a citywide television audience.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-en-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n16-en-md', href: 'https://www.mytvsuper.com/tc/programme/innovationgps_110004/%E5%89%B5%E7%A7%91%E5%B0%8E%E8%88%AA/' },],
          children: [{ _type: 'span', _key: "n16-en-4-a", text: "The programme archive is on ", marks: [] }, { _type: 'span', _key: "n16-en-4-b", text: "myTV SUPER", marks: ['n16-en-md'] }, { _type: 'span', _key: "n16-en-4-c", text: ".", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n16-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-tw-1-t", text: "TVB 創科導航：Lango 電視首秀", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-tw-2-t", text: "2023 年 7 月 8 日，Lango 登上無綫電視科技節目《創科導航》——TVB 介紹香港創新科技嘅旗艦節目。該集介紹本地初創點樣應用 AI，Lango 嘅 AI 英語會話訓練喺香港課堂實戰應用被搬上螢幕。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-tw-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-tw-3-t", text: "2023 年年中，Lango 以虛擬角色（交換生 Buddy 同 AI 英文老師）做核心嘅會話訓練已經靠口碑傳入幾十間本地小學。TVB 呢集專題將呢個故事帶俾全香港電視觀眾。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-tw-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n16-tw-md', href: 'https://www.mytvsuper.com/tc/programme/innovationgps_110004/%E5%89%B5%E7%A7%91%E5%B0%8E%E8%88%AA/' },],
          children: [{ _type: 'span', _key: "n16-tw-4-a", text: "節目存檔喺 ", marks: [] }, { _type: 'span', _key: "n16-tw-4-b", text: "myTV SUPER", marks: ['n16-tw-md'] }, { _type: 'span', _key: "n16-tw-4-c", text: "。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n16-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-cn-1-t", text: "TVB 创科导航：Lango 电视首秀", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-cn-2-t", text: "2023 年 7 月 8 日，Lango 登上无线电视科技节目《创科导航》——TVB 介绍香港创新科技的旗舰节目。该集介绍本地初创如何应用 AI，Lango 的 AI 英语会话训练在香港课堂实战应用被搬上荧幕。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-cn-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n16-cn-3-t", text: "2023 年年中，Lango 以虚拟角色（交换生 Buddy 和 AI 英文老师）为核心的语言训练已经靠口碑传入几十间本地小学。TVB 这集专题将这个故事带给全香港电视观众。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n16-cn-4",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n16-cn-md', href: 'https://www.mytvsuper.com/tc/programme/innovationgps_110004/%E5%89%B5%E7%A7%91%E5%B0%8E%E8%88%AA/' },],
          children: [{ _type: 'span', _key: "n16-cn-4-a", text: "节目存档在 ", marks: [] }, { _type: 'span', _key: "n16-cn-4-b", text: "myTV SUPER", marks: ['n16-cn-md'] }, { _type: 'span', _key: "n16-cn-4-c", text: "。", marks: [] }],
        },
      ],
    },
  },
  {
    id: 17,
    titleKey: 'news.item17.title',
    excerptKey: 'news.item17.excerpt',
    date: 'July 7, 2023',
    author: "信報 EJ Tech · 創科教室",
    categoryKey: 'news.category.education',
    imageSrc: '/news-17.jpg',
    href: 'https://www.ejtech.ai/%E9%A6%99%E6%B8%AF/%E6%B8%AF%E7%94%A2ai%E7%A8%8B%E5%BC%8F%E7%B7%B4%E8%8B%B1%E6%96%87%E6%9C%83%E8%A9%B1-%E5%AF%93%E9%81%8A%E6%88%B2%E6%96%BC%E5%AD%B8%E7%BF%92-35%E9%96%93%E5%B0%8F%E5%AD%B8%E6%8E%A1%E7%94%A8/',
        openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n17-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-en-1-t", text: "HKEJ EJ Tech: home-grown AI app for English speaking, adopted by 35 primary schools", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-en-2-t", text: "On 7 July 2023, the Hong Kong Economic Journal's EJ Tech column (創科教室) ran an interview with Lango's two co-founders — CEO Eric Poon (潘浩翔) and CTO Tom Tong (黃首淮) — on how a home-grown AI app is turning spoken English practice into a game. At the time, Lango had already been adopted by 35 local government and aided primary schools, with about 2,500 students using the app.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-en-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-en-3-t", text: "The founders explained how they trained their own models on ChatGPT — including a 9-year-old native-English virtual exchange student that pupils chat with as if swapping schools — and how conversation topics are restricted to keep children safe from sensitive content. They also described how different AI models serve different needs: pronunciation accuracy for primary pupils, group discussion drills for DSE students, and presentation practice for tertiary learners.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-en-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-en-4-t", text: "The story credits a proactive school principal with opening the door: word of mouth spread Lango across local schools, and the team observed that schools with thinner teaching resources accepted the tool most readily, with mid-to-lower-band students improving most visibly.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-en-5",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n17-en-md', href: 'https://www.ejtech.ai/%E9%A6%99%E6%B8%AF/%E6%B8%AF%E7%94%A2ai%E7%A8%8B%E5%BC%8F%E7%B7%B4%E8%8B%B1%E6%96%87%E6%9C%83%E8%A9%B1-%E5%AF%93%E9%81%8A%E6%88%B2%E6%96%BC%E5%AD%B8%E7%BF%92-35%E9%96%93%E5%B0%8F%E5%AD%B8%E6%8E%A1%E7%94%A8/' },],
          children: [{ _type: 'span', _key: "n17-en-5-a", text: "Read the EJ Tech interview ", marks: [] }, { _type: 'span', _key: "n17-en-5-b", text: "here", marks: ['n17-en-md'] }, { _type: 'span', _key: "n17-en-5-c", text: ".", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n17-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-tw-1-t", text: "信報 EJ Tech 創科教室：港產 AI 程式練英文會話，35 間小學採用", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-tw-2-t", text: "2023 年 7 月 7 日，信報 EJ Tech 創科教室專訪 Lango 兩位聯合創辦人——行政總裁潘浩翔（Eric Poon）同技術總監黃首淮（Tom Tong），講港產 AI 應用程式點樣寓遊戲於學習，訓練英文會話。當時 Lango 已經獲 35 間本地官立、津貼小學採用，約 2,500 名學生使用。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-tw-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-tw-3-t", text: "兩位創辦人解釋點樣用 ChatGPT 訓練自家模型——包括一個大約 9 歲嘅外籍小朋友模型，同學仔可以當自己係「交換生」同佢談天說地；會話內容亦施加限制，避免涉及政治、宗教等敏感話題。團隊仲因應唔同需要訓練唔同 AI 模型：小學生重發音準確、DSE 學生練分組討論、專上學生練演說。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-tw-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-tw-4-t", text: "報道提到，幸得一位校長不吝推介，產品由此打開銷路，靠口碑傳開去；團隊發現師資稍為不足嘅學校對呢類教學工具接受能力較高，水平中下游嘅學生進步最明顯。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-tw-5",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n17-tw-md', href: 'https://www.ejtech.ai/%E9%A6%99%E6%B8%AF/%E6%B8%AF%E7%94%A2ai%E7%A8%8B%E5%BC%8F%E7%B7%B4%E8%8B%B1%E6%96%87%E6%9C%83%E8%A9%B1-%E5%AF%93%E9%81%8A%E6%88%B2%E6%96%BC%E5%AD%B8%E7%BF%92-35%E9%96%93%E5%B0%8F%E5%AD%B8%E6%8E%A1%E7%94%A8/' },],
          children: [{ _type: 'span', _key: "n17-tw-5-a", text: "原文請睇 ", marks: [] }, { _type: 'span', _key: "n17-tw-5-b", text: "EJ Tech", marks: ['n17-tw-md'] }, { _type: 'span', _key: "n17-tw-5-c", text: "。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n17-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-cn-1-t", text: "信报 EJ Tech 创科教室：港产 AI 程式练英文会话，35 间小学采用", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-cn-2-t", text: "2023 年 7 月 7 日，信报 EJ Tech 创科教室专访 Lango 两位联合创办人——行政总裁潘浩翔（Eric Poon）和技术总监黄首淮（Tom Tong），讲港产 AI 应用程式如何寓游戏于学习，训练英文会话。当时 Lango 已获 35 间本地官立、津贴小学采用，约 2,500 名学生使用。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-cn-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-cn-3-t", text: "两位创办人解释如何用 ChatGPT 训练自家模型——包括一个大约 9 岁的外籍小朋友模型，同学仔可以当自己是「交换生」和他谈天说地；会话内容亦施加限制，避免涉及政治、宗教等敏感话题。团队亦因应不同需要训练不同 AI 模型：小学生重发音准确、DSE 学生练分组讨论、专上学生练演说。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-cn-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n17-cn-4-t", text: "报道提到，幸得一位校长不吝推介，产品由此打开销路，靠口碑传开去；团队发现师资稍为不足的学校对这类教学工具接受能力较高，水平中下游的学生进步最明显。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n17-cn-5",
          style: 'normal',
          markDefs: [{ _type: 'link', _key: 'n17-cn-md', href: 'https://www.ejtech.ai/%E9%A6%99%E6%B8%AF/%E6%B8%AF%E7%94%A2ai%E7%A8%8B%E5%BC%8F%E7%B7%B4%E8%8B%B1%E6%96%87%E6%9C%83%E8%A9%B1-%E5%AF%93%E9%81%8A%E6%88%B2%E6%96%BC%E5%AD%B8%E7%BF%92-35%E9%96%93%E5%B0%8F%E5%AD%B8%E6%8E%A1%E7%94%A8/' },],
          children: [{ _type: 'span', _key: "n17-cn-5-a", text: "原文请看 ", marks: [] }, { _type: 'span', _key: "n17-cn-5-b", text: "EJ Tech", marks: ['n17-cn-md'] }, { _type: 'span', _key: "n17-cn-5-c", text: "。", marks: [] }],
        },
      ],
    },
  },
  {
    id: 18,
    titleKey: 'news.item18.title',
    excerptKey: 'news.item18.excerpt',
    date: 'December 15, 2023',
    author: "信報 EJ Tech · 創科教室",
    categoryKey: 'news.category.education',
    imageSrc: '/news-18.jpg',
        openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n18-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-en-1-t", text: "HKEJ EJ Tech 創科教室: Lango, December 2023", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-en-2-t", text: "On 15 December 2023, the Hong Kong Economic Journal's EJ Tech (創科教室) again put Lango in print — closing out a 2023 in which the home-grown English-speaking AI moved from pilot classrooms to a multi-school footprint.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-en-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-en-3-t", text: "Across 2023 Lango's milestones included the first Oi Kwan Cup (愛官盃) online inter-school English speaking competition, coverage by HK01, TVB and HKEJ, and growing adoption by local primary schools — all reported by EJ Tech's weekly startup column.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-en-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-en-4-t", text: "The column (archived on hkej.com) rounds off the year with Lango among Hong Kong's featured education-technology startups.", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n18-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-tw-1-t", text: "信報 EJ Tech 創科教室：Lango，2023 年 12 月", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-tw-2-t", text: "2023 年 12 月 15 日，信報 EJ Tech 創科教室再次報道 Lango——為 2023 年做總結：呢一年，港產 AI 英語會話平台由試點課堂走到多間學校採用。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-tw-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-tw-3-t", text: "2023 年 Lango 嘅里程碑包括第一屆愛官盃線上校際英文會話比賽、HK01、TVB 同信報先後報道，本地小學採用持續增長——全部由 EJ Tech 每週初創專欄記錄。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-tw-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-tw-4-t", text: "專欄存檔喺 hkej.com，Lango 同其他香港教育科技初創一齊為呢年收結。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n18-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-cn-1-t", text: "信报 EJ Tech 创科教室：Lango，2023 年 12 月", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-cn-2-t", text: "2023 年 12 月 15 日，信报 EJ Tech 创科教室再次报道 Lango——为 2023 年做总结：这一年，港产 AI 英语会话平台由试点课堂走到多间学校采用。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-cn-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-cn-3-t", text: "2023 年 Lango 的里程碑包括第一届爱官杯线上校际英文会话比赛、HK01、TVB 和信报先后报道，本地小学采用持续增长——全部由 EJ Tech 每周初创专栏记录。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n18-cn-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n18-cn-4-t", text: "专栏存档在 hkej.com，Lango 和其他香港教育科技初创一起为这年收结。", marks: [] }],
        },
      ],
    },
  },
  {
    id: 19,
    titleKey: 'news.item19.title',
    excerptKey: 'news.item19.excerpt',
    date: 'January 29, 2024',
    author: "CR 903 · 知薰E",
    categoryKey: 'news.category.education',
    imageSrc: '/news-19.jpg',
        openInDetail: true,
    alwaysInclude: true,
    body: {
      "en": [
        {
          _type: 'block',
          _key: "n19-en-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-en-1-t", text: "On air: Lango on RTHK 903 知薰E", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-en-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-en-2-t", text: "From 29 to 31 January 2024, Lango joined Commercial Radio (RTHK-equivalent CR) hit channel 903 on 朱薰's programme 知薰E — a bite-size show that introduces fresh and interesting things to listeners during the lunch hour.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-en-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-en-3-t", text: "The radio feature introduced Lango's AI English speaking practice to a mainstream audience beyond the classroom: how children practise conversations with AI characters, get instant pronunciation feedback, and build confidence to speak English out loud.", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-en-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-en-4-t", text: "Radio is where Hong Kong parents live — being invited onto 903 marked Lango's move from school tool to household name.", marks: [] }],
        },
      ],
      "zh-TW": [
        {
          _type: 'block',
          _key: "n19-tw-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-tw-1-t", text: "電台首秀：Lango 上商台 903 知薰E", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-tw-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-tw-2-t", text: "2024 年 1 月 29 至 31 日，Lango 登上商業電台叱咤 903 朱薰嘅《知薰E》——一個喺午飯時段介紹新鮮有趣事物嘅節目。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-tw-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-tw-3-t", text: "電台專題向課堂以外嘅大眾聽眾介紹 Lango 嘅 AI 英語會話練習：小朋友點樣同 AI 角色練對話、即時收到發音回饋、慢慢建立開口講英文嘅信心。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-tw-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-tw-4-t", text: "電台係香港家長嘅地盤——獲邀上 903，代表 Lango 由學校工具走向大眾認知。", marks: [] }],
        },
      ],
      "zh-CN": [
        {
          _type: 'block',
          _key: "n19-cn-1",
          style: 'h2',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-cn-1-t", text: "电台首秀：Lango 上商台 903 知薰E", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-cn-2",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-cn-2-t", text: "2024 年 1 月 29 至 31 日，Lango 登上商业电台叱咤 903 朱薰的《知薰E》——一个在午饭时段介绍新鲜有趣事物的节目。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-cn-3",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-cn-3-t", text: "电台专题向课堂以外的大众听众介绍 Lango 的 AI 英语会话练习：小朋友如何和 AI 角色练对话、即时收到发音反馈、慢慢建立开口讲英文的信心。", marks: [] }],
        },
        {
          _type: 'block',
          _key: "n19-cn-4",
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: "n19-cn-4-t", text: "电台是香港家长的地盘——获邀上 903，代表 Lango 由学校工具走向大众认知。", marks: [] }],
        },
      ],
    },
  }

]
