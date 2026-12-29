import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import SEO from "@/components/SEO";
import { Layout } from "@/components/layout/Layout";
import { FilmPlayer } from "@/components/FilmPlayer";
import { RelatedProjects } from "@/components/RelatedProjects";
import { CTASection } from "@/components/home/CTASection";
import { SITE_URL } from "@/data/company";
import { unitizedFilm, unitizedFilmSchema } from "@/data/films";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const stages = [
  {
    title: "What is in one unit",
    body: "A unit is usually one floor high and one grid wide: an aluminium frame, the insulated glass, gaskets and structural or weather sealant. Doing this work on a bench, under cover, makes it easier to control sealant joints and to reject a faulty unit before it is hanging on the building.",
  },
  {
    title: "Why the brackets matter most",
    body: "Concrete slab edges are never perfectly straight. The brackets take up that difference, so their line and level decide whether the finished elevation reads flat. Ask who surveys the slab, who approves the bracket layout and what tolerance the system can absorb.",
  },
  {
    title: "How units connect",
    body: "Each unit hangs from hooks on the slab brackets and engages with its neighbour along the side. The interlocking frames and gaskets form the joint, so most of the sealing is part of the unit instead of being applied from outside at height.",
  },
  {
    title: "The gap between floors",
    body: "Slabs deflect and aluminium expands with heat. The horizontal joint between an upper and a lower unit is sized for that movement. If it is filled or bridged on site, load can pass into the glass and seals.",
  },
  {
    title: "Where the water goes",
    body: "The outer seal is the first line of defence, not the only one. Water that passes it should reach a drained cavity and leave through slots in the frame. Blocked drain slots are a common thing to check when an older facade starts leaking in the monsoon.",
  },
  {
    title: "The water test",
    body: "A site water test sprays the installed joints in a controlled way while someone checks inside for leaks. We carry out a site water penetration test on installed glazing. Third-party air, water and structural testing to ASTM methods can be arranged on request.",
  },
];

const faqs = [
  { q: "What is a unitized curtain wall?", a: "It is a glass facade made of units that are framed, glazed and sealed in a workshop, then lifted and hooked onto brackets on the building. A stick curtain wall is assembled from separate mullions, transoms and glass on site." },
  { q: "In what order is a unitized curtain wall installed?", a: "Survey the slab edges, fix brackets and set them to line and level, lift each unit onto its brackets, engage it with the unit beside it, continue floor by floor, then water test before handover." },
  { q: "Why is there a gap between curtain wall units at each floor?", a: "The gap is a movement joint. It allows for slab deflection and thermal expansion so that building movement does not load the glass and seals." },
  { q: "Is a unitized system right for every building?", a: "No. It suits repetitive elevations where units can be lifted safely. Small, irregular or hard-to-access elevations may suit a stick or semi-unitized system better. The choice should follow the elevation, access, programme and performance requirements." },
];

const UnitizedCurtainWallFilm = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [params] = useSearchParams();
  const start = Number(params.get("t"));

  // Search results can link to a chapter with ?t=seconds.
  useEffect(() => {
    if (video.current && start > 0) video.current.currentTime = start;
  }, [start]);

  const playFrom = (seconds: number) => {
    if (!video.current) return;
    video.current.currentTime = seconds;
    video.current.scrollIntoView({ block: "nearest" });
    void video.current.play().catch(() => undefined);
  };

  return (
    <Layout>
      <SEO
        title="How Unitized Curtain Walls Are Installed (Video) | Fine Glaze"
        description="Watch a 54-second 3D film of unitized curtain wall installation: workshop assembly, brackets, lifting, movement gap, drainage and the water test."
        canonical={`${SITE_URL}${unitizedFilm.path}`}
        ogType="video.other"
        schemas={[
          unitizedFilmSchema,
          faqSchema(faqs),
          breadcrumbSchema({ name: "Curtain wall systems", path: "/curtain-wall-systems" }, { name: "Installation film", path: unitizedFilm.path }),
        ]}
      />

      <section className="py-10 md:py-16 bg-stone-950 text-white">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-[340px_1fr] gap-10 md:gap-16 items-start">
          <FilmPlayer ref={video} eager className="max-w-[340px] mx-auto md:row-span-2" />
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">How unitized curtain walls are installed</h1>
            <p className="mt-4 text-stone-300 leading-relaxed max-w-prose">
              The glass wall you see on a tower is rarely built up there. Units arrive finished, hang from brackets and lock to each
              other. Watch the full sequence, or jump to a stage.
            </p>
            <ol className="mt-8 border-t border-stone-800">
              {unitizedFilm.chapters.map((c) => (
                <li key={c.name} className="border-b border-stone-800">
                  <button type="button" onClick={() => playFrom(c.start)} className="group w-full flex gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded">
                    <Play className="mt-1 h-4 w-4 shrink-0 fill-current text-amber-400" aria-hidden="true" />
                    <span>
                      <span className="font-semibold group-hover:text-amber-300">{c.name}</span>
                      <span className="block mt-1 text-sm text-stone-400">{c.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-stone-400">3D illustration, not a project photo. Details differ by system.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">What to look for at each stage</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {stages.map((s) => (
              <div key={s.title}>
                <h3 className="text-lg font-semibold text-stone-900">{s.title}</h3>
                <p className="mt-2 text-stone-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-stone-600 max-w-prose leading-relaxed">
            For the wider picture, read the{" "}
            <Link className="text-amber-700 underline" to="/blog/curtain-wall-installation-process-india">curtain wall installation process</Link>, compare{" "}
            <Link className="text-amber-700 underline" to="/blog/unitized-vs-stick-curtain-wall-systems-cost-comparison-india-2026">unitized and stick systems</Link>, or see our{" "}
            <Link className="text-amber-700 underline" to="/quality-safety">quality and safety stages</Link>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">Common questions</h2>
          <div className="mt-6 divide-y divide-stone-200">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-semibold text-stone-900">{f.q}</h3>
                <p className="mt-2 text-stone-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-12 text-2xl font-bold text-stone-900">Film transcript</h2>
          <p className="mt-4 text-stone-600 leading-relaxed">{unitizedFilm.transcript}</p>
          <Link to="/curtain-wall-systems" className="mt-8 inline-flex items-center font-semibold text-amber-700 hover:text-amber-800">
            See our curtain wall systems <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <RelatedProjects heading="Curtain wall and glazing projects" keywords={["curtain", "glazing"]} />
      <CTASection />
    </Layout>
  );
};

export default UnitizedCurtainWallFilm;
