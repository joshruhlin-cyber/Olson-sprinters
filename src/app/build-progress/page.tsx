import type { Metadata } from "next";
import Image from "next/image";
import { buildProgress } from "@/lib/data/buildProgress";

export const metadata: Metadata = {
  title: "Build Progress | Van Dwellerz",
  description: "Behind-the-scenes photos from our Sprinter van conversions, from bare shell to finished build.",
};

export default function BuildProgressPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">Build Progress</h1>
        <p className="mt-3 text-muted">
          A behind-the-scenes look at our builds in progress, from bare metal
          and raw plywood to the finished rig.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {buildProgress.map((photo) => (
          <figure
            key={photo.src}
            className="rounded-2xl overflow-hidden border border-border bg-surface"
          >
            <div className="relative h-64">
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm text-foreground/80">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
