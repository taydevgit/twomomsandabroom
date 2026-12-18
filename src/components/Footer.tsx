import { Fragment } from "react";
import { site } from "@/lib/site";

export default async function Footer() {
  "use cache"; // static footer; the year is stamped at build time
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row gap-4 justify-between text-sm">
        <div>
          <p className="font-script text-xl">{site.name}</p>
          <p className="opacity-80 max-w-md">
            Serving{" "}
            {site.serviceAreas.map((a) => (
              <Fragment key={a}>
                <span className="whitespace-nowrap">{a} •</span>{" "}
              </Fragment>
            ))}
            <span className="whitespace-nowrap">and surrounding areas</span>
          </p>
        </div>
        <div className="sm:text-right">
          <p><a href={`tel:${site.phoneTel}`} className="hover:text-aqua">{site.phone}</a></p>
          <p className="opacity-60 mt-2">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
