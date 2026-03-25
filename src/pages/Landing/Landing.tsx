import CTASection from "@/components/landing/CTASection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import GroupsSection from "@/components/landing/GroupsSection";
import HeroSection from "@/components/landing/HeroSection";
import LandingFooter from "@/components/landing/LandingFooter";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LeaderboardSection from "@/components/landing/LeaderboardSection";
import QuranQuoteSection from "@/components/landing/QuranQuoteSection";
import StatsSection from "@/components/landing/StatsSection";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <LandingNavbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <LeaderboardSection />
      <GroupsSection />
      <QuranQuoteSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}
