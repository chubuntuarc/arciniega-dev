export const site = {
  name: "Jesus Arciniega",
  title: "Senior Frontend / Full-stack Software Engineer",
  location: "Chihuahua, Mexico",
  url: "https://arciniega.dev",
  github: "https://github.com/chubuntuarc",
  linkedin: "https://linkedin.com/in/jesusarciniega",
  description:
    "Senior Frontend and Full-stack Software Engineer in Chihuahua, Mexico. 10+ years building Shopify, React, Next.js, and TypeScript products for US and remote teams.",
};

export const stats = [
  { value: "10+ years", label: "Production software" },
  {
    value: "45% faster page loads",
    label: "(headless Shopify Plus)",
  },
  { value: "PageSpeed 86 to 96", label: "btp.mx mobile" },
  { value: "10+ client projects", label: "Engineering lead" },
];

export const brands = [
  "New Era",
  "Gladiator by Whirlpool",
  "Sola Wood Flowers",
  "We Feed Raw",
  "Food In The Box",
  "Ensō",
  "WeMake",
];

export const btpSites = [
  {
    name: "Ensō Tower Baja",
    description:
      "Oceanfront residential development in Rosarito. Bilingual site with a booking button and call and WhatsApp access.",
    facts: ["7 pages", "ES / EN", "11 days"],
    role: "Design and development",
    year: "2026",
    image: "/work/enso-tower.webp",
    imageAlt: "Ensō Tower Baja homepage with an oceanfront terrace",
    href: "https://ensotowerbaja.com",
  },
  {
    name: "WeMake",
    description:
      "Uniforms, promotional products, and advertising in Tijuana. Menu by product line, quote form, and WhatsApp button.",
    facts: ["58 pages", "ES / EN"],
    role: "Design and development",
    year: "2026",
    image: "/work/wemake.webp",
    imageAlt: "WeMake homepage showing branded merchandise",
    href: "https://wmideas.com",
  },
  {
    name: "Freddy Express",
    description:
      "Door-to-door parcel shipping from the United States to Mexico. WhatsApp quoting and tracking from the home page.",
    facts: ["8 pages", "ES / EN"],
    role: "Design and development",
    image: "/work/freddy-express.webp",
    imageAlt: "Freddy Express homepage for parcel shipping from the US to Mexico",
    href: "https://paqueteriafreddyexpress.com",
  },
  {
    name: "IFB",
    description:
      "Binational logistics and freight consolidation between Mexico and the United States, with services, about, and contact.",
    facts: ["11 pages", "ES / EN"],
    role: "Design and development",
    image: "/work/ifb.webp",
    imageAlt: "IFB homepage for binational freight consolidation",
    href: "https://www.ifbrokers.us",
  },
];

