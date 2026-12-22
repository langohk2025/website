import type { LocalizedValue } from '@/lib/sanity.locales'
import type { LanguageCode } from '@/lib/languages'
import type { PortableTextBlock } from '@portabletext/types'

type NewsTextOverride = {
  title: LocalizedValue
  excerpt: LocalizedValue
  body?: Partial<Record<LanguageCode, Array<PortableTextBlock | { _type: string; [key: string]: unknown }>>>
}

const allLocales = (
  en: string,
  zhTW: string,
  zhCN: string,
  ja: string,
  ms: string,
  id: string,
  my: string
): LocalizedValue => ({
  en,
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  ja,
  ms,
  id,
  my,
})

function articleBody(
  key: string,
  headingOne: string,
  copyOne: string,
  headingTwo: string,
  copyTwo: string,
  headingThree: string,
  copyThree: string
): PortableTextBlock[] {
  return [
    ['h2', `${key}-one-heading`, headingOne],
    ['normal', `${key}-one-copy`, copyOne],
    ['h2', `${key}-two-heading`, headingTwo],
    ['normal', `${key}-two-copy`, copyTwo],
    ['h2', `${key}-three-heading`, headingThree],
    ['normal', `${key}-three-copy`, copyThree],
  ].map(([style, blockKey, text]) => ({
    _type: 'block',
    _key: blockKey,
    style,
    markDefs: [],
    children: [{ _type: 'span', _key: `${blockKey}-text`, text, marks: [] }],
  })) as PortableTextBlock[]
}

/**
 * Recent LinkedIn updates arrived in the CMS with copied English in every
 * locale field. Keep their authored CMS records intact and supply the missing
 * localized presentation copy here.
 */
