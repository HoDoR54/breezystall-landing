import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Swoosh } from "@/components/landing/swoosh";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Swoosh />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
