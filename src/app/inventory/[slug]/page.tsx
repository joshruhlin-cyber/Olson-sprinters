import Link from "next/link";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import { inventory } from "@/lib/data/inventory";

export function generateStaticParams() {
  return inventory.map((van) => ({ slug: van.slug }));
}

export default async function VanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const van = inventory.find((v) => v.slug === slug);

  if (!van) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/inventory"
        className="text-sm font-medium text-accent hover:text-accent-dark"
      >
        ← Back to inventory
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ImageGallery images={van.images} name={van.name} />

        <div>
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
              van.status === "Available"
                ? "bg-primary/10 text-primary-dark"
                : "bg-accent/10 text-accent-dark"
            }`}
          >
            {van.status}
          </span>
          <h1 className="mt-3 text-3xl font-semibold">{van.name}</h1>
          <p className="mt-1 text-muted">
            {van.year} · {van.model}
          </p>
          <p className="mt-4 text-2xl font-semibold text-primary-dark">
            {van.price}
          </p>
          <p className="mt-4 text-foreground/80">{van.summary}</p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {van.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-border p-4"
              >
                <p className="text-xs text-muted">{spec.label}</p>
                <p className="text-sm font-medium mt-1">{spec.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-semibold">Features</h2>
            <ul className="mt-3 space-y-2">
              {van.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/contact"
            className="mt-10 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Ask About This Van
          </Link>
        </div>
      </div>
    </div>
  );
}
