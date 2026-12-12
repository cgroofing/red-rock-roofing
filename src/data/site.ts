const BASE = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';

export const phoneDisplay = '(801) 555-5555';
export const phoneHref = 'tel:+18015555555';

export interface NavChild {
  label: string;
  note: string;
  href: string;
}

export interface NavGroupLink {
  label: string;
  href: string;
}

export interface NavGroup {
  heading: string;
  links: NavGroupLink[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
  groups?: NavGroup[];
}

export const residentialGroups: NavGroup[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Roof Replacement', href: BASE + 'residential/roof-replacement/' },
      { label: 'New Construction', href: BASE + 'residential/new-construction/' },
      { label: 'Inspections & Maintenance', href: BASE + 'residential/inspections-maintenance/' },
      { label: 'Repairs', href: BASE + 'residential/repairs/' },
    ],
  },
  {
    heading: 'Roof Types',
    links: [
      { label: 'Asphalt Shingles', href: BASE + 'residential/asphalt-shingles/' },
      { label: 'Standing Seam Metal', href: BASE + 'residential/standing-seam-metal/' },
      { label: 'Synthetic Shake & Slate', href: BASE + 'residential/synthetic-shake-slate/' },
      { label: 'Tile', href: BASE + 'residential/tile/' },
      { label: 'Stone-Coated Steel', href: BASE + 'residential/stone-coated-steel/' },
      { label: 'Cedar Shake', href: BASE + 'residential/cedar-shake/' },
      { label: 'Solar Roofing', href: BASE + 'residential/solar-roofing/' },
    ],
  },
];

export const commercialGroups: NavGroup[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Roof Replacement', href: BASE + 'commercial/roof-replacement/' },
      { label: 'Repairs', href: BASE + 'commercial/repairs/' },
      { label: 'Maintenance Plans', href: BASE + 'commercial/maintenance-plans/' },
    ],
  },
  {
    heading: 'Roof Systems',
    links: [
      { label: 'TPO & EPDM', href: BASE + '#commercial' },
      { label: 'Standing Seam Metal', href: BASE + '#commercial' },
      { label: 'Roof Coatings', href: BASE + '#commercial' },
    ],
  },
];

export const navItems: NavItem[] = [
  {
    label: 'Residential',
    href: BASE + '#services',
    groups: residentialGroups,
  },
  { label: 'Commercial', href: BASE + '#commercial', groups: commercialGroups },
  { label: 'Gallery', href: BASE + '#gallery' },
  {
    label: 'Company',
    href: BASE + '#about',
    children: [
      { label: 'Our Team', note: 'Owner-led, start to finish', href: BASE + '#about' },
      { label: 'Our Manufacturers', note: 'The best supplies in the industry', href: BASE + '#manufacturers' },
      { label: 'Service Area', note: 'Wasatch Front and Wasatch Back', href: BASE + '#area' },
    ],
  },
  {
    label: 'Resources',
    href: BASE + '#process',
    children: [
      { label: 'Our Process', note: 'What to expect, step by step', href: BASE + '#process' },
      { label: 'Free Estimate', note: 'Detailed, written, and honest', href: BASE + '#estimate' },
      { label: 'Reviews', note: 'What Utah homeowners say', href: BASE + '#reviews' },
      { label: 'FAQ', note: 'Cost, timing, permits, and warranty', href: BASE + '#faq' },
    ],
  },
];

export interface Badge {
  src: string;
  alt: string;
  tall?: boolean;
}

export const partnerBadges: Badge[] = [
  { src: BASE + 'images/badge-master-elite.png', alt: 'GAF Master Elite factory-certified roofing contractor', tall: true },
  { src: BASE + 'images/badge-spec.png', alt: 'SPEC Building Materials Corporation' },
  { src: BASE + 'images/badge-uniflex.png', alt: 'Uniflex Premier Elite Contractor Network' },
  { src: BASE + 'images/badge-abc.png', alt: 'ABC Supply Co.', tall: true },
  { src: BASE + 'images/badge-national-coatings.jpg', alt: 'National Coatings approved applicator, roofing systems' },
  { src: BASE + 'images/badge-gaf-care.png', alt: 'GAF CARE, Center for the Advancement of Roofing Excellence' },
];

export const manufacturerBadges: Badge[] = [
  { src: BASE + 'images/badge-master-elite.png', alt: 'GAF Master Elite factory-certified roofing contractor', tall: true },
  { src: BASE + 'images/badge-abc.png', alt: 'ABC Supply Co.' },
  { src: BASE + 'images/badge-spec.png', alt: 'SPEC Building Materials Corporation' },
  { src: BASE + 'images/badge-uniflex.png', alt: 'Uniflex Premier Elite Contractor Network' },
  { src: BASE + 'images/badge-national-coatings.jpg', alt: 'National Coatings approved applicator, roofing systems' },
  { src: BASE + 'images/badge-gaf-care.png', alt: 'GAF CARE, Center for the Advancement of Roofing Excellence' },
];

