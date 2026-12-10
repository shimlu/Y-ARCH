export type FinishTierId = "bare" | "standard" | "elegant" | "luxury";
export type ProjectCategory = "all" | "residential" | "interiors" | "commercial";
export type StoreyOption = 1 | 2 | 3;

export interface FinishTier {
  id: FinishTierId;
  name: string;
  shortName: string;
  rateLabel: string;
  minPerSqm: number;
  maxPerSqm: number;
  isOpenEnded: boolean;
  popular?: boolean;
  image: string;
  specs: {
    walls: string;
    flooring: string;
    ceiling: string;
    openings: string;
  };
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  meta: string;
  summary: string;
  materials: string[];
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  featuredCarousel?: boolean;
  sqm: number;
  tierId: FinishTierId;
  location: string;
  cover: string;
  gallery: ProjectGalleryItem[];
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "residential", label: "Residential" },
  { id: "interiors", label: "Bespoke Interiors" },
  { id: "commercial", label: "Commercial" },
];

export const FINISH_TIERS: FinishTier[] = [
  {
    id: "bare",
    name: "Bare Finish",
    shortName: "Bare",
    rateLabel: "₱28,000 – ₱30,000 / sqm",
    minPerSqm: 28000,
    maxPerSqm: 30000,
    isOpenEnded: false,
    image: "/images/tiers/bare.jpg",
    specs: {
      walls: "Concrete finish (no paint)",
      flooring: "Cement finish",
      ceiling: "No ceiling",
      openings: "Plain window, plain door, no railing",
    },
  },
  {
    id: "standard",
    name: "Standard Finish",
    shortName: "Standard",
    rateLabel: "₱30,000 – ₱35,000 / sqm",
    minPerSqm: 30000,
    maxPerSqm: 35000,
    isOpenEnded: false,
    image: "/images/tiers/standard.jpg",
    specs: {
      walls: "Paint + painted accent walls",
      flooring: "Ceramic tiles",
      ceiling: "Drop/cove painted ceiling",
      openings: "Awning window, panel door, steel railing",
    },
  },
  {
    id: "elegant",
    name: "Elegant Finish",
    shortName: "Elegant",
    rateLabel: "₱35,000 – ₱40,000 / sqm",
    minPerSqm: 35000,
    maxPerSqm: 40000,
    isOpenEnded: false,
    popular: true,
    image: "/images/tiers/elegant.jpg",
    specs: {
      walls: "Painted + cladding accent wall",
      flooring: "Ceramic tiles & SPC flooring",
      ceiling: "Drop/cove + PVC panel accents",
      openings:
        "Powder-coated tempered glass, solid wood door, tempered glass railing",
    },
  },
  {
    id: "luxury",
    name: "Luxury Finish",
    shortName: "Luxury",
    rateLabel: "₱40,000+ / sqm",
    minPerSqm: 40000,
    maxPerSqm: 48000,
    isOpenEnded: true,
    image: "/images/tiers/luxury.jpg",
    specs: {
      walls: "Cladding & natural stone",
      flooring: "Ceramic, SPC & engineered wood",
      ceiling: "Drop/cove, PVC & high-end WPC ceiling",
      openings:
        "Powder-coated tempered glass, solid wood / uPVC door, tempered glass railing",
    },
  },
];

