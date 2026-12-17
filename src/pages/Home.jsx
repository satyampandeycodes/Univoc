import { useDocumentTitle } from '../hooks/useDocumentTitle'
import HeroSection from '../components/home/HeroSection'
import AdvantagesStrip from '../components/home/AdvantagesStrip'
import CategoryShowcase from '../components/home/CategoryShowcase'
import FeaturedProducts from '../components/home/FeaturedProducts'
import RiceWaterSpotlight from '../components/home/RiceWaterSpotlight'
import IngredientExplorer from '../components/home/IngredientExplorer'
import {
  PersonalCareCollection,
  WellnessCollectionBanner,
} from '../components/home/PersonalCareAndWellness'
import AboutAndBusinessPreview from '../components/home/AboutAndBusinessPreview'
import FaqAndNewsletter from '../components/home/FaqAndNewsletter'

export default function Home({ introDone }) {
  useDocumentTitle(
    'Univoc Pharma | Skincare, Personal Care & Wellness',
    'Discover Univoc Pharma skincare, personal care, and wellness collections featuring Rice Water, Niacinamide, Kojic Acid, and botanical formulations.'
  )

  return (
    <main>
      <HeroSection introDone={introDone} />
      <AdvantagesStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <RiceWaterSpotlight />
      <IngredientExplorer />
      <PersonalCareCollection />
      <WellnessCollectionBanner />
      <AboutAndBusinessPreview />
      <FaqAndNewsletter />
    </main>
  )
}