export const experience = [
  {
    company: "Sola Wood Flowers",
    role: "Sr Frontend Developer (Contractor)",
    dates: "Aug 2023 – Present",
    summary:
      "Owns the Shopify theme and ships React cart work through Vite, with preview QA and rollback.",
  },
  {
    company: "Black Tiger Partners",
    role: "Co-founder & Head of Technology",
    dates: "2025 – Present",
    note: "Side venture, part-time",
    summary:
      "Built the agency CRM and raised btp.mx mobile PageSpeed from 86 to 96.",
  },
  {
    company: "Opus Logica",
    role: "Software Engineer (Contractor)",
    dates: "Feb 2022 – Jul 2023",
    summary: "Built a Next.js MVP and investor platform features.",
  },
  {
    company: "MagmaLabs",
    role: "Sr Software Engineer (Contractor)",
    dates: "Nov 2020 – Feb 2022",
    summary:
      "Led a headless Shopify Plus migration with Next.js and Contentful.",
  },
  {
    company: "Westmount Solutions",
    role: "Lead Software Engineer",
    dates: "Apr 2019 – Nov 2020",
    summary: "Led 4 developers across Shopify apps and stores.",
  },
  {
    company: "Earlier",
    role: "Grupo Tomza · Food In The Box",
    dates: "Earlier roles",
    summary:
      "ERP work with SQL Server, then freelance Shopify and Next.js leadership.",
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  context: string;
  metric?: string;
  summary: string;
  image: string;
  imageAlt: string;
  problem: string;
  work: string;
  outcome: string;
  stack: string[];
  href: string;
  hrefLabel: string;
  external: boolean;
  notesHref?: string;
  notesLabel?: string;
};

export const featuredWork: CaseStudy[] = [
  {
    slug: "sola-wood-flowers",
    name: "Sola Wood Flowers theme",
    context: "Sola Wood Flowers · 2023 – Present",
    summary:
      "Ongoing ownership of the live Shopify theme, including a Vite and React mini cart that ships inside Liquid.",
    image: "/work/sola-wood-flowers.webp",
    imageAlt: "Sola Wood Flowers storefront homepage",
    problem:
      "The storefront needed ongoing theme ownership, safer releases, and cart work that could ship without moving the store to a headless stack.",
    work: "I own the Shopify theme in Liquid, with React and TypeScript delivered through Vite and Bun. The workflow includes Vitest, GitHub Actions, and Sentry. Releases are versioned, checked on a preview theme, and can be rolled back. Shipped work includes Edit in Cart, a compact mini cart rebuilt in React, tracked upsells, and A/B tests.",
    outcome:
      "The live theme is maintained with preview QA and rollback, and the React mini cart runs on the production storefront.",
    stack: [
      "Liquid",
      "React",
      "TypeScript",
      "Vite",
      "Bun",
      "Vitest",
      "GitHub Actions",
      "Sentry",
    ],
    href: "https://solawoodflowers.com/",
    hrefLabel: "Visit store",
    external: true,
    notesHref: "/portfolio/shopify-vite",
    notesLabel: "Read mini cart notes",
  },
  {
    slug: "headless-shopify-plus",
    name: "Headless Shopify Plus migration",
    context: "Flex · MagmaLabs",
    metric: "−45% load time",
    summary:
      "Moved the Flex storefront onto a headless Shopify Plus architecture with Next.js and Contentful.",
    image: "/work/headless-shopify-plus.webp",
    imageAlt: "Flex storefront homepage",
    problem:
      "The Flex store needed to move off a standard Shopify storefront onto a headless Shopify Plus architecture.",
    work: "At MagmaLabs I worked on the headless migration with Next.js and Contentful, connecting Shopify Plus catalog and checkout to a custom frontend.",
    outcome: "Page loads were 45% faster after the migration.",
    stack: ["Next.js", "Shopify Plus", "Contentful"],
    href: "https://www.flexfits.com/",
    hrefLabel: "Visit store",
    external: true,
  },
  {
    slug: "btp-crm",
    name: "BTP CRM and AI agents",
    context: "Black Tiger Partners · 2025 – Present",
    summary:
      "Built the agency CRM so operators and AI agents can work from the same pipeline.",
    image: "/work/btp-crm.webp",
    imageAlt: "Black Tiger Partners CRM sign-in screen",
    problem:
      "The agency needed an internal CRM and a way for operators and AI agents to work with the same pipeline.",
    work: "I built the agency CRM with React, Supabase, and Vercel. The system includes WhatsApp bots and an MCP server so AI agents can work with CRM data.",
    outcome:
      "The CRM is in use for agency operations, with WhatsApp bots and MCP access for AI agents.",
    stack: ["React", "Supabase", "Vercel", "WhatsApp", "MCP"],
    href: "https://crm.blacktiger.partners/",
    hrefLabel: "Open CRM",
    external: true,
  },
  {
    slug: "btp-performance",
    name: "btp.mx performance",
    context: "Black Tiger Partners",
    metric: "PageSpeed 86 → 96",
    summary:
      "Improved the agency site on mobile, including Largest Contentful Paint from 4.1s to 1.0s.",
    image: "/work/btp-performance.webp",
    imageAlt: "btp.mx homepage",
    problem:
      "The agency site was slower than it needed to be on mobile, which showed up in PageSpeed and Largest Contentful Paint.",
    work: "I worked on the btp.mx frontend performance, focusing on mobile load behavior.",
    outcome: "Mobile PageSpeed moved from 86 to 96. LCP moved from 4.1s to 1.0s.",
    stack: ["Web performance", "Mobile PageSpeed"],
    href: "https://btp.mx",
    hrefLabel: "Visit btp.mx",
    external: true,
  },
];

export const moreProjects = [
  {
    name: "Arco Cart Sync",
    type: "Shopify app",
    href: "/portfolio/arco",
    external: false,
  },
  {
    name: "New Era Caps",
    type: "Shopify storefront",
    href: "https://www.neweracap.com/",
    external: true,
  },
  {
    name: "Gladiator by Whirlpool",
    type: "Shopify storefront",
    href: "https://www.gladiatorgarageworks.com/",
    external: true,
  },
  {
    name: "We Feed Raw",
    type: "Shopify storefront",
    href: "https://www.wefeedraw.com/",
    external: true,
  },
  {
    name: "Food In The Box",
    type: "Shopify and Next.js",
    href: null,
    external: false,
  },
  {
    name: "Trends",
    type: "Next.js interface",
    href: "/portfolio/trends",
    external: false,
  },
];

export const skills = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    group: "Shopify",
    items: [
      "Liquid",
      "Shopify Plus",
      "Headless storefronts",
      "Shopify apps",
      "Theme development",
    ],
  },
  {
    group: "Backend / Data",
    items: ["Supabase", "SQL Server", "Vercel"],
  },
  {
    group: "Tooling / AI",
    items: [
      "Vite",
      "Bun",
      "Vitest",
      "GitHub Actions",
      "Sentry",
      "AI coding agents with QA gates",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return featuredWork.find((item) => item.slug === slug);
}
