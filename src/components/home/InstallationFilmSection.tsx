import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FilmPlayer } from "@/components/FilmPlayer";
import { unitizedFilm } from "@/data/films";

/** The unitized curtain wall explainer, used on the homepage and the curtain wall page. */
export const InstallationFilmSection = () => (
  <section className="py-16 md:py-20 bg-stone-50" aria-labelledby="installation-film">
    <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-[320px_1fr] gap-10 md:gap-16 items-center">
      <FilmPlayer className="max-w-[320px] mx-auto" />
      <div>
        <h2 id="installation-film" className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-tight text-balance">
          How a unitized curtain wall goes up
        </h2>
        <p className="mt-4 text-stone-600 leading-relaxed max-w-prose">
          Each glass unit is finished in a workshop, then hooked onto brackets floor by floor. This 54-second film shows the
          sequence, including the movement gap, the drainage path and the water test.
        </p>
        <ol className="mt-6 border-t border-stone-200">
          {unitizedFilm.chapters.slice(1).map((c) => (
            <li key={c.name} className="border-b border-stone-200 py-3 font-medium text-stone-800">{c.name}</li>
          ))}
        </ol>
        <Link to={unitizedFilm.path} className="mt-6 inline-flex items-center font-semibold text-amber-700 hover:text-amber-800">
          Read each installation stage <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-4 text-sm text-stone-500">3D illustration, not a project photo. Details differ by system.</p>
      </div>
    </div>
  </section>
);
