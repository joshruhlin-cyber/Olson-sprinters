import Link from "next/link";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import { pastBuilds } from "@/lib/data/pastBuilds";

export function generateStaticParams() {
  return pastBuilds.map((build) => ({ slug: build.slug }));
}

export default async function PastBuildDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const build = pastBuilds.find((b) => b.slug === slug);

  if (!build) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/gallery"
        className="text-sm font-medium text-accent hover:text-accent-dark"
      >
        ← Back to past builds
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ImageGallery images={build.images} name={build.name} />

        <div>
          <h1 className="text-3xl font-semibold">{build.name}</h1>
          <p className="mt-1 text-muted">{build.year} conversion</p>
          <p className="mt-4 text-foreground/80">{build.summary}</p>

          <div className="mt-8">
            <h2 className="text-sm font-semibold">Build highlights</h2>
            <ul className="mt-3 space-y-2">
              {build.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/contact"
            className="mt-10 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Start a Build Like This
          </Link>
        </div>
      </div>
    </div>
  );
}
