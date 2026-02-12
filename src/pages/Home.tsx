import HeroSection from '../components/home/HeroSection';
import AboutPreview from '../components/home/AboutPreview';
import ServicesOverview from '../components/home/ServicesOverview';
import FleetShowcase from '../components/home/FleetShowcase';
import LocalPackages from '../components/home/LocalPackages';
import PopularRoutes from '../components/home/PopularRoutes';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel';
import StatsCounter from '../components/home/StatsCounter';
import CoveragePreview from '../components/home/CoveragePreview';
import CTABanner from '../components/home/CTABanner';
import FAQPreview from '../components/home/FAQPreview';
import BlogPreview from '../components/home/BlogPreview';
import ContactPreview from '../components/home/ContactPreview';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

export default function Home() {
  useSEO({
    ...SEO_DATA.home,
    canonicalPath: '/',
    structuredData: generateBreadcrumbSchema([{ name: 'Home', path: '/' }]),
  });

  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesOverview />
      <FleetShowcase />
      <LocalPackages />
      <StatsCounter />
      <PopularRoutes />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <CoveragePreview />
      <CTABanner />
      <FAQPreview />
      <BlogPreview />
      <ContactPreview />
    </>
  );
}
