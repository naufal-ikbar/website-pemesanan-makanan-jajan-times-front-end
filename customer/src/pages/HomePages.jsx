import WelcomeSection from '../components/home/ WelcomeSection.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import FeatureSection from '../components/home/FeatureSection.jsx';
import HotKitchenSection from '../components/home/HotKitchenSection.jsx';
import Footer from '../components/layout/Footer.jsx';
import MenuSection from '../components/home/MenuSection.jsx';
export default function HomePages() {
  return (
    <div className="overflow-hidden bg-[#fffaf2] text-[#3d2116]">
      <WelcomeSection />
      <HeroSection />
      <FeatureSection />
      <MenuSection />
      <HotKitchenSection />
      <Footer />
    </div>
  );
}
