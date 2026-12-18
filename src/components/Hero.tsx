import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// The "main feature" goes here once the idea is settled.
// For now: headline + CTA on the left, the flier on the right.
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="font-script text-5xl md:text-6xl leading-tight">
          Two Moms <span className="text-pink">&amp;</span> a Broom
        </h1>
        <p className="mt-4 inline-block -rotate-1 bg-pink-light px-4 py-1 font-hand text-2xl md:text-3xl">
          {site.tagline}
        </p>
        <p className="mt-6 inline-flex flex-wrap gap-x-3 rounded-full bg-charcoal px-5 py-2 text-cream font-semibold">
          {site.values.map((v, i) => (
            <span key={v}>{i > 0 && <span className="text-pink mr-3">♥</span>}{v}</span>
          ))}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/quote" className="rounded-full bg-teal px-6 py-3 text-lg font-bold text-white hover:bg-teal-dark">
            Get a free quote
          </Link>
          <a href={`tel:${site.phoneTel}`} className="rounded-full border-2 border-teal px-6 py-3 text-lg font-bold text-teal hover:bg-aqua-light">
            Call {site.phone}
          </a>
        </div>
      </div>
      <div className="relative">
        <Image
          src="/flier.png"
          alt="Two Moms & a Broom flier"
          width={1122}
          height={1402}
          priority
          className="rounded-3xl shadow-xl"
        />
      </div>
    </section>
  );
}
