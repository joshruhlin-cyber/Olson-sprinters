import type { Metadata } from "next";
import Link from "next/link";
import { capabilities } from "@/lib/data/capabilities";

export const metadata: Metadata = {
  title: "What We Can Build | Van Dwellerz",
  description:
    "Explore the full range of custom Sprinter van conversion options Van Dwellerz can build, beyond current inventory.",
};

export default function CapabilitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">
          What We Can Build
        </h1>
        <p className="mt-3 text-muted">
          Our current inventory is just a snapshot. Every build is custom, and
          this is the full range of what we can put into your van.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((capability) => (
          <div
            key={capability.title}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-lg font-semibold">{capability.title}</h2>
            <p className="mt-2 text-sm text-foreground/80">
              {capability.description}
            </p>
            <ul className="mt-4 space-y-2">
              {capability.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-primary text-white px-8 py-14 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Ready to design your build?
        </h2>
        <p className="mt-3 text-white/85 max-w-xl mx-auto">
          Tell us how you plan to use your van and we&apos;ll help you put
          together a build that fits.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-white text-primary-dark px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
        >
          Start the Conversation
        </Link>
      </div>
    </div>
  );
}
