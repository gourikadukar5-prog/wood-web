import HeroSlider from '../components/home/HeroSlider'
import CategorySection from '../components/home/CategorySection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import CallToAction from '../components/home/CallToAction'
import Testimonials from '../components/home/Testimonials'

const Home = () => {
  return (
    <div className="w-full">
      <HeroSlider />
      <CategorySection />
      <FeaturedProducts />
      <CallToAction />
      <Testimonials />
    </div>
  )
}

export default Home
