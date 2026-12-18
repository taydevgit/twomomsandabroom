import type { Metadata } from "next";
import QuoteForm from "./QuoteForm";

export const metadata: Metadata = { title: "Free Quote | Two Moms & a Broom" };

export default function QuotePage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-script text-5xl text-center">Free quote</h1>
      <p className="mt-3 text-center">
        Tell us about your home and add a few photos of the rooms you want cleaned.
      </p>
      <QuoteForm />
    </section>
  );
}
