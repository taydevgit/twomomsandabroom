import { site, testimonials } from "@/lib/site";

// Always a 3-column row on desktop. While there are fewer than 3 real reviews,
// the empty slot becomes a "leave a review" card (never a made-up review).
// Add real reviews to `testimonials` in site.ts and the card disappears on its own.
export default function Testimonials() {
  const showInvite = testimonials.length % 3 !== 0;

  return (
    <section id="testimonials" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-script text-4xl text-center">Happy homes</h2>
        <p className="mt-2 text-center text-sm opacity-70">A few of our favorite reviews from Google</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
              <div className="text-pink text-xl" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {"★".repeat(t.rating)}
              </div>
              <blockquote className="mt-3 italic whitespace-pre-line">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto pt-4 text-sm font-semibold text-teal-dark">
                {t.name} · Google review
              </figcaption>
            </figure>
          ))}

          {showInvite && (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal/40 bg-aqua-light/60 p-6 text-center">
              <div className="text-pink/50 text-xl" aria-hidden>☆☆☆☆☆</div>
              <p className="mt-3 font-hand text-3xl text-teal-dark">Your review here?</p>
              <p className="mt-2 text-sm">
                We&apos;re a new business and every review helps. If we&apos;ve cleaned for you, we&apos;d love to hear how we did!
              </p>
              <a
                href={site.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-dark"
              >
                Leave a review on Google
              </a>
            </div>
          )}
        </div>
        <div className="mt-10 text-center">
          <a
            href={site.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border-2 border-teal px-6 py-3 font-bold text-teal hover:bg-aqua-light"
          >
            See all our reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
