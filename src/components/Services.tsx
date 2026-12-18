import BeforeAfter from "@/components/BeforeAfter";
import { cleanTypes, services } from "@/lib/site";

// Zig-zag rows: image left / text right, then flipped on every other row (desktop).
export default function Services() {
  return (
    <section id="services" className="bg-aqua-light py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-script text-4xl text-center">What we clean</h2>
        <p className="mt-3 text-center font-semibold text-teal-dark">{cleanTypes.join(" • ")}</p>
        <p className="mt-1 text-center text-sm opacity-70">Drag the slider to see the difference.</p>

        <div className="mt-12 space-y-16">
          {services.map((s, i) => {
            const imageLeft = i % 2 === 0; // text sits on the right, so align it to the right edge
            return (
            <div key={s.slug} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div className={imageLeft ? "" : "md:order-2"}>
                <BeforeAfter
                  before={`/services/${s.slug}-before.jpg`}
                  after={`/services/${s.slug}-after.jpg`}
                  alt={s.title.toLowerCase()}
                  sparkles={s.sparkles}
                />
              </div>
              <div className={imageLeft ? "md:text-right" : ""}>
                <h3 className="font-script text-3xl text-teal-dark">{s.title}</h3>
                <p className="mt-3 text-lg">{s.blurb}</p>
                <ul className="mt-4 space-y-2">
                  {s.includes.map((item) => (
                    <li key={item} className={`flex gap-2 ${imageLeft ? "md:flex-row-reverse" : ""}`}>
                      <span className="text-pink" aria-hidden>♥</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
