interface ServiceGuideGroup { label: string; heading: string; guides: { slug: string; title: string }[] }

/**
 * Which articles belong to which service page. Drives the guide list on each
 * service page and the service links at the end of each article, so both sides
 * always link to each other. Every article must appear at least once
 * (checked in serviceGuides.test.ts). Titles are typed here on purpose: importing
 * the article data would add all article text to every service page download.
 */
export const serviceGuides: Record<string, ServiceGuideGroup> = {
  "/curtain-wall-systems": {
    label: "Curtain wall systems",
    heading: "Curtain wall guides",
    guides: [
      { slug: "unitized-vs-stick-curtain-wall-systems-cost-comparison-india-2026", title: "Unitized or stick: which system to choose" },
      { slug: "curtain-wall-engineering-wind-load-india", title: "Wind load and structural design" },
      { slug: "curtain-wall-installation-process-india", title: "How curtain walls are installed" },
      { slug: "curtain-wall-vs-window-wall-comparison-india", title: "Curtain wall compared with window wall" },
      { slug: "aluminium-section-profiles-curtain-wall-india", title: "Aluminium sections and profiles" },
      { slug: "curtain-wall-cost-per-sq-ft-india-2026", title: "What affects curtain wall cost" },
      { slug: "facade-engineering-high-rise-buildings-india-guide", title: "Facade engineering for high-rise buildings" },
      { slug: "double-skin-facade-benefits-india", title: "Double skin facades" },
    ],
  },
  "/structural-glazing": {
    label: "Structural glazing",
    heading: "Structural glazing and glass guides",
    guides: [
      { slug: "spider-glazing-systems-benefits-cost-india", title: "Spider glazing: fittings, glass and design" },
      { slug: "point-fixed-glazing-vs-curtain-wall", title: "Point-fixed glazing compared with curtain wall" },
      { slug: "frameless-glass-facade-vs-framed-systems-india", title: "Frameless or framed glass facades" },
      { slug: "structural-glazing-cost-per-sq-ft-india-2026-price-guide", title: "Structural glazing cost: compare the full scope" },
      { slug: "structural-glazing-cost-india-2026", title: "Structural glazing cost per sq ft" },
      { slug: "types-of-glass-for-building-facades", title: "Types of glass for facades" },
      { slug: "glass-selection-guide-u-value-shgc-is2553", title: "Choosing glass by U-value and SHGC" },
      { slug: "glass-facade-safety-standards-india-is2553", title: "Glass safety standards" },
      { slug: "fire-rated-glass-facade-requirements-india", title: "Fire-rated glass requirements" },
    ],
  },
  "/acp-aluminium-cladding": {
    label: "ACP cladding",
    heading: "ACP cladding guides",
    guides: [
      { slug: "acp-vs-hpl-cladding-comparison", title: "ACP compared with HPL" },
      { slug: "acp-cladding-installation-process-india", title: "How ACP cladding is installed" },
      { slug: "acp-fire-testing-standards-india-nbc2016", title: "ACP fire testing standards" },
      { slug: "fire-rated-acp-sheet-cladding-cost-nbc-fire-safety-norms-india", title: "Fire-rated ACP: ratings and documents" },
      { slug: "aluminium-composite-panel-brands-india-comparison", title: "ACP sheet brands compared" },
      { slug: "acp-sheet-price-per-sq-ft-india-2026", title: "ACP sheet price per sq ft" },
      { slug: "facade-refurbishment-benefits-cost-india", title: "Refurbishing an old facade" },
      { slug: "facade-lighting-design-commercial-buildings-india", title: "Facade lighting design" },
    ],
  },
  "/aluminium-windows-doors": {
    label: "Aluminium windows and doors",
    heading: "Window and glass guides",
    guides: [
      { slug: "aluminium-window-systems-guide-india", title: "Aluminium window systems explained" },
      { slug: "system-aluminium-windows-vs-conventional-sliding-fenestration-cost", title: "System windows and thermal breaks" },
      { slug: "aluminium-facade-vs-upvc-windows", title: "Aluminium compared with uPVC" },
      { slug: "double-glazed-units-dgu-vs-triple-glazing-commercial-facade-india", title: "Double or triple glazing" },
      { slug: "double-glazed-window-cost-india-2026", title: "Double glazed window cost" },
      { slug: "aluminium-window-cost-per-sq-ft-india-2026", title: "Aluminium window cost per sq ft" },
      { slug: "acoustic-glass-facades-noise-reduction-india", title: "Glass for noise reduction" },
    ],
  },
  "/glass-railings": {
    label: "Glass railings",
    heading: "Glass railing guides",
    guides: [
      { slug: "frameless-glass-railing-balustrade-cost-hardware-safety-standards-india", title: "Frameless balcony railings and safety" },
      { slug: "glass-railing-design-safety-guide-india", title: "Railing design and supports" },
      { slug: "glass-railing-cost-india-2026", title: "Glass railing cost per running foot" },
      { slug: "glass-facade-safety-standards-india-is2553", title: "Glass safety standards" },
    ],
  },
  "/glass-partitions": {
    label: "Glass partitions",
    heading: "Glass partition guides",
    guides: [
      { slug: "frameless-glass-office-partitions-cost-design-guide-2026", title: "Office partitions: glass and acoustic choices" },
      { slug: "glass-partition-cost-india-2026", title: "Glass partition cost per sq ft" },
      { slug: "smart-glass-facade-benefits-cost-india", title: "Switchable smart glass" },
      { slug: "acoustic-glass-facades-noise-reduction-india", title: "Glass for noise reduction" },
    ],
  },
  "/skylights-canopies": {
    label: "Skylights and canopies",
    heading: "Skylight and canopy guides",
    guides: [
      { slug: "glass-skylight-design-benefits-india", title: "Glass skylight design" },
      { slug: "glass-canopy-design-benefits-india", title: "Glass canopy design" },
      { slug: "polycarbonate-roofing-vs-glass-roofing-india", title: "Polycarbonate or glass roofing" },
      { slug: "types-of-glass-for-building-facades", title: "Types of glass for facades" },
    ],
  },
  "/aluminium-louvers": {
    label: "Aluminium louvers",
    heading: "Shading and energy guides",
    guides: [
      { slug: "architectural-aluminium-sun-louvers-aerofoil-fins-energy-reduction", title: "Sun louvers: design and cost factors" },
      { slug: "building-envelope-thermal-performance-india", title: "Thermal performance of the building envelope" },
      { slug: "energy-efficient-glass-facades-india", title: "Energy efficient glass facades" },
      { slug: "sustainable-green-building-facade-design-leed-igbc-ecbc-compliance-india", title: "Green building facade requirements" },
      { slug: "double-skin-facade-benefits-india", title: "Double skin facades" },
    ],
  },
  "/maintenance-services": {
    label: "Facade maintenance",
    heading: "Facade maintenance guides",
    guides: [
      { slug: "commercial-facade-inspection-maintenance-checklist-2026", title: "Facade inspection checklist" },
      { slug: "facade-water-leakage-rectification-monsoon-waterproofing-guide-india", title: "Finding and repairing facade leaks" },
      { slug: "facade-safety-during-monsoon-india", title: "Facade checks before and after monsoon" },
      { slug: "facade-amc-commercial-building-maintenance-checklist-cost-india", title: "What a facade AMC should cover" },
      { slug: "facade-maintenance-guide-india", title: "Building facade maintenance" },
      { slug: "glass-facade-cleaning-methods-india", title: "Glass facade cleaning methods" },
      { slug: "facade-access-systems-bmu-india", title: "Facade access systems and BMU" },
      { slug: "facade-refurbishment-benefits-cost-india", title: "Refurbishing an old facade" },
    ],
  },
  "/services": {
    label: "All facade services",
    heading: "Planning a facade project",
    guides: [
      { slug: "how-to-choose-facade-contractor-india", title: "How to choose a facade contractor" },
      { slug: "facade-contractor-vs-general-contractor", title: "Facade contractor or general contractor" },
      { slug: "facade-design-trends-india-2026", title: "Facade design trends" },
      { slug: "facade-engineering-high-rise-buildings-india-guide", title: "Facade engineering for high-rise buildings" },
      { slug: "sustainable-green-building-facade-design-leed-igbc-ecbc-compliance-india", title: "Green building facade requirements" },
      { slug: "fire-rated-glass-facade-requirements-india", title: "Fire-rated glass requirements" },
    ],
  },
};

const pagesFor = (slug: string) => Object.entries(serviceGuides).filter(([, group]) => group.guides.some((guide) => guide.slug === slug));

export const sharesServicePage = (a: string, b: string) => {
  const pages = pagesFor(b).map(([path]) => path);
  return pagesFor(a).some(([path]) => pages.includes(path));
};

/** Service pages that cover an article's topic, then the two city pages. */
export function articleServiceLinks(slug: string): { label: string; href: string }[] {
  return [
    ...pagesFor(slug).map(([href, group]) => ({ label: group.label, href })),
    { label: "Facade contractor in Pune", href: "/facade-contractor-pune" },
    { label: "Facade contractor in Mumbai", href: "/facade-contractor-mumbai" },
  ];
}