export interface Review {
  quote: string;
  who: string;
}

export const reviews: Review[] = [
  { quote: 'Clean, on time, under budget, and treated us like family from the start. Just a stellar experience.', who: 'David, Park City' },
  { quote: 'Caleb\u2019s crew replaced our roof in two days and left the yard cleaner than they found it. The new roof completely changed how the house looks.', who: 'Sarah Mitchell, Lehi' },
  { quote: 'Three other companies tried to sell me a full replacement. Red Rock inspected it, showed me photos, and fixed what actually needed fixing.', who: 'Tom Beckett, Heber City' },
  { quote: 'They coordinated directly with our builder and hit every date. The standing seam work is the first thing people notice now.', who: 'James Whitaker, Alpine' },
  { quote: 'Our warehouse roof had leaked for years. Red Rock coated it instead of tearing it off, and it has been dry ever since.', who: 'Melissa Grant, Salt Lake City' },
];

export interface ServiceRow {
  num: number;
  title: string;
  body: string;
  ariaLabel: string;
  href?: string;
  src: string;
  alt: string;
}

export const residentialRows: ServiceRow[] = [
  { num: 1, title: 'Replacement', body: 'We install premium roofing systems designed to protect your home, enhance its appearance, and perform for decades in Utah\u2019s demanding climate.', ariaLabel: 'Get an estimate for roof replacement', href: BASE + 'residential/roof-replacement/', src: BASE + 'images/replacement.webp', alt: 'Red Rock Roofing installer nailing a new roofing system over synthetic underlayment' },
  { num: 2, title: 'New construction', body: 'We work closely with homeowners, builders, and architects to deliver roofing systems that balance beauty, durability, and long-term value.', ariaLabel: 'Get an estimate for new construction roofing', href: BASE + 'residential/new-construction/', src: BASE + 'images/new-construction.jpg', alt: 'Custom Utah home under construction with a new Red Rock roof deck and underlayment' },
  { num: 3, title: 'Inspection', body: 'Our thorough inspections help identify damage, wear, and potential concerns before they threaten your home or investment, with honest findings in writing.', ariaLabel: 'Schedule a roof inspection', href: BASE + 'residential/inspections-maintenance/', src: BASE + 'images/inspection.jpg', alt: 'Red Rock Roofing inspector examining shingles with a clipboard during a roof inspection' },
  { num: 4, title: 'Repairs & maintenance', body: 'Leaks, storm damage, failing flashing, and worn ventilation, found fast and fixed properly. Scheduled maintenance keeps a good roof performing for years longer.', ariaLabel: 'Get help with a roof repair', href: BASE + 'residential/repairs/', src: BASE + 'images/shingle-install.jpg', alt: 'Installer hand-placing architectural shingles on a roof slope' },
];

export const builderFeatures: string[] = [
  'Builder and architect coordination',
  'Standing seam metal and designer shingles',
  'Timberline Solar integration',
  'Photo-documented installation',
];

export interface SystemCard {
  tag: string;
  title: string;
  body: string;
}

export const commercialSystems: SystemCard[] = [
  { tag: 'Single-Ply', title: 'TPO & EPDM', body: 'Proven low-slope membranes, including Firestone systems, welded and sealed for decades of watertight service.' },
  { tag: 'Metal', title: 'Standing Seam Metal', body: 'Architectural metal roofing for commercial and mountain properties that need strength and a clean finish.' },
  { tag: 'Coatings', title: 'Roof Coatings', body: 'Uniflex and National Coatings systems that restore a sound roof and extend its life without a tear-off.' },
  { tag: 'Programs', title: 'Maintenance Plans', body: 'Scheduled inspections, documented condition reports, and priority repairs that keep small issues small.' },
];

export interface SolarCard {
  src: string;
  alt: string;
  title: string;
  body: string;
}

export const solarCards: SolarCard[] = [
  { src: BASE + 'images/solar-compatible.jpg', alt: 'Home with Timberline Solar shingles blended into a Timberline shingle roof', title: 'Made to match Timberline', body: 'Solar shingles blend with Timberline roofing for a clean, low-profile look that HOAs and architects approve.' },
  { src: BASE + 'images/solar-battery.jpg', alt: 'Homeowners in front of their home with a solar shingle roof and battery storage', title: 'Battery storage ready', body: 'Pair your roof with battery storage to keep the lights on during outages and use more of the power you make.' },
  { src: BASE + 'images/stock-solar-warranty.jpg', alt: 'Home with a GAF Timberline Solar shingle roof installed as one system', title: 'One roof, one warranty', body: 'Roof and solar installed together by a GAF Master Elite contractor, covered as one system.' },
];

export interface Credential {
  tag: string;
  title: string;
  body: string;
}

