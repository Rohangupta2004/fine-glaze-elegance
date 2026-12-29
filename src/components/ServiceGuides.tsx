import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { serviceGuides } from "@/data/serviceGuides";

/** Links from a service page to the articles that answer questions about it. */
export function ServiceGuides({ path }: { path: string }) {
  const service = serviceGuides[path];
  if (!service) return null;
  return (
    <section className="bg-stone-50 py-16" aria-labelledby="service-guides">
      <div className="container mx-auto px-4">
        <h2 id="service-guides" className="text-2xl font-bold text-stone-900 md:text-3xl">{service.heading}</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {service.guides.map(({ slug, title }) => (
            <li key={slug} className="border-t border-stone-200">
              <Link to={`/blog/${slug}`} className="group flex items-start justify-between gap-4 py-4 font-medium leading-snug text-stone-800 hover:text-amber-800">
                {title}
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
