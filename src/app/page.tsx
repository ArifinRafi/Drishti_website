import { Benefits } from "@/components/Benefits";
import { Dashboard } from "@/components/Dashboard";
import { Demo } from "@/components/Demo";
import { Features } from "@/components/Features";
import { FilmDialog, FilmSection } from "@/components/Film";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { InsideBox } from "@/components/InsideBox";
import { MobileCta } from "@/components/MobileCta";
import { Problem } from "@/components/Problem";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteUses } from "@/components/SiteUses";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <FilmSection />
        <HowItWorks />
        <Features />
        <SiteUses />
        <InsideBox />
        <Dashboard />
        <Benefits />
        <Demo />
      </main>
      <Footer />
      <FilmDialog />
      <MobileCta />
      <RevealObserver />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
