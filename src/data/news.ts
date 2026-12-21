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
]
