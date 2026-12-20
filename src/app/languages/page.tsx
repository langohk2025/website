import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'
import { JsonLd } from '@/components/JsonLd'
import { MandarinPageContent } from '@/components/languages/MandarinPageContent'
import { buildPageMetadata } from '@/lib/seo'
import { absoluteUrl, MANDARIN_PATH } from '@/lib/site'
import { buildFaqPageSchema, getMandarinFaqEntries } from '@/lib/structured-data'

export const metadata = buildPageMetadata({
  title: 'Learn Mandarin with Lango | Lango.ai',
  description:
    'Practise Mandarin with Lango Buddy: daily life, shopping, dining, culture, and 40 classical Chinese texts, with instant fluency, completeness, and accuracy scores.',
  path: MANDARIN_PATH,
})

export default function MandarinPage() {
  return (
    <>
      <JsonLd
        data={buildFaqPageSchema(getMandarinFaqEntries(), absoluteUrl(MANDARIN_PATH))}
      />
      <Header />
      <main className="bg-bg-500">
        <MandarinPageContent />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
