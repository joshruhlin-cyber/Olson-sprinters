import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Van Dwellerz",
  description: "Get in touch with Van Dwellerz about a current van or a custom build.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="text-3xl sm:text-4xl font-semibold">Get in Touch</h1>
      <p className="mt-3 text-muted">
        Whether you&apos;re asking about a van in our current inventory or
        starting a custom build, we&apos;d love to hear from you.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <a
          href="tel:+15555550123"
          className="rounded-2xl border border-border bg-surface p-6 hover:shadow-lg transition-shadow"
        >
          <p className="text-sm font-semibold">Call</p>
          <p className="mt-2 text-sm text-muted">(555) 555-0123</p>
        </a>
        <a
          href="mailto:vandwellerz1@gmail.com"
          className="rounded-2xl border border-border bg-surface p-6 hover:shadow-lg transition-shadow"
        >
          <p className="text-sm font-semibold">Email</p>
          <p className="mt-2 text-sm text-muted">vandwellerz1@gmail.com</p>
        </a>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="text-sm font-semibold">Shop Visits</p>
          <p className="mt-2 text-sm text-muted">By appointment only</p>
        </div>
      </div>

      <p className="mt-10 text-xs text-muted">
        Update the phone number, email, and address above with your real
        contact details.
      </p>
    </div>
  );
}
