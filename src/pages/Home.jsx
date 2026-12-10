import HeroProduct from '../components/HeroProduct'
import HomeCategory from '../components/HomeCategory'
import FeatureProducts from '../components/FeatureProducts'
import { products } from '../data/catalog'

export default function Home() {
  return (<><HeroProduct data={products} /><HomeCategory /><FeatureProducts data={products} /></>)
}
