import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { unitizedFilm } from "@/data/films";

/** Portrait explainer film. Nothing downloads except the poster until play is pressed. */
export const FilmPlayer = forwardRef<HTMLVideoElement, { className?: string; eager?: boolean }>(({ className, eager = false }, ref) => (
  <video
    ref={ref}
    className={cn("w-full aspect-[9/16] rounded-2xl bg-stone-950 object-cover shadow-2xl", className)}
    controls
    playsInline
    preload={eager ? "metadata" : "none"}
    poster={unitizedFilm.poster}
    src={unitizedFilm.src}
    width={unitizedFilm.width}
    height={unitizedFilm.height}
    aria-label={unitizedFilm.name}
  />
));
FilmPlayer.displayName = "FilmPlayer";
