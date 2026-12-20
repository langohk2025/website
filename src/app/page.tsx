import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WhatIsLango from '@/components/WhatIsLango'
import OurProduct from '@/components/OurProduct'
import PractisePlay from '@/components/PractisePlay'
import PlayLangoApp from '@/components/PlayLangoApp'
import AsiaLearners from '@/components/AsiaLearners'
import BringLangoCTA from '@/components/BringLangoCTA'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-bg-500">
        <Hero />
        <WhatIsLango />
        <OurProduct />
        <PractisePlay />
        <PlayLangoApp />
        <AsiaLearners />
        <BringLangoCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
