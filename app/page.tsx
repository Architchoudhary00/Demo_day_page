import { getDemoDayPageInfo } from '@/lib/api';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesCarousel } from '@/components/FeaturesCarousel';
import { AboutSection } from '@/components/AboutSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { PastDemoDaysSection } from '@/components/PastDemoDaysSection';
import { SuccessStoriesSection } from '@/components/SuccessStoriesSection';
import { FeaturedProjectsSection } from '@/components/FeaturedProjectsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default async function Home() {
  const demoDayData = await getDemoDayPageInfo();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-foreground-light dark:text-foreground-dark">
      <Header />
      <main className="flex-grow">
        <HeroSection nextDemoDay={demoDayData.demo_day_info} />
        <FeaturesCarousel />
        <AboutSection />
        <HowItWorksSection />
        <PastDemoDaysSection pastDemoDays={demoDayData.past_demo_day_info} />
        <SuccessStoriesSection />
        <FeaturedProjectsSection featuredProjects={demoDayData.featured_projects} />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}