export const SELECTED_WORKS: ProjectItem[] = [
  {
    id: "sierra-ridge-residence",
    title: "Sierra Ridge Residence",
    meta: "280 SQM · LUXURY FINISH · DESIGN & BUILD",
    summary:
      "Cantilevered board-formed concrete and glass hillside villa oriented toward the western mountain ridge.",
    materials: ["Board-Formed Concrete", "Warm Cedar", "Tempered Glass"],
    category: "residential",
    categoryLabel: "Residential",
    year: "2026",
    featuredCarousel: true,
    sqm: 280,
    tierId: "luxury",
    location: "Sierra Highlands",
    cover: "/images/projects/ridge-residence/exterior.jpg",
    gallery: [
      {
        src: "/images/projects/ridge-residence/exterior.jpg",
        caption: "Cantilevered Concrete & Timber Exterior",
      },
      {
        src: "/images/projects/courtyard/living.jpg",
        caption: "Main Living & Stone Feature Wall",
      },
      {
        src: "/images/projects/courtyard/dining.jpg",
        caption: "Courtyard-Facing Dining Hall",
      },
      {
        src: "/images/projects/courtyard/kitchen-elevation.jpg",
        caption: "Custom Walnut & Dark Marble Kitchen",
      },
    ],
  },
  {
    id: "atelier-walk-in-suite",
    title: "The Atelier Walk-In Suite",
    meta: "45 SQM · LUXURY MILLWORK · INTERIOR FIT-OUT",
    summary:
      "Precision modular dressing suite with tinted glass doors, linear LED joinery, and a central display island.",
    materials: ["Tinted Glass", "Matte Lacquer", "Linear LED Millwork"],
    category: "interiors",
    categoryLabel: "Bespoke Interiors",
    year: "2026",
    featuredCarousel: true,
    sqm: 45,
    tierId: "luxury",
    location: "BGC, Taguig",
    cover: "/images/projects/atelier-wardrobe/island-wide.jpg",
    gallery: [
      {
        src: "/images/projects/atelier-wardrobe/island-wide.jpg",
        caption: "Center Glass Display Island & Cove Lighting",
      },
      {
        src: "/images/projects/atelier-wardrobe/glass-wardrobe.jpg",
        caption: "Tinted Glass Sliding Wardrobe & Linear LED",
      },
      {
        src: "/images/projects/atelier-wardrobe/pendant-island.jpg",
        caption: "Suspended Orb Luminaires & Vanity Zone",
      },
    ],
  },
  {
    id: "timber-courtyard-residence",
    title: "Timber & Courtyard Residence",
    meta: "240 SQM · ELEGANT FINISH · DESIGN & BUILD",
    summary:
      "Warm tropical residence organized around a sunlit bamboo pocket courtyard and slatted oak partitions.",
    materials: ["Natural Stone", "Fluted Oak", "SPC Flooring"],
    category: "residential",
    categoryLabel: "Residential",
    year: "2025",
    featuredCarousel: true,
    sqm: 240,
    tierId: "elegant",
    location: "Alabang, Muntinlupa",
    cover: "/images/projects/courtyard/living.jpg",
    gallery: [
      {
        src: "/images/projects/courtyard/living.jpg",
        caption: "Living Volume & Vertical Timber Slats",
      },
      {
        src: "/images/projects/courtyard/dining.jpg",
        caption: "Natural Light Bamboo Courtyard Dining",
      },
      {
        src: "/images/projects/courtyard/kitchen-elevation.jpg",
        caption: "Full-Height Millwork & Stone Backsplash",
      },
    ],
  },
  {
    id: "solis-wellness-studio",
    title: "Solis Wellness Studio",
    meta: "110 SQM · COMMERCIAL FIT-OUT · DESIGN & BUILD",
    summary:
      "Calm clinical hospitality interior defined by curved olive millwork, acoustic drapery, and soft arched thresholds.",
    materials: ["Curved Olive Laminate", "Acoustic Drapery", "Frameless Glass"],
    category: "commercial",
    categoryLabel: "Commercial",
    year: "2026",
    featuredCarousel: true,
    sqm: 110,
    tierId: "elegant",
    location: "Makati, Metro Manila",
    cover: "/images/projects/solis-wellness/reception-desk.jpg",
    gallery: [
      {
        src: "/images/projects/solis-wellness/reception-desk.jpg",
        caption: "Curved Olive Reception & Timber Counter",
      },
      {
        src: "/images/projects/solis-wellness/reception-arch.jpg",
        caption: "Illuminated Archway & Treatment Entry",
      },
      {
        src: "/images/projects/solis-wellness/lobby-wide.jpg",
        caption: "Main Waiting & Consultation Lobby",
      },
    ],
  },
  {
    id: "the-oak-suite",
    title: "The Oak Suite Residence",
    meta: "78 SQM · ELEGANT FINISH · INTERIOR FIT-OUT",
    summary:
      "Compact urban residence uniting fluted oak media millwork with an integrated dining and kitchen volume.",
    materials: ["Fluted Oak", "Matte White Lacquer", "Warm Timber"],
    category: "interiors",
    categoryLabel: "Bespoke Interiors",
    year: "2025",
    sqm: 78,
    tierId: "elegant",
    location: "Ortigas, Metro Manila",
    cover: "/images/projects/oak-suite/living-tv.jpg",
    gallery: [
      {
        src: "/images/projects/oak-suite/living-tv.jpg",
        caption: "Fluted Oak Media Wall & Compact Living",
      },
      {
        src: "/images/projects/oak-suite/living-dining.jpg",
        caption: "Integrated Kitchenette & Dining Nook",
      },
    ],
  },
  {
    id: "horizon-modern-residence",
    title: "Horizon Modern Residence",
    meta: "180 SQM · ELEGANT FINISH · DESIGN & BUILD",
    summary:
      "Two-storey tropical minimalist residence engineered for cross-ventilation, clean cantilevers, and natural daylight.",
    materials: ["Architectural Concrete", "Cedar Soffit", "Powder-Coated Steel"],
    category: "residential",
    categoryLabel: "Residential",
    year: "2026",
    sqm: 180,
    tierId: "elegant",
    location: "Tagaytay Ridge",
    cover: "/images/hero/residence-built.jpg",
    gallery: [
      {
        src: "/images/hero/residence-built.jpg",
        caption: "Completed Concrete, Timber & Steel-Glass Elevation",
      },
      {
        src: "/images/hero/residence-blueprint.jpg",
        caption: "Architectural CAD Wireframe & Datum Study",
      },
    ],
  },
];

