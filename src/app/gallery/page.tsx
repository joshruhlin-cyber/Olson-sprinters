import type { Metadata } from "next";
import VanCard from "@/components/VanCard";
import { pastBuilds } from "@/lib/data/pastBuilds";

export const metadata: Metadata = {
  title: "Past Builds | Van Dwellerz",
  description: "A gallery of Mercedes Sprinter van conversions we've completed for past clients.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">Past Builds</h1>
        <p className="mt-3 text-muted">
          A look at conversions we&apos;ve completed for past clients, each
          one designed around how that owner actually lives and travels.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pastBuilds.map((build) => (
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
  );
}
