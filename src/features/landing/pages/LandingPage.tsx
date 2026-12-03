import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { LandingNav } from "@/features/landing/components/LandingNav";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { PlatformSection } from "@/features/landing/components/PlatformSection";
import { FeaturesSection } from "@/features/landing/components/FeaturesSection";
import { HowItWorksSection } from "@/features/landing/components/HowItWorksSection";
import { SystemPreviewSection } from "@/features/landing/components/SystemPreviewSection";
import { ProfitabilitySection } from "@/features/landing/components/ProfitabilitySection";
import { CtaSection } from "@/features/landing/components/CtaSection";
import { LandingFooter } from "@/features/landing/components/LandingFooter";
import "@/features/landing/landing.css";

export function LandingPage() {
  const { user, loading } = useAuth();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "BuildControl — Control financiero de obras";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="bc-landing">
      <a href="#contenido" className="bc-skip-link">
        Saltar al contenido
      </a>
      <LandingNav />
      <main id="contenido" tabIndex={-1}>
        <HeroSection />
        <PlatformSection />
        <FeaturesSection />
        <HowItWorksSection />
        <SystemPreviewSection />
        <ProfitabilitySection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}

export default LandingPage;