export const credentials: Credential[] = [
  { tag: 'GAF', title: 'Master Elite\u00AE Certified', body: 'Fewer than 2% of U.S. roofers earn Master Elite status. It is why Red Rock can offer GAF\u2019s strongest factory-backed warranty coverage.' },
  { tag: 'Uniflex', title: 'Premier Elite Contractor', body: 'Top-tier status in the Uniflex contractor network for commercial coating systems, earned through training and installation quality.' },
  { tag: 'National Coatings', title: 'Approved Applicator', body: 'Approved to apply National Coatings roofing systems on commercial properties, with manufacturer support behind every job.' },
];

export interface Step {
  title: string;
  body: string;
}

export const processSteps: Step[] = [
  { title: 'Inspection', body: 'We get on the roof, document its condition with photos, and tell you honestly what it needs and what it does not.' },
  { title: 'Written estimate', body: 'A detailed, itemized estimate with materials, scope, and pricing in writing, so you can decide without a sales pitch.' },
  { title: 'Installation', body: 'Certified crews install your system to manufacturer spec, with photo updates while the work is underway.' },
  { title: 'Walkthrough & warranty', body: 'We clean up, walk the finished roof with you, and register your warranty before we call it done.' },
];

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export const galleryImages: GalleryImage[] = [
  { src: BASE + 'images/stock-gallery-home.jpg', alt: 'Completed custom home with stone walls and a metal roof in Alpine', caption: 'Alpine \u00B7 Custom home, metal roof' },
  { src: BASE + 'images/stock-gallery-construction.jpg', alt: 'Roof trusses set on a custom home under construction', caption: 'New construction \u00B7 Roof framing' },
  { src: BASE + 'images/metal.jpg', alt: 'Standing seam metal panel installation in progress', caption: 'Standing seam metal \u00B7 Installation' },
  { src: BASE + 'images/stock-gallery-shingles.jpg', alt: 'Ridge shingles being nailed down during a roof installation', caption: 'Shingle installation \u00B7 Ridge detail' },
  { src: BASE + 'images/stock-gallery-inspection.jpg', alt: 'Drone roof inspection over a completed shingle roof', caption: 'Drone inspection \u00B7 Shingle roof' },
  { src: BASE + 'images/stock-gallery-luxury.jpg', alt: 'Completed luxury custom home and roof at dusk in Eden', caption: 'Eden \u00B7 Luxury custom home' },
];

export const towns: string[] = [
  'Lehi', 'Park City', 'Heber City', 'Midway', 'Salt Lake City', 'Draper', 'Sandy', 'Alpine',
  'Highland', 'American Fork', 'Pleasant Grove', 'Orem', 'Provo', 'Bountiful', 'Layton', 'Ogden',
  'Saratoga Springs', 'Eagle Mountain', 'Lindon', 'Vineyard', 'Spanish Fork', 'Springville',
  'Riverton', 'Herriman', 'South Jordan', 'West Jordan', 'Murray', 'Holladay',
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  { question: 'How much does a new roof cost?', answer: 'It depends on the size and pitch of your roof, the materials you choose, and how many layers need to come off. We measure everything at the inspection and give you one written price before any work starts.' },
  { question: 'How long does a roof replacement take?', answer: 'Most homes take a few days from tear-off to final cleanup. Large custom homes and commercial buildings take longer, and you get the schedule in writing before we start.' },
  { question: 'Do you handle permits and HOA requirements?', answer: 'Yes. We check what your city and your HOA require before installation, so approvals are handled before the crew shows up.' },
  { question: 'What warranty do I get?', answer: 'Your roof is covered by the manufacturer\u2019s material warranty and our workmanship warranty. The exact terms for the system you choose are written into your estimate, so you know them before you sign.' },
  { question: 'My roof is leaking. Do I need a whole new roof?', answer: 'Not always. We inspect the leak first and show you what we find. If a repair will fix it, we will quote the repair.' },
];

export const serviceOptions: string[] = [
  'Roof replacement',
  'New construction',
  'Commercial roofing',
  'Inspection or maintenance',
  'Repair',
  'Solar roofing',
  'Not sure yet',
];

export const nextSteps: { lead: string; rest: string }[] = [
  { lead: 'We schedule your inspection.', rest: 'A real look at the roof, not a satellite guess.' },
  { lead: 'You get a written estimate.', rest: 'Materials, scope, and pricing, itemized and honest.' },
  { lead: 'You decide on your timeline.', rest: 'No pressure and no expiring discounts. The estimate stands.' },
];

export interface FooterLink {
  label: string;
  href: string;
}

export const footerCompany: FooterLink[] = [
  { label: 'Our Team', href: BASE + '#about' },
  { label: 'Our Manufacturers', href: BASE + '#manufacturers' },
  { label: 'Gallery', href: BASE + '#gallery' },
  { label: 'Service Area', href: BASE + '#area' },
];

export const footerResources: FooterLink[] = [
  { label: 'Our Process', href: BASE + '#process' },
  { label: 'Free Estimate', href: BASE + '#estimate' },
  { label: 'Reviews', href: BASE + '#reviews' },
  { label: 'FAQ', href: BASE + '#faq' },
];
