import Link from "next/link";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-cream/90 backdrop-blur border-b border-aqua-light">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-script text-2xl text-charcoal">
          Two Moms <span className="text-pink">&amp;</span> a Broom
        </Link>
        <nav className="flex items-center gap-5 text-sm font-semibold">
          <Link href="/#services" className="hidden sm:inline hover:text-teal">Services</Link>
          <Link href="/#testimonials" className="hidden sm:inline hover:text-teal">Reviews</Link>
          <a href={`tel:${site.phoneTel}`} className="hidden md:inline hover:text-teal">{site.phone}</a>
          <Link href="/quote" className="rounded-full bg-teal px-4 py-2 text-white hover:bg-teal-dark">
            Free Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
