import PageWrapper from '../components/ui/PageWrapper'
import HeroSection from '../sections/HeroSection'
import StatsBar from '../sections/StatsBar'
import AboutSection from '../sections/AboutSection'
import RoomsSection from '../sections/RoomsSection'
import AmenitiesSection from '../sections/AmenitiesSection'
import GallerySection from '../sections/GallerySection'
import TestimonialsSection from '../sections/TestimonialsSection'
import LocationSection from '../sections/LocationSection'
import FAQSection from '../sections/FAQSection'
import CTASection from '../sections/CTASection'

export default function Home() {
  return (
    <PageWrapper>
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <FAQSection />
      <CTASection />
    </PageWrapper>
  )
}
