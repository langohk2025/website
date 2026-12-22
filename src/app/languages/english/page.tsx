import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'
import { EnglishPageContent } from '@/components/languages/EnglishPageContent'
import { buildPageMetadata } from '@/lib/seo'
import { ENGLISH_TRACK_PATH } from '@/lib/site'

export const metadata = buildPageMetadata({
  title: 'English Speaking Programmes (IB, IGCSE, EAL & SPM) | Lango.ai',
  description:
    'Explore Lango English speaking programmes for IB Language A/B, Cambridge IGCSE, EAL/ESL cohorts, and SPM English Speaking.',
  path: ENGLISH_TRACK_PATH,
})

export default function EnglishTrackPage() {
  return (
    <>
      <Header />
      <main className="bg-bg-500">
        <EnglishPageContent />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