export const FEATURED_CAROUSEL_WORKS = SELECTED_WORKS.filter(
  (p) => p.featuredCarousel
);

export const HOME_SELECTED_WORKS = SELECTED_WORKS.slice(0, 4);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return SELECTED_WORKS.find((p) => p.id === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const idx = SELECTED_WORKS.findIndex((p) => p.id === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev =
    SELECTED_WORKS[(safeIdx - 1 + SELECTED_WORKS.length) % SELECTED_WORKS.length];
  const next = SELECTED_WORKS[(safeIdx + 1) % SELECTED_WORKS.length];
  return { prev, next };
}

export const BUILD_SCOPE_ITEMS = [
  {
    label: "STRUCTURE & CIVIL",
    value: "Excavation, reinforced concrete footings, columns, beams & slabs",
  },
  {
    label: "ARCHITECTURAL FINISH",
    value: "Masonry, plastering, tiling, ceiling works & selected tier materials",
  },
  {
    label: "MEP ROUGH-INS",
    value: "Complete electrical wiring, sanitary/waterline plumbing & fixtures",
  },
  {
    label: "SITE MANAGEMENT",
    value: "Dedicated project engineer, weekly photo logs & milestone billing",
  },
];

export const PROCESS_STEPS = [
  {
    index: "01 / CONCEPT",
    title: "Concept",
    description: "Spatial planning, 3D visualization, and budget alignment.",
  },
  {
    index: "02 / BLUEPRINT",
    title: "Blueprint",
    description: "Complete architectural, structural, and permit-ready plans.",
  },
  {
    index: "03 / BUILD",
    title: "Build",
    description: "Turnkey site execution with transparent milestone tracking.",
  },
  {
    index: "04 / HANDOVER",
    title: "Handover",
    description: "Final inspection, quality sign-off, and move-in readiness.",
  },
];

export const STUDIO_INFO = {
  brandShort: "YEXUE",
  brandFull: "YEXUE ARCHITECTURE",
  tagline: "Design | Build",
  motto: "Spaces • People • Better Living",
  phoneDisplay: "+63 900 000 0000",
  phoneHref: "tel:+639000000000",
  email: "hello@yexue.studio",
  emailHref: "mailto:hello@yexue.studio",
  location: "Metro Manila, Philippines",
  messengerUrl: "https://m.me/yexuearchitecture",
};

export function buildMessengerHref(message: string): string {
  return `${STUDIO_INFO.messengerUrl}?text=${encodeURIComponent(message)}`;
}

export function formatPhp(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function formatCompactMillions(amount: number): string {
  return `₱${(amount / 1_000_000).toFixed(2)}M`;
}

export function estimateTimelineMonths(
  sqm: number,
  storeys: StoreyOption
): string {
  const base = sqm <= 100 ? 5 : sqm <= 180 ? 7 : sqm <= 280 ? 9 : 11;
  const storeyAdd = storeys === 1 ? 0 : storeys === 2 ? 1 : 2;
  const minMonths = base + storeyAdd;
  return `${minMonths} – ${minMonths + 2} Months`;
}

