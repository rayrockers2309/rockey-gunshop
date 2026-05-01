import { Navbara } from "@/components/ui/navbara"
import { HeroSection } from "@/components/landingpage/hero-section"
import { ServicesSection } from "@/components/landingpage/services-section"
import { PortfolioSection } from "@/components/landingpage/portofolio-section"
import { AboutSection } from "@/components/landingpage/about-section"
import { TestimonialsSection } from "@/components/landingpage/testimonials"
import { ContactSection } from "@/components/landingpage/contact-section"
import { FooterSection } from "@/components/ui/footer-section"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-orange-200 via-orange-100 to-orange-300/60 dark:from-yellow-950 dark:via-yellow-900 dark:to-yellow-800/60">
      <Navbara />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  )
}
