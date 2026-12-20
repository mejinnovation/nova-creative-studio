import Hero from '../components/sections/Hero'
import FeaturedProducts from '../components/sections/FeaturedProducts'
import Services from '../components/sections/Services'
import PortfolioPreview from '../components/sections/PortfolioPreview'
import WhyChooseUs from '../components/sections/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Services />
      <PortfolioPreview />
      <WhyChooseUs />
    </>
  )
}