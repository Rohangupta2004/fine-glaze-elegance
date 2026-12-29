/**
 * Service + city pages. Rule (SEO_KEYWORD_MAP.md): add one only when we have
 * real project proof in that city. `proof` slugs must exist in projects.ts.
 */
export interface LocalServicePage {
  slug: string;
  city: "Pune" | "Mumbai";
  serviceType: string;
  /** Parent service page, used in breadcrumbs. */
  parent: { name: string; path: string };
  title: string;
  description: string;
  h1: string;
  intro: string;
  hero: { src: string; alt: string };
  proof: { slug: string; note: string }[];
  sections: { heading: string; body: string }[];
  /** What to send us so that a quotation can be accurate. */
  checklist: string[];
  faqs: { q: string; a: string }[];
  related: { label: string; path: string }[];
}

export const localServicePages: Record<string, LocalServicePage> = {
  "acp-cladding-mumbai": {
    slug: "acp-cladding-mumbai",
    city: "Mumbai",
    serviceType: "ACP cladding",
    parent: { name: "ACP cladding", path: "/acp-aluminium-cladding" },
    title: "ACP Cladding Contractor in Mumbai | Fine Glaze",
    description: "ACP cladding, coping and canopies in Mumbai, with project records in Vile Parle, BKC and Byculla. See the work, the scope and what to send for a quote.",
    h1: "ACP cladding contractor in Mumbai",
    intro: "We install and repair aluminium composite panel cladding on hospitals, offices and residential towers in Mumbai. That covers the subframe, panels, copings, canopies and sealed joints.",
    hero: { src: "/projects/nanavati-max-hospital-39-1.webp", alt: "ACP cladding work at Nanavati Max Hospital, Vile Parle, Mumbai" },
    proof: [
      { slug: "nanavati-max-hospital", note: "ACP substructure, insulation, Eurobond panels and top coping on a working hospital, for L&T." },
      { slug: "naman-chambers", note: "Glazing and ACP cladding in Bandra Kurla Complex." },
      { slug: "fifc-tower", note: "ACP cladding with water leakage repair and maintenance, also in BKC." },
      { slug: "salsette-27", note: "Curved ramp canopies and ground-floor ACP canopies for two residential towers in Byculla." },
    ],
    sections: [
      { heading: "Coastal air changes the specification", body: "Salt and humidity are hard on fixings before they are hard on panels. For Mumbai elevations, settle the coating type, the fastener material and the separation between aluminium and steel at the start. A better panel on a corroding subframe is not a better facade." },
      { heading: "Copings and joints keep the rain out", body: "Many leaks blamed on cladding start at the top edge or around a window, not in the panel. At Nanavati Max Hospital our scope combines cladding with top coping and window leakage rectification, because the three meet at the same joints." },
      { heading: "Fire rating is a project decision, on paper", body: "Ask for the core classification, the test report for the exact product and the approval route for your building height and use. The fire consultant and the local authority decide what is acceptable. A label that says FR is not enough by itself." },
      { heading: "Working on an occupied building", body: "Hospitals and offices stay open during cladding work. Access method, working hours, debris control and material lifts affect the programme as much as the panel area does, so we settle them at the site survey." },
    ],
    checklist: ["Elevation drawings, or clear photos with approximate dimensions", "Building height, use and whether it is occupied", "Panel make, core and finish if already specified", "Fire consultant or authority requirements", "Condition of any existing cladding or subframe", "Access limits: road width, working hours, neighbouring buildings"],
    faqs: [
      { q: "Do you repair existing ACP cladding in Mumbai?", a: "Yes. ACP cladding repair and refixing is part of our recorded scope at Embassy 247 in Vikhroli, and our work at FIFC Tower in BKC includes ACP cladding with leakage repair and maintenance." },
      { q: "Which ACP brand do you use?", a: "We follow the project's approved vendor list. Alubond is one of our material partners, and Eurobond panels are used at Nanavati Max Hospital." },
      { q: "Can cladding and leakage repair be done together?", a: "Yes, and it is often sensible because copings, window edges and panel joints meet. The leak source should be investigated first so that new panels do not cover it." },
    ],
    related: [
      { label: "ACP cladding systems and finishes", path: "/acp-aluminium-cladding" },
      { label: "ACP installation process", path: "/blog/acp-cladding-installation-process-india" },
      { label: "Fire-rated ACP: ratings and documents", path: "/blog/fire-rated-acp-sheet-cladding-cost-nbc-fire-safety-norms-india" },
      { label: "ACP fire testing standards", path: "/blog/acp-fire-testing-standards-india-nbc2016" },
      { label: "Hospital facades", path: "/hospital-facade" },
      { label: "Facade maintenance in Mumbai", path: "/facade-maintenance-mumbai" },
    ],
  },

  "glass-railing-mumbai": {
    slug: "glass-railing-mumbai",
    city: "Mumbai",
    serviceType: "Glass railing installation",
    parent: { name: "Glass railings", path: "/glass-railings" },
    title: "Glass Railing Contractor in Mumbai | Fine Glaze",
    description: "Glass and stainless steel railings in Mumbai for balconies, sea-facing terraces and staircases. See completed work and what to check before you order.",
    h1: "Glass railing contractor in Mumbai",
    intro: "We design, supply and install glass, stainless steel and aluminium railings for homes and residential towers in Mumbai, including sea-facing terraces.",
    hero: { src: "/projects/jindal-house-46-2.webp", alt: "Stainless steel cable railing on the sea-front terrace at Jindal House, Mumbai, by Fine Glaze" },
    proof: [
      { slug: "jindal-house", note: "Glass and wire mesh railings for balconies, a sea-front terrace and window openings. Completed 2023." },
      { slug: "salsette-27", note: "Aluminium pipe shaft railings for Towers A and B in Byculla, designed, supplied and installed." },
    ],
    sections: [
      { heading: "The fixing carries the railing", body: "A glass railing is only as strong as its anchor. Slab edge thickness, reinforcement and any waterproofing layer decide whether a base channel, side fixing or posts will work. We look at the slab before we suggest a style." },
      { heading: "Choosing glass for a balcony or terrace", body: "Toughened glass breaks into small pieces and can leave an opening. Laminated glass is designed to hold together after breakage, which matters where people could fall. The structural engineer should confirm the build-up for the height, span and use." },
      { heading: "Sea-facing sites need more care", body: "Salt settles on stainless steel and shows as brown staining if it is not washed off. Grade, surface finish and regular cleaning all matter. Jindal House includes terrace sea-front railings, so this is a condition we have worked with." },
      { heading: "When glass is not the answer", body: "Shafts, service areas and some openings are better with pipe or wire mesh. At Salsette-27 we installed aluminium pipe railings in the shafts, and Jindal House uses mesh alongside glass." },
    ],
    checklist: ["Total running length and railing height", "Where it goes: balcony, terrace, staircase or shaft", "Slab edge detail or a photo of the edge", "Floor finish and waterproofing build-up", "Handrail preference and finish", "Lift or staircase access for the glass panels"],
    faqs: [
      { q: "Can a glass railing be installed in an occupied flat?", a: "Usually. Tell us the floor, the lift size and the society's working hours. These decide the panel size and how the glass is brought up." },
      { q: "Is stainless steel safe to use near the sea?", a: "It can be, with a suitable grade and finish and regular cleaning. Surface staining from salt is common on neglected railings near the coast." },
      { q: "Can you replace only the broken panel?", a: "Often, if the existing system and fixings are sound and a matching panel can be made. Send photos of the panel, the fixing and the edge, and we will tell you what a site visit needs to confirm." },
    ],
    related: [
      { label: "Glass railing systems", path: "/glass-railings" },
      { label: "Frameless balcony railings: systems and safety", path: "/blog/frameless-glass-railing-balustrade-cost-hardware-safety-standards-india" },
      { label: "Glass railing design and supports", path: "/blog/glass-railing-design-safety-guide-india" },
      { label: "Residential facades", path: "/residential-facade" },
      { label: "Glass railings in Pune", path: "/glass-railing-pune" },
      { label: "Facade contractor in Mumbai", path: "/facade-contractor-mumbai" },
    ],
  },

  "facade-maintenance-mumbai": {
    slug: "facade-maintenance-mumbai",
    city: "Mumbai",
    serviceType: "Facade maintenance",
    parent: { name: "Facade maintenance and AMC", path: "/maintenance-services" },
    title: "Facade Maintenance & Glass Repair in Mumbai | Fine Glaze",
    description: "Facade maintenance in Mumbai: sealant renewal, foggy glass replacement, leakage repair and AMC. Embassy REIT Best Vendor 2024 for Embassy 247, Vikhroli.",
    h1: "Facade maintenance in Mumbai",
    intro: "We maintain and repair glass and ACP facades on occupied buildings in Mumbai: sealant renewal, glass replacement, leakage investigation and planned maintenance contracts.",
    hero: { src: "/projects/embassy-247-37-1.webp", alt: "Embassy 247, Vikhroli, Mumbai, where Fine Glaze renews facade sealant and replaces glass" },
    proof: [
      { slug: "embassy-247", note: "About 80,500 running metres of water treatment and sealant work, and more than 200 foggy or damaged panels replaced." },
      { slug: "fifc-tower", note: "Water leakage repair, ACP cladding and facade maintenance in BKC." },
      { slug: "nanavati-max-hospital", note: "Window leakage rectification with new cladding and coping, on a working hospital." },
    ],
    sections: [
      { heading: "Start before the monsoon, not during it", body: "Sealant work needs dry joints and safe access, and both are hard to get once the rain sets in. An inspection in the dry months leaves time to agree the scope, order glass and finish the exposed elevations first." },
      { heading: "Foggy glass means the unit has failed", body: "Mist between two panes shows that the edge seal of the double glazed unit has let moisture in. Cleaning will not fix it. The unit has to be measured and replaced, usually from outside, while the office behind it keeps running." },
      { heading: "Find the leak before sealing it", body: "Water can enter at one joint and appear a floor below. We trace the path first, checking joints, copings, gaskets and drain slots, because a new bead of sealant over a blocked drain can trap water inside the system." },
      { heading: "A record you can use next year", body: "A maintenance visit should leave more than clean glass. Ask for a written condition report with locations, photos and priorities, so that the next budget is based on what was found." },
    ],
    checklist: ["Building height, number of floors and approximate facade area", "Facade type and age, if known", "Where leaks appear, and in what weather", "Number of foggy, cracked or missing panels", "Existing access: cradle, BMU, anchors or none", "Permitted working hours and building management contact"],
    faqs: [
      { q: "Will you maintain a facade that another contractor installed?", a: "Yes. We inspect it first to understand the system and its condition, then agree the scope. You can raise a request for leaks, glass, sealant, hardware or ACP on our service request page." },
      { q: "Can glass be replaced while the building is occupied?", a: "Yes. The replacement work at Embassy 247 in Vikhroli is carried out in phases on an occupied commercial building. Access, working hours and safety zones are agreed with the facility team." },
      { q: "What does a facade AMC cover?", a: "It depends on the contract. Typical items are periodic inspection, cleaning, sealant repair, glass replacement and a condition report. Check the exclusions, the response terms and who pays for access equipment." },
    ],
    related: [
      { label: "Raise a service request", path: "/service-request" },
      { label: "Facade maintenance and AMC", path: "/maintenance-services" },
      { label: "Facade waterproofing", path: "/facade-waterproofing" },
      { label: "Water leakage diagnosis and repair", path: "/blog/facade-water-leakage-rectification-monsoon-waterproofing-guide-india" },
      { label: "Facade AMC guide", path: "/facade-amc-guide" },
      { label: "Facade maintenance in Pune", path: "/facade-maintenance-pune" },
    ],
  },

  "facade-maintenance-pune": {
    slug: "facade-maintenance-pune",
    city: "Pune",
    serviceType: "Facade maintenance",
    parent: { name: "Facade maintenance and AMC", path: "/maintenance-services" },
    title: "Facade Maintenance & AMC in Pune | Fine Glaze",
    description: "Facade maintenance and AMC in Pune for IT parks, offices and residential towers. Ongoing contract at Embassy Techzone, Hinjewadi. See scope and next steps.",
    h1: "Facade maintenance and AMC in Pune",
    intro: "We look after glass, ACP and aluminium windows on campuses, offices and residential buildings in Pune, from our base in Mohammed Wadi and our fabrication unit in Pisoli.",
    hero: { src: "/projects/embassy-techzone-40-1.webp", alt: "Embassy Techzone, Hinjewadi, Pune, where Fine Glaze holds a facade maintenance contract" },
    proof: [
      { slug: "embassy-techzone", note: "An ongoing maintenance contract, after we installed spider glazing, ACP cladding and glass doors on Blocks 1, 2 and 6." },
      { slug: "nirmaann-estrellaa", note: "Window maintenance at a residential project, alongside new windows, louvers and glass railings." },
    ],
    sections: [
      { heading: "One campus, several facades", body: "IT parks grow in phases, so one site can hold spider glazing, ACP and framed windows of different ages. A useful plan lists each elevation separately, with its own inspection interval and known defects, instead of one blanket visit." },
      { heading: "What dust and hardware do over time", body: "Dust from roads and nearby construction packs into window tracks and drain slots. Sliding windows get heavy, locks go out of line and water sits where it should drain. Cleaning tracks and adjusting hardware is cheap compared with replacing a sash." },
      { heading: "Parts and small fabrication nearby", body: "Our Pisoli unit handles aluminium cutting, ACP routing and railing or louver sub-assembly. Replacement trims, panels and brackets can be made to the size measured on your building." },
      { heading: "From one repair to a contract", body: "You do not have to begin with an annual contract. Many buildings start with a single leak or a broken panel. The findings from that visit show whether planned maintenance is worth paying for." },
    ],
    checklist: ["Site location and number of buildings or blocks", "Facade types on each block, if known", "Open complaints: leaks, stuck windows, loose panels, broken glass", "Last inspection or cleaning date", "Access available: terrace anchors, cradle or boom lift space", "Vendor registration steps for your facility team"],
    faqs: [
      { q: "Which parts of Pune do you cover?", a: "Pune and Pimpri-Chinchwad, including Hinjewadi, Kharadi, Baner, Wakad, Hadapsar and Viman Nagar. Our office is in Mohammed Wadi and our fabrication unit is in Pisoli." },
      { q: "Do you maintain aluminium windows as well as glass facades?", a: "Yes. Window maintenance is part of our recorded scope at Nirmaann Estrellaa in Pune, along with fixed glass and three-track sliding windows." },
      { q: "How often should a facade be inspected?", a: "It depends on age, height, exposure and past defects. A check before the monsoon is a sensible minimum for most buildings, with closer checks where leaks or loose parts have already been found." },
    ],
    related: [
      { label: "Raise a service request", path: "/service-request" },
      { label: "Facade maintenance and AMC", path: "/maintenance-services" },
      { label: "IT park facades", path: "/it-park-facade" },
      { label: "Facade inspection checklist", path: "/blog/commercial-facade-inspection-maintenance-checklist-2026" },
      { label: "Facade AMC guide", path: "/facade-amc-guide" },
      { label: "Facade maintenance in Mumbai", path: "/facade-maintenance-mumbai" },
    ],
  },
};
