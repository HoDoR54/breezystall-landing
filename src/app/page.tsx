import { DemoForm } from "@/components/landing/demo-form";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Swoosh } from "@/components/landing/swoosh";

export default function Home() {
  return (
    <>
      <Swoosh />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <DemoForm />
      </main>
      <SiteFooter />
    </>
  );
}
