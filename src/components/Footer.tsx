import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary-dark text-white/90">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">Van Dwellerz</p>
          <p className="mt-2 text-sm text-white/70">
            Custom Mercedes Sprinter van conversions, built for how you
            actually live and travel.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/inventory" className="hover:text-white">
                Current Inventory
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-white">
                Past Builds
              </Link>
            </li>
            <li>
              <Link href="/capabilities" className="hover:text-white">
                What We Can Build
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-white">
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href="tel:+15555550123" className="hover:text-white">
                (555) 555-0123
              </a>
            </li>
            <li>
              <a href="mailto:vandwellerz1@gmail.com" className="hover:text-white">
                vandwellerz1@gmail.com
              </a>
            </li>
            <li>Shop by appointment</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Van Dwellerz. All rights reserved.
      </div>
    </footer>
  );
}
