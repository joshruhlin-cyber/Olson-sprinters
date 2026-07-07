import Image from "next/image";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";

export default function VanCard({
  href,
  name,
  subtitle,
  summary,
  badge,
  image,
}: {
  href: string;
  name: string;
  subtitle: string;
  summary: string;
  badge?: string;
  image?: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-border bg-surface overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative h-56 w-full">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <PlaceholderImage label={name} className="h-full w-full" />
        )}
        {badge && (
          <span className="absolute top-3 right-3 rounded-full bg-primary-dark px-3 py-1 text-xs font-medium text-white">
            {badge}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted mt-0.5">{subtitle}</p>
        <p className="text-sm text-foreground/80 mt-3">{summary}</p>
      </div>
    </Link>
  );
}
