import { SITE_URL } from "@/data/company";
import { ORG_REF } from "@/lib/schema";

/** Explainer film: how a unitized curtain wall is made and installed. */
export const unitizedFilm = {
  path: "/how-unitized-curtain-walls-are-installed",
  src: "/films/unitized-curtain-wall-installation.mp4",
  poster: "/films/unitized-curtain-wall-installation-poster.webp",
  width: 720,
  height: 1280,
  name: "How a unitized curtain wall is made and installed",
  description:
    "A 54-second 3D explainer: how unitized curtain wall units are assembled in a workshop, hung on brackets floor by floor, allowed to move, drained and water tested before handover.",
  uploadDate: "2026-12-29T00:00:00+05:30",
  duration: "PT54S",
  /** Start and end in seconds. Text describes what the film shows. */
  chapters: [
    { start: 0, end: 4.5, name: "A finished unit arrives", text: "The glass wall is not built up on the building. Each unit reaches site already finished." },
    { start: 4.5, end: 15, name: "Assembly in the workshop", text: "An aluminium frame, double glazed glass, gaskets and sealant are put together, then size, glass and seals are checked before the unit leaves." },
    { start: 15, end: 22.5, name: "Brackets, line and level", text: "Brackets are fixed to the edge of every floor and set to one line and level." },
    { start: 22.5, end: 32.5, name: "Lifting and locking units", text: "The crew guides each unit down until its hooks sit on the brackets. The next unit goes in beside it and the two frames lock together." },
    { start: 32.5, end: 42.5, name: "Movement gap and drainage", text: "The gap between floors is deliberate: it lets the building move. Water that gets past the outer seal is drained back outside by the frame." },
    { start: 42.5, end: 49, name: "Floor by floor, then a water test", text: "Units go up floor by floor. The finished wall is water tested before handover." },
  ],
  /** Narration, word for word. */
  transcript:
    "This glass wall was not built up here. It arrived finished. Each unit is put together in a workshop. Aluminium frame. Double glazed glass. Gaskets. Sealant. It is checked before it leaves. On site, the brackets come first. They are fixed to the edge of every floor, then set to line and level. Now the unit is lifted in. The crew guides it down, until its hooks sit on the brackets. The next one goes in beside it, and the two frames lock together. Look at the joint between floors. This gap is deliberate. It lets the building move. And if water gets past the outer seal, the frame drains it back outside. Unit by unit. Floor by floor. Then a water test, before handover.",
} as const;

/** VideoObject belongs on the watch page only, so Google has one page to index. */
export const unitizedFilmSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${SITE_URL}${unitizedFilm.path}#video`,
  name: unitizedFilm.name,
  description: unitizedFilm.description,
  thumbnailUrl: [`${SITE_URL}${unitizedFilm.poster}`],
  uploadDate: unitizedFilm.uploadDate,
  duration: unitizedFilm.duration,
  contentUrl: `${SITE_URL}${unitizedFilm.src}`,
  url: `${SITE_URL}${unitizedFilm.path}`,
  width: unitizedFilm.width,
  height: unitizedFilm.height,
  inLanguage: "en-IN",
  isFamilyFriendly: true,
  transcript: unitizedFilm.transcript,
  publisher: ORG_REF,
  hasPart: unitizedFilm.chapters.map((c) => ({
    "@type": "Clip",
    name: c.name,
    startOffset: c.start,
    endOffset: c.end,
    url: `${SITE_URL}${unitizedFilm.path}?t=${c.start}`,
  })),
};
