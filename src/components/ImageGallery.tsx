import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";

export default function ImageGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  if (images.length === 0) {
    return <PlaceholderImage label={name} className="h-80 rounded-2xl" />;
  }

  const [main, ...rest] = images;

  return (
    <div>
      <div className="relative h-80 rounded-2xl overflow-hidden">
        <Image
          src={main}
          alt={name}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </div>
      {rest.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {rest.map((src) => (
            <div
              key={src}
              className="relative h-24 rounded-xl overflow-hidden"
            >
              <Image
                src={src}
                alt={name}
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
