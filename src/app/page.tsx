import {
  getCmsFeatures,
  getCmsFaqs,
  getCmsHome,
  getCmsPlans,
  getCmsSteps,
} from "@/lib/cms";
import { DemoForm } from "@/components/landing/demo-form";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Swoosh } from "@/components/landing/swoosh";

export default async function Home() {
  const [home, features, steps, plans, faqs] = await Promise.all([
    getCmsHome(),
    getCmsFeatures(),
    getCmsSteps(),
    getCmsPlans(),
    getCmsFaqs(),
  ]);

  return (
    <>
      <Swoosh />
      <SiteHeader />
      <main className="flex-1">
        <Hero home={home} />
        <Features features={features} />
        <HowItWorks steps={steps} />
        <Pricing plans={plans} />
        <Faq faqs={faqs} />
        <DemoForm />
      </main>
      <SiteFooter />
    </>
  );
}