export const newsTextOverrides: Record<string, NewsTextOverride> = {
  '8': {
    title: {},
    excerpt: {},
    body: {
      en: articleBody('star-en', 'A five-year AI learning journey', 'Aldrich Bay Government Primary School has been exploring how AI can make learning more personal, practical and engaging. LANGO’s AI conversation robot, including the familiar Uncle Tommy character, gives students more opportunities to practise English speaking beyond the usual limits of lesson time.', 'Technology that supports teachers', 'The school is also using AI tools to help teachers understand students’ learning needs more clearly. Writing feedback and classroom-insight tools can surface patterns in grammar, vocabulary, structure, participation and lesson design, helping teachers plan more focused support.', 'Helping children think, not just use AI', 'The goal is not for AI to think on a child’s behalf. It is to help children question information, ask better questions, protect privacy and use technology responsibly while keeping real-life experience, curiosity and creativity at the centre of learning.'),
      'zh-TW': articleBody('star-zhtw', '五年的 AI 教育探索', '愛秩序灣官立小學一直探索如何用 AI 令學習更個人化、更實用、更投入。LANGO 的 AI 對話機械人，包括學生熟悉的 Tommy 叔叔，讓學生突破課堂時間限制，有更多機會練習英語口語。', '用科技支援老師', '學校亦運用 AI 工具，協助老師更清楚了解學生的學習需要。寫作回饋及課堂分析工具可呈現學生在文法、詞彙、結構、課堂參與及教學設計上的學習模式，讓老師安排更有針對性的支援。', '教小朋友思考，而不只是使用 AI', '重點不是讓 AI 代替小朋友思考，而是幫助他們辨別資訊、提出更好的問題、保護私隱，以及負責任地使用科技，同時把真實體驗、好奇心和創意放在學習的核心。'),
      'zh-CN': articleBody('star-zhcn', '五年的 AI 教育探索', '爱秩序湾官立小学一直探索如何用 AI 让学习更个性化、更实用、更投入。LANGO 的 AI 对话机器人，包括学生熟悉的 Tommy 叔叔，让学生突破课堂时间限制，有更多机会练习英语口语。', '用科技支持教师', '学校也运用 AI 工具，协助教师更清楚了解学生的学习需要。写作反馈及课堂分析工具可呈现学生在语法、词汇、结构、课堂参与及教学设计上的学习模式，让教师安排更有针对性的支持。', '教孩子思考，而不只是使用 AI', '重点不是让 AI 代替孩子思考，而是帮助他们辨别信息、提出更好的问题、保护隐私，以及负责任地使用科技，同时把真实体验、好奇心和创造力放在学习的核心。'),
      ja: articleBody('star-ja', '5年間のAI教育の歩み', '愛秩序湾官立小学校は、AIを活用して学びをより個別的で実践的、そして意欲的なものにする取り組みを続けています。子どもたちに親しまれているUncle Tommyを含むLANGOのAI会話ロボットは、授業時間の枠を超えて英語スピーキングを練習する機会を提供します。', '教師を支えるテクノロジー', '学校は、教師が生徒の学習ニーズをより明確に把握できるようAIツールも活用しています。ライティングのフィードバックや授業分析ツールは、文法、語彙、構成、参加状況、授業設計の傾向を示し、より的を絞った支援の計画に役立ちます。', 'AIを使うだけでなく、考える力を育てる', '目的はAIに子どもの代わりに考えさせることではありません。情報を問い直し、より良い質問をし、プライバシーを守り、責任を持ってテクノロジーを使う力を育てながら、実体験、好奇心、創造性を学びの中心に置くことです。'),
      ms: articleBody('star-ms', 'Lima tahun perjalanan pendidikan AI', 'Aldrich Bay Government Primary School meneroka cara AI menjadikan pembelajaran lebih peribadi, praktikal dan menarik. Robot perbualan AI LANGO, termasuk watak Uncle Tommy yang dikenali murid, memberi lebih banyak peluang untuk berlatih bertutur dalam bahasa Inggeris melangkaui masa kelas biasa.', 'Teknologi yang menyokong guru', 'Sekolah juga menggunakan alat AI untuk membantu guru memahami keperluan pembelajaran murid dengan lebih jelas. Maklum balas penulisan dan alat analisis bilik darjah dapat menunjukkan corak dalam tatabahasa, kosa kata, struktur, penyertaan dan reka bentuk pengajaran supaya guru boleh merancang sokongan yang lebih tepat.', 'Membantu kanak-kanak berfikir, bukan sekadar menggunakan AI', 'Matlamatnya bukan untuk AI berfikir bagi pihak kanak-kanak. Ia adalah untuk membantu mereka menilai maklumat, bertanya soalan yang lebih baik, melindungi privasi dan menggunakan teknologi secara bertanggungjawab sambil mengekalkan pengalaman sebenar, rasa ingin tahu dan kreativiti sebagai teras pembelajaran.'),
      id: articleBody('star-id', 'Lima tahun perjalanan pendidikan AI', 'Aldrich Bay Government Primary School mengeksplorasi cara AI membuat pembelajaran lebih personal, praktis, dan menarik. Robot percakapan AI LANGO, termasuk karakter Uncle Tommy yang akrab bagi siswa, memberi lebih banyak kesempatan untuk berlatih berbicara bahasa Inggris melampaui waktu kelas biasa.', 'Teknologi yang mendukung guru', 'Sekolah juga menggunakan alat AI untuk membantu guru memahami kebutuhan belajar siswa dengan lebih jelas. Umpan balik tulisan dan alat analisis kelas dapat menunjukkan pola dalam tata bahasa, kosakata, struktur, partisipasi, dan desain pembelajaran sehingga guru dapat merencanakan dukungan yang lebih tepat.', 'Membantu anak berpikir, bukan hanya menggunakan AI', 'Tujuannya bukan agar AI berpikir atas nama anak. Tujuannya adalah membantu mereka menilai informasi, mengajukan pertanyaan yang lebih baik, melindungi privasi, dan menggunakan teknologi secara bertanggung jawab sambil menjaga pengalaman nyata, rasa ingin tahu, dan kreativitas sebagai inti pembelajaran.'),
      my: articleBody('star-my', 'AI ပညာရေး ခရီးစဉ် ငါးနှစ်', 'Aldrich Bay Government Primary School သည် AI ကို အသုံးပြုပြီး သင်ယူမှုကို ပိုမိုကိုယ်ပိုင်ဆန်၊ လက်တွေ့ကျပြီး စိတ်ဝင်စားဖွယ်ကောင်းအောင် လေ့လာလျက်ရှိသည်။ ကျောင်းသားများရင်းနှီးသော Uncle Tommy ပါဝင်သည့် LANGO AI စကားပြောစက်က ပုံမှန်စာသင်ချိန်ထက် ကျော်လွန်ပြီး အင်္ဂလိပ်စကားပြော လေ့ကျင့်ရန် အခွင့်အရေးများ ပိုမိုပေးသည်။', 'ဆရာများကို ပံ့ပိုးပေးသော နည်းပညာ', 'ကျောင်းသည် ဆရာများက ကျောင်းသားများ၏ သင်ယူမှုလိုအပ်ချက်ကို ပိုမိုရှင်းလင်းစွာ နားလည်နိုင်ရန် AI ကိရိယာများကိုလည်း အသုံးပြုသည်။ စာရေးသားမှုတုံ့ပြန်ချက်နှင့် စာသင်ခန်းခွဲခြမ်းစိတ်ဖြာမှုက သဒ္ဒါ၊ ဝေါဟာရ၊ ဖွဲ့စည်းပုံ၊ ပါဝင်မှုနှင့် သင်ကြားရေးဒီဇိုင်းတို့၏ ပုံစံများကို ဖော်ပြပေးသည်။', 'AI ကို သုံးရုံမက စဉ်းစားတတ်အောင် ကူညီခြင်း', 'ရည်ရွယ်ချက်မှာ AI ကို ကလေးများအစား စဉ်းစားခိုင်းရန် မဟုတ်ပါ။ သတင်းအချက်အလက်ကို စိစစ်ရန်၊ ပိုကောင်းသော မေးခွန်းများ မေးရန်၊ ကိုယ်ရေးအချက်အလက်ကို ကာကွယ်ရန်နှင့် နည်းပညာကို တာဝန်ယူစွာ အသုံးပြုရန် ကူညီပေးခြင်းဖြစ်သည်။'),
    },
  },
  'linkedin-7498193064155357184': {
    title: allLocales(
      'Big thanks to everyone who visited our booth at the Kansai Educational ICT Exhibition 2026 in Osaka! 🇯🇵✨',
      '衷心感謝每一位到訪大阪關西教育 ICT 展 2026 Lango 攤位的朋友！🇯🇵✨',
      '衷心感谢每一位到访大阪关西教育 ICT 展 2026 Lango 展位的朋友！🇯🇵✨',
      '大阪で開催された関西教育ICT展 2026のLangoブースにお越しいただいた皆さま、本当にありがとうございました！🇯🇵✨',
      'Terima kasih kepada semua yang mengunjungi reruai Lango di Pameran ICT Pendidikan Kansai 2026 di Osaka! 🇯🇵✨',
      'Terima kasih kepada semua yang mengunjungi stan Lango di Pameran ICT Pendidikan Kansai 2026 di Osaka! 🇯🇵✨',
      'အိုဆာကာရှိ Kansai Educational ICT Exhibition 2026 တွင် Lango booth သို့ လာရောက်ခဲ့ကြသူအားလုံးကို အထူးကျေးဇူးတင်ပါတယ်! 🇯🇵✨'
    ),
    excerpt: allLocales(
      'Thank you to everyone who visited our booth in Osaka. The Lango Japan Team created a fantastic showcase of our EdTech solutions.',
      '感謝各位到訪我們大阪攤位。Lango 日本團隊出色地展示了我們的教育科技方案。',
      '感谢各位到访我们的大阪展位。Lango 日本团队出色地展示了我们的教育科技方案。',
      '大阪のブースにお越しいただいた皆さま、ありがとうございました。Lango Japan Teamが教育テクノロジーのソリューションを素晴らしく紹介しました。',
      'Terima kasih kepada semua yang mengunjungi reruai kami di Osaka. Pasukan Lango Jepun telah mempersembahkan penyelesaian EdTech kami dengan hebat.',
      'Terima kasih kepada semua yang mengunjungi stan kami di Osaka. Tim Lango Jepang menampilkan solusi EdTech kami dengan sangat baik.',
      'အိုဆာကာရှိ booth သို့ လာရောက်ခဲ့ကြသူအားလုံးကို ကျေးဇူးတင်ပါတယ်။ Lango Japan Team က ကျွန်ုပ်တို့၏ EdTech ဖြေရှင်းချက်များကို အလွန်ကောင်းမွန်စွာ ပြသခဲ့ပါတယ်။'
    ),
  },
  'linkedin-7405186814673686528': {
    title: allLocales(
      'Lango CEO Eric Poon shares how AI can enhance language learning at Ho Lap Primary School',
      'Lango CEO 潘昭賢於可立小學分享 AI 如何提升語言學習',
      'Lango CEO 潘昭贤于可立小学分享 AI 如何提升语言学习',
      'Lango CEOのEric Poonが可立小学校でAIによる言語学習の可能性を紹介',
      'CEO Lango, Eric Poon berkongsi cara AI boleh memperkukuh pembelajaran bahasa di Ho Lap Primary School',
      'CEO Lango, Eric Poon, berbagi bagaimana AI dapat meningkatkan pembelajaran bahasa di Ho Lap Primary School',
      'Lango CEO Eric Poon သည် Ho Lap Primary School တွင် AI က ဘာသာစကားသင်ယူမှုကို မည်သို့ မြှင့်တင်နိုင်သည်ကို မျှဝေခဲ့သည်'
    ),
    excerpt: allLocales(
      'Thank you to Ho Lap Primary School for inviting our CEO, Eric Poon, to share insights on how AI can enhance language learning.',
      '感謝嗇色園主辦可立小學邀請我們的 CEO 潘昭賢，分享 AI 如何提升語言學習的見解。',
      '感谢嗇色园主办可立小学邀请我们的 CEO 潘昭贤，分享 AI 如何提升语言学习的见解。',
      '可立小学校からのご招待に感謝します。CEOのEric Poonが、AIが言語学習をどう高められるかについて知見を共有しました。',
      'Terima kasih kepada Ho Lap Primary School kerana menjemput CEO kami, Eric Poon, untuk berkongsi pandangan tentang cara AI boleh memperkukuh pembelajaran bahasa.',
      'Terima kasih kepada Ho Lap Primary School yang telah mengundang CEO kami, Eric Poon, untuk berbagi wawasan tentang bagaimana AI dapat meningkatkan pembelajaran bahasa.',
      'AI က ဘာသာစကားသင်ယူမှုကို မည်သို့ မြှင့်တင်နိုင်သည်ကို CEO Eric Poon မျှဝေရန် ဖိတ်ခေါ်ပေးခဲ့သည့် Ho Lap Primary School အား ကျေးဇူးတင်ပါတယ်။'
    ),
  },
  'linkedin-7397156871469621248': {
    title: allLocales(
      'Lango School at GESS 2025 in Dubai',
      'Lango School 參與杜拜 GESS 2025',
      'Lango School 参与迪拜 GESS 2025',
      'Lango School、ドバイのGESS 2025に参加',
      'Lango School di GESS 2025, Dubai',
      'Lango School di GESS 2025, Dubai',
      'Lango School သည် Dubai ရှိ GESS 2025 တွင် ပါဝင်ခဲ့သည်'
    ),
    excerpt: allLocales(
      'Lango School had a great time at GESS 2025 in Dubai. Thank you to Projection House for the booth space and generous support as we shared our EdTech solution.',
      'Lango School 於杜拜 GESS 2025 度過了精彩時光。感謝 Projection House 提供攤位空間和大力支持，讓我們分享教育科技方案。',
      'Lango School 在迪拜 GESS 2025 度过了精彩时光。感谢 Projection House 提供展位空间和大力支持，让我们分享教育科技方案。',
      'Lango SchoolはドバイのGESS 2025で素晴らしい時間を過ごしました。教育テクノロジーのソリューションを紹介するためのブーススペースと温かい支援をくださったProjection Houseに感謝します。',
      'Lango School menikmati pengalaman hebat di GESS 2025, Dubai. Terima kasih kepada Projection House atas ruang reruai dan sokongan besar ketika kami memperkenalkan penyelesaian EdTech kami.',
      'Lango School menikmati pengalaman yang luar biasa di GESS 2025, Dubai. Terima kasih kepada Projection House atas ruang stan dan dukungan besar saat kami memperkenalkan solusi EdTech kami.',
      'Lango School သည် Dubai ရှိ GESS 2025 တွင် အချိန်ကောင်းခဲ့ပါတယ်။ ကျွန်ုပ်တို့၏ EdTech ဖြေရှင်းချက်ကို မျှဝေနိုင်ရန် booth နေရာနှင့် ပံ့ပိုးမှု ပေးခဲ့သည့် Projection House အား ကျေးဇူးတင်ပါတယ်။'
    ),
  },
  'linkedin-7393635548868993024': {
    title: allLocales(
      'Congratulations to Active Floor and Lango on an amazing EduTech Show 2025',
      '祝賀 Active Floor 與 Lango 於 EduTech Show 2025 大獲成功',
      '祝贺 Active Floor 与 Lango 于 EduTech Show 2025 大获成功',
      'Active FloorとLangoのEduTech Show 2025での素晴らしい成功を祝福',
      'Tahniah kepada Active Floor dan Lango atas kejayaan hebat di EduTech Show 2025',
      'Selamat kepada Active Floor dan Lango atas kesuksesan luar biasa di EduTech Show 2025',
      'EduTech Show 2025 တွင် Active Floor နှင့် Lango တို့၏ အောင်မြင်မှုအတွက် ဂုဏ်ယူပါတယ်'
    ),
    excerpt: allLocales(
      'Congratulations and thank you to our Singapore partner, Active Floor, for an amazing EduTech Show 2025.',
      '祝賀並感謝我們的新加坡合作夥伴 Active Floor，於 EduTech Show 2025 取得出色成果。',
      '祝贺并感谢我们的新加坡合作伙伴 Active Floor，于 EduTech Show 2025 取得出色成果。',
      'シンガポールのパートナー、Active Floorとともに、EduTech Show 2025で素晴らしい成果をあげられたことを祝福し感謝します。',
      'Tahniah dan terima kasih kepada rakan kongsi kami di Singapura, Active Floor, atas pencapaian cemerlang di EduTech Show 2025.',
      'Selamat dan terima kasih kepada mitra kami di Singapura, Active Floor, atas pencapaian luar biasa di EduTech Show 2025.',
      'EduTech Show 2025 တွင် အလွန်ကောင်းမွန်သော အောင်မြင်မှုအတွက် စင်္ကာပူမိတ်ဖက် Active Floor အား ဂုဏ်ယူပြီး ကျေးဇူးတင်ပါတယ်။'
    ),
  },
  'linkedin-7393635015517057024': {
    title: allLocales(
      'Active Floor and Lango celebrate success at EduTech Show Singapore 2025',
      'Active Floor 與 Lango 慶祝 EduTech Show Singapore 2025 成功舉行',
      'Active Floor 与 Lango 庆祝 EduTech Show Singapore 2025 成功举行',
      'Active FloorとLango、EduTech Show Singapore 2025の成功を祝福',
      'Active Floor dan Lango meraikan kejayaan di EduTech Show Singapore 2025',
      'Active Floor dan Lango merayakan kesuksesan di EduTech Show Singapore 2025',
      'Active Floor နှင့် Lango တို့သည် EduTech Show Singapore 2025 အောင်မြင်မှုကို ဂုဏ်ပြုခဲ့သည်'
    ),
    excerpt: allLocales(
      'Congratulations to Active Floor and Lango for their incredible success at EduTech Show Singapore 2025.',
      '祝賀 Active Floor 與 Lango 於 EduTech Show Singapore 2025 取得非凡成功。',
      '祝贺 Active Floor 与 Lango 于 EduTech Show Singapore 2025 取得非凡成功。',
      'Active FloorとLangoのEduTech Show Singapore 2025での素晴らしい成功を祝福します。',
      'Tahniah kepada Active Floor dan Lango atas kejayaan luar biasa mereka di EduTech Show Singapore 2025.',
      'Selamat kepada Active Floor dan Lango atas kesuksesan luar biasa mereka di EduTech Show Singapore 2025.',
      'EduTech Show Singapore 2025 တွင် Active Floor နှင့် Lango တို့၏ ထူးခြားသော အောင်မြင်မှုအတွက် ဂုဏ်ယူပါတယ်။'
    ),
  },
  'linkedin-7386939450439790592': {
    title: allLocales(
      'Sharing Lango’s vision for transforming language learning',
      '分享 Lango 轉變語言學習的願景',
      '分享 Lango 改变语言学习的愿景',
      '言語学習を変えるLangoのビジョンを共有',
      'Berkongsi visi Lango untuk mengubah pembelajaran bahasa',
      'Berbagi visi Lango untuk mengubah pembelajaran bahasa',
      'ဘာသာစကားသင်ယူမှုကို ပြောင်းလဲရန် Lango ၏ ရည်မှန်းချက်ကို မျှဝေခြင်း'
    ),
    excerpt: allLocales(
      'This was a valuable opportunity to connect, share our vision and show how Lango is transforming language learning for schools. We look forward to building on the momentum with the community.',
      '這是一次寶貴機會，讓我們交流、分享願景，並展示 Lango 如何為學校轉變語言學習。我們期待與社群延續這份動力。',
      '这是一次宝贵机会，让我们交流、分享愿景，并展示 Lango 如何为学校改变语言学习。我们期待与社区延续这份动力。',
      'つながりを築き、私たちのビジョンを共有し、Langoが学校の言語学習をどう変えているかを紹介する貴重な機会となりました。今後もコミュニティとともに、この勢いを育てていきます。',
      'Ini peluang berharga untuk berhubung, berkongsi visi kami dan menunjukkan cara Lango mengubah pembelajaran bahasa di sekolah. Kami menantikan kerjasama berterusan bersama komuniti.',
      'Ini adalah kesempatan berharga untuk terhubung, berbagi visi kami, dan menunjukkan bagaimana Lango mengubah pembelajaran bahasa di sekolah. Kami menantikan kerja sama berkelanjutan dengan komunitas.',
      'ဤသည်မှာ ဆက်သွယ်မှုတည်ဆောက်ရန်၊ ကျွန်ုပ်တို့၏ ရည်မှန်းချက်ကို မျှဝေရန်နှင့် Lango က ကျောင်းများအတွက် ဘာသာစကားသင်ယူမှုကို မည်သို့ ပြောင်းလဲနေသည်ကို ပြသရန် အဖိုးတန်အခွင့်အရေးဖြစ်ခဲ့သည်။'
    ),
  },
}

export function getNewsTextOverride(slug: string): NewsTextOverride | undefined {
  return newsTextOverrides[slug]
}
