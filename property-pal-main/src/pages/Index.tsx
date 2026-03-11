import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { PremiumProperties } from '@/components/home/PremiumProperties';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturedProperties />
      <PremiumProperties />
      <WhyChooseUs />
      <CTASection />
    </Layout>
  );
};

export default Index;
