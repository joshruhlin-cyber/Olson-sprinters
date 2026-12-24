import Link from "next/link";
import Image from "next/image";
import VanCard from "@/components/VanCard";
import { inventory } from "@/lib/data/inventory";
import { pastBuilds } from "@/lib/data/pastBuilds";
import { reviews } from "@/lib/data/reviews";

export default function Home() {
  const featuredInventory = inventory.slice(0, 3);
  const featuredBuilds = pastBuilds.slice(0, 2);
  const featuredReview = reviews[0];

  return (
    <div>
      <section className="relative overflow-hidden">
        <Image
          src="/images/build-progress/16.jpg"
          alt="Van Dwellerz Sprinter conversion parked in front of Red Rocks"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/60" />
        <div className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36 text-center text-white">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Custom Sprinter van conversions, built to be lived in.
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-white/85 text-lg">
            Van Dwellerz designs and builds Mercedes Sprinter vans for
            full-time living, remote work, and long-haul travel. Browse our
            current inventory or see what we can build for you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/inventory"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium hover:bg-accent-dark transition-colors"
            >
              View Current Inventory
            </Link>
            <Link
              href="/capabilities"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              See What We Can Build
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl font-semibold">Available now</h2>
            <p className="text-muted mt-1">
              Finished builds ready for their next owner.
            </p>
          </div>
          <Link
            href="/inventory"
            className="text-sm font-medium text-accent hover:text-accent-dark"
          >
            View all inventory →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredInventory.map((van) => (
            <VanCard
              key={van.slug}
              href={`/inventory/${van.slug}`}
              name={van.name}
              subtitle={`${van.year} · ${van.model}`}
              summary={van.summary}
              badge={van.status}
              image={van.images[0]}
            />
          ))}
        </div>
      </section>

      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-semibold">Past builds</h2>
              <p className="text-muted mt-1">
                A look at conversions we&apos;ve completed for past clients.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-medium text-accent hover:text-accent-dark"
            >
              View full gallery →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {featuredBuilds.map((build) => (
              <VanCard
                key={build.slug}
                href={`/gallery/${build.slug}`}
                name={build.name}
                subtitle={`${build.year} conversion`}
                summary={build.summary}
                image={build.images[0]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold text-center">
          What past buyers say
        </h2>
        <div className="mt-8 max-w-2xl mx-auto rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="text-lg text-foreground/90">
            &ldquo;{featuredReview.quote}&rdquo;
          </p>
          <p className="mt-4 text-sm font-medium">{featuredReview.name}</p>
          <p className="text-sm text-muted">
            {featuredReview.location} · {featuredReview.van}
          </p>
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/reviews"
            className="text-sm font-medium text-accent hover:text-accent-dark"
          >
            Read more reviews →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl bg-primary text-white px-8 py-14 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Don&apos;t see what you&apos;re looking for?
          </h2>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">
            We take on custom build commissions built entirely around how you
            plan to live and travel.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-white text-primary-dark px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
          >
            Start a Custom Build
          </Link>
        </div>
      </section>
    </div>
  );
}
