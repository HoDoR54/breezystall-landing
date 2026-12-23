"use client";

import { useState } from "react";
import type { CmsFaqItem } from "@/lib/cms";
import { FaqEntry, type FaqItem } from "./faq-item";
import { Reveal } from "./reveal";

const fallbackFaqs: FaqItem[] = [
  {
    q: "Do customers need to install anything?",
    a: "No. They keep using Messenger, TikTok, Telegram or whichever chat app they already use. Your staff review orders in any mobile browser, no app store needed.",
  },
  {
    q: "What languages do customers understand?",
    a: "Burmese, English, or mixed Burmese-English. Customers write however they naturally chat, including abbreviations and typos.",
  },
  {
    q: "What if the AI gets an order wrong?",
    a: "Nothing is final until your staff confirm it. Reviewers can edit any field, including items, quantities and customer details, before confirming. If the AI fails completely, staff can enter the order with a normal form.",
  },
  {
    q: "Is my shop's chat data safe?",
    a: "Each shop's data is stored in its own isolated database, staff logins support two-factor authentication, and audit logs record every confirm and edit.",
  },
  {
    q: "How long does setup take?",
    a: "Connect your chat channels, add your products and stock, and invite your staff. Most shops are taking chat orders within days.",
  },
  {
    q: "What happens after the demo?",
    a: "If BreezyStall fits your shop, we'll set up your workspace and pick a plan together. You can start on a trial and decide after using it with real chats.",
  },
];

export function Faq({ faqs }: { faqs: CmsFaqItem[] | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items: FaqItem[] =
    faqs && faqs.length > 0
      ? faqs.map((faq) => ({ q: faq.question, a: faq.answer }))
      : fallbackFaqs;

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-t border-line bg-panel/80 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-4xl px-6 py-28 sm:px-12 sm:py-40 lg:px-20">
        <Reveal>
          <div className="text-center">
            <h2 className="font-serif text-4xl uppercase leading-tight sm:text-5xl">
              Common questions
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 space-y-px overflow-hidden rounded-lg border border-line bg-line">
          {items.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.05}>
              <FaqEntry
                faq={faq}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
