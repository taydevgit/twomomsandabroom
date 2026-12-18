import Link from "next/link";

export default function QuoteCta() {
  return (
    <section className="bg-teal py-14 text-center text-white">
      <p className="font-hand text-4xl">Message us for a free quote!</p>
      <p className="mt-2 opacity-90">Send a few photos and details. We&apos;ll get back to you with a price.</p>
      <Link href="/quote" className="mt-6 inline-block rounded-full bg-pink px-8 py-3 text-lg font-bold hover:bg-pink/90">
        Start my quote
      </Link>
    </section>
  );
}
