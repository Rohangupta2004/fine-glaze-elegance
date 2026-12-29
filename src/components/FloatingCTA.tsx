import { Phone } from "lucide-react";

const WHATSAPP_NUMBER = "918369233566";
const PHONE_NUMBER = "+918369233566";
const WHATSAPP_MESSAGE = "Hello Fine Glaze, I'm interested in your facade services. Please share details.";

const cell =
  "group relative flex h-12 w-12 items-center justify-center text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white";
const tooltip =
  "pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded bg-stone-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block";

/**
 * Call and WhatsApp shortcuts, joined into one compact bar at the bottom right.
 */
export default function FloatingCTA() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col divide-y divide-white/15 rounded bg-stone-900 shadow-lg shadow-black/20 ring-1 ring-white/15 sm:right-6">
      <a href={`tel:${PHONE_NUMBER}`} aria-label="Call Fine Glaze" className={`${cell} rounded-t hover:bg-primary`}>
        <Phone className="h-5 w-5" strokeWidth={1.75} />
        <span className={tooltip}>Call +91 8369233566</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${cell} rounded-b hover:bg-[#128C7E]`}
      >
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6" aria-hidden="true">
          <path d="M16.004 3.2C8.924 3.2 3.2 8.924 3.2 16.004c0 2.26.588 4.468 1.708 6.416L3.2 28.8l6.58-1.724A12.73 12.73 0 0 0 16.004 28.8c7.08 0 12.796-5.724 12.796-12.796S23.084 3.2 16.004 3.2Zm0 23.392a10.55 10.55 0 0 1-5.384-1.472l-.384-.228-3.996 1.048 1.068-3.9-.252-.4a10.53 10.53 0 0 1-1.616-5.636c0-5.832 4.744-10.576 10.576-10.576 5.828 0 10.572 4.744 10.572 10.576-.004 5.836-4.748 10.588-10.584 10.588Zm5.8-7.924c-.316-.16-1.876-.928-2.168-1.032-.292-.108-.504-.16-.716.16-.212.316-.824 1.032-1.008 1.244-.188.212-.372.24-.688.08-.316-.16-1.336-.492-2.544-1.572-.94-.84-1.576-1.876-1.76-2.192-.188-.316-.02-.488.14-.644.144-.14.316-.372.476-.556.16-.188.212-.316.316-.532.108-.212.056-.4-.028-.556-.08-.16-.716-1.724-.98-2.36-.256-.62-.52-.536-.716-.544-.188-.008-.4-.012-.612-.012a1.17 1.17 0 0 0-.848.4c-.292.316-1.112 1.084-1.112 2.648 0 1.564 1.14 3.076 1.296 3.288.16.212 2.24 3.42 5.428 4.796.76.328 1.352.524 1.816.668.76.244 1.456.208 2.004.128.612-.092 1.876-.768 2.14-1.508.268-.744.268-1.38.188-1.508-.08-.132-.292-.212-.612-.372Z" />
        </svg>
        <span className={tooltip}>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
