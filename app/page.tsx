import { AiLab } from '@/components/home/ai-lab'
import { FinalCta } from '@/components/home/final-cta'
import { Hero } from '@/components/home/hero'
import { Industries } from '@/components/home/industries'
import { Portfolio } from '@/components/home/portfolio'
import { Process } from '@/components/home/process'
import { Services } from '@/components/home/services'
import { TechStack } from '@/components/home/tech-stack'
import { Testimonials } from '@/components/home/testimonials'
import { WhySyftet } from '@/components/home/why-syftet'
import { AiAssistant } from '@/components/site/ai-assistant'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Industries />
        <AiLab />
        <WhySyftet />
        <TechStack />
        <Testimonials />
        <Process />
        <FinalCta />
      </main>
      <Footer />
      <AiAssistant />
    </>
  )
}
