import type { Metadata } from "next";
import { reviews } from "@/lib/data/reviews";

export const metadata: Metadata = {
  title: "Reviews | Van Dwellerz",
  description: "What past buyers say about their Van Dwellerz conversions.",
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < rating ? "★" : "☆"}</span>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">Reviews</h1>
        <p className="mt-3 text-muted">
          Feedback from people living in and traveling with the vans we&apos;ve
          built.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <Stars rating={review.rating} />
            <p className="mt-4 text-foreground/85">&ldquo;{review.quote}&rdquo;</p>
            <p className="mt-4 text-sm font-medium">{review.name}</p>
            <p className="text-sm text-muted">
              {review.location} · {review.van}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
