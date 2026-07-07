import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { faqItems } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "FAQ | Van Dwellerz",
  description: "Answers to common questions about buying or commissioning a Van Dwellerz build.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-muted">
          Common questions about buying a finished van or commissioning a
          custom build.
        </p>
      </div>

      <div className="mt-12">
        <FaqAccordion items={faqItems} />
      </div>
    </div>
  );
}
