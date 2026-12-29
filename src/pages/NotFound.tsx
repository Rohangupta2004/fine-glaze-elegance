import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { buttonVariants } from "@/components/ui/button";
import { company, telHref } from "@/data/company";

const LINKS = [
  { label: "Our services", to: "/services" },
  { label: "Project portfolio", to: "/portfolio" },
  { label: "Facade guides and articles", to: "/blog" },
  { label: "Common questions", to: "/faq" },
  { label: "Facade contractor in Pune", to: "/facade-contractor-pune" },
  { label: "Facade contractor in Mumbai", to: "/facade-contractor-mumbai" },
];

/** Built as dist/404.html, which the host serves with a 404 status for unknown addresses. */
export default function NotFound() {
  return (
    <Layout>
      <SEO
        title="Page Not Found | Fine Glaze"
        description="This page does not exist or has moved. Find Fine Glaze facade services, projects and contact details here."
        noindex
      />
      <section className="bg-stone-50 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Error 404</p>
          <h1 className="mt-3 text-3xl font-bold text-stone-900 md:text-5xl">We can't find that page</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            The address may be wrong, or the page may have moved. These links cover most of what people look for.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 bg-white p-4 font-semibold text-stone-800 transition-colors hover:border-amber-700 hover:text-amber-800"
                >
                  {label}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className={buttonVariants({ size: "lg" })}>Go to the homepage</Link>
            <a href={telHref} className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Phone /> Call {company.phone.mobileDisplay}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
