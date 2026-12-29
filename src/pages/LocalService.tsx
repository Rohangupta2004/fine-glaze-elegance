import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import SEO from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/home/CTASection";
import { SITE_URL, company, telHref } from "@/data/company";
import { localServicePages } from "@/data/localServicePages";
import { projectsData } from "@/data/projects";
import { BUSINESS_REF, breadcrumbSchema, faqSchema } from "@/lib/schema";

/** Service + city page. Content lives in src/data/localServicePages.ts. */
const LocalService = ({ slug }: { slug: keyof typeof localServicePages }) => {
  const page = localServicePages[slug];
  const url = `${SITE_URL}/${page.slug}`;

  return (
    <Layout>
      <SEO
        title={page.title}
        description={page.description}
        canonical={url}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: page.h1,
            serviceType: page.serviceType,
            description: page.description,
            url,
            image: `${SITE_URL}${page.hero.src}`,
            provider: BUSINESS_REF,
            areaServed: { "@type": "City", name: page.city },
          },
          faqSchema(page.faqs),
          breadcrumbSchema(page.parent, { name: page.h1, path: `/${page.slug}` }),
        ]}
      />

      <section className="bg-stone-950 text-white">
        <div className="container mx-auto px-4 max-w-6xl py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">{page.h1}</h1>
            <p className="mt-5 text-lg text-stone-300 leading-relaxed max-w-prose">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 items-center">
              <Link to="/contact" className={buttonVariants({ size: "lg" })}>Request a quotation</Link>
              <a href={telHref} className="inline-flex items-center gap-2 font-semibold text-stone-200 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> {company.phone.mobileDisplay}
              </a>
            </div>
          </div>
          <img src={page.hero.src} alt={page.hero.alt} width="640" height="440" className="w-full h-64 md:h-[440px] rounded-xl object-cover" loading="eager" />
        </div>
      </section>

      <section className="py-16 bg-white" aria-labelledby="local-proof">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 id="local-proof" className="text-2xl md:text-3xl font-bold text-stone-900">Our work in {page.city}</h2>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {page.proof.map(({ slug: project, note }) => {
              const p = projectsData[project];
              return (
                <li key={project}>
                  <Link to={`/project/${project}`} className="group grid grid-cols-[112px_1fr] gap-5">
                    <img src={p.image} alt={`${p.title}, ${p.location}`} width="112" height="112" loading="lazy" className="h-28 w-28 rounded-lg object-cover" />
                    <span>
                      <span className="block font-semibold text-stone-900 group-hover:text-amber-700">{p.title}</span>
                      <span className="block text-sm text-stone-500">{p.location} · {p.status}</span>
                      <span className="block mt-2 text-stone-600 leading-relaxed">{note}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-x-12 gap-y-10">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl md:text-2xl font-bold text-stone-900">{s.heading}</h2>
              <p className="mt-3 text-stone-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-[1fr_1.4fr] gap-12">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">What to send for a quotation</h2>
            <ul className="mt-5 list-disc pl-5 space-y-2 text-stone-600 marker:text-amber-600">
              {page.checklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Common questions</h2>
            <div className="mt-3 divide-y divide-stone-200">
              {page.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="font-semibold text-stone-900">{f.q}</h3>
                  <p className="mt-2 text-stone-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="py-12 bg-stone-50" aria-labelledby="related-pages">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 id="related-pages" className="text-xl font-bold text-stone-900">Related pages</h2>
          <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {page.related.map((r) => (
              <li key={r.path}>
                <Link to={r.path} className="inline-flex items-center font-medium text-amber-700 hover:text-amber-800">
                  {r.label} <ArrowRight className="ml-1 h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CTASection />
    </Layout>
  );
};

export default LocalService;
