export const site = {
  name: "Jesus Arciniega",
  title: "Senior Frontend / Full-stack Software Engineer",
  location: "Chihuahua, Mexico",
  email: "jesus@arciniega.dev",
  url: "https://arciniega.dev",
  github: "https://github.com/chubuntuarc",
  linkedin: "https://www.linkedin.com/in/jesusarciniega/",
  description:
    "Senior Frontend and Full-stack Software Engineer in Chihuahua, Mexico. 10+ years building Shopify, React, Next.js, and TypeScript products for US and remote teams.",
};

export const experience = [
  {
    company: "Sola Wood Flowers",
    role: "Sr Frontend Developer (Contractor)",
    dates: "Aug 2023 – Present",
    summary:
      "Owns the Shopify theme: Liquid plus React and TypeScript via Vite and Bun, with Vitest, GitHub Actions, and Sentry. Ships versioned releases with preview-theme QA and rollback. Recent work includes Edit in Cart, a compact mini cart, tracked upsells, and A/B tests.",
  },
  {
    company: "Black Tiger Partners",
    role: "Co-founder & Head of Technology",
    dates: "2025 – Present",
    note: "Side venture, part-time",
    summary:
      "Built the agency CRM with React, Supabase, and Vercel, including WhatsApp bots and an MCP server for AI agents. Improved btp.mx mobile PageSpeed from 86 to 96 and LCP from 4.1s to 1.0s.",
  },
  {
    company: "Opus Logica",
    role: "Software Engineer (Contractor)",
    dates: "Feb 2022 – Jul 2023",
    summary:
      "Built a Next.js MVP and investor platform features.",
  },
  {
    company: "MagmaLabs",
    role: "Sr Software Engineer (Contractor)",
    dates: "Nov 2020 – Feb 2022",
    summary:
      "Led a headless Shopify Plus migration with Next.js and Contentful. Page loads were 45% faster after the migration.",
  },
  {
    company: "Westmount Solutions",
    role: "Lead Software Engineer",
    dates: "Apr 2019 – Nov 2020",
    summary:
      "Led a team of 4 developers on Shopify apps and stores across 10+ client projects.",
  },
  {
    company: "Earlier",
    role: "Grupo Tomza · Food In The Box",
    dates: "Earlier roles",
    summary:
      "Grupo Tomza: ERP work with SQL Server. Food In The Box: freelance lead on Shopify and Next.js.",
  },
];

export const featuredWork = [
  {
    id: "swf-theme",
    name: "Sola Wood Flowers theme",
    context: "Sola Wood Flowers · 2023 – Present",
    image: "/swf.png",
    imageAlt: "Sola wood flowers arranged on a light surface",
    problem:
      "The storefront needed ongoing theme ownership, safer releases, and cart and merchandising work that could ship without disrupting checkout.",
    work: "I own the Shopify theme in Liquid, with React and TypeScript delivered through Vite and Bun. The workflow includes Vitest, GitHub Actions, and Sentry. Releases are versioned, checked on a preview theme, and can be rolled back. Shipped work includes Edit in Cart, a compact mini cart, tracked upsells, and A/B tests.",
    stack: ["Liquid", "React", "TypeScript", "Vite", "Bun", "Vitest", "GitHub Actions", "Sentry"],
    outcome:
      "The live theme is maintained with preview QA and rollback, and the cart and merchandising features above are in production.",
    href: "https://solawoodflowers.com/",
    hrefLabel: "Visit store",
    external: true,
  },
  {
    id: "shopify-vite",
    name: "Shopify + Vite + React",
    context: "Sola Wood Flowers · Theme tooling",
    image: "/minicart.png",
    imageAlt: "Sola Wood Flowers mini cart with line items and checkout",
    problem:
      "The mini cart needed a modern interactive rebuild inside the existing Shopify theme, without moving the storefront to a headless stack.",
    work: "I integrated Vite into the Shopify theme and rebuilt the mini cart in React. Cart state is fetched from Shopify’s AJAX API, and the compiled app mounts through theme snippets and section schema.",
    stack: ["Shopify Liquid", "Vite", "React"],
    outcome:
      "The React mini cart runs on the live Sola Wood Flowers storefront as part of the existing theme.",
    href: "/portfolio/shopify-vite",
    hrefLabel: "Read case notes",
    external: false,
  },
  {
    id: "flex-headless",
    name: "Headless Shopify Plus migration",
    context: "Flex · MagmaLabs",
    image: "/flex.png",
    imageAlt: "Hands holding menstrual cup products against a blue sky",
    problem:
      "The Flex store needed to move off a standard Shopify storefront onto a headless Shopify Plus architecture.",
    work: "At MagmaLabs I worked on the headless migration with Next.js and Contentful, connecting Shopify Plus catalog and checkout to a custom frontend.",
    stack: ["Next.js", "Shopify Plus", "Contentful"],
    outcome: "Page loads were 45% faster after the migration.",
    href: "https://www.flexfits.com/",
    hrefLabel: "Visit store",
    external: true,
  },
  {
    id: "btp-crm",
    name: "Black Tiger Partners CRM",
    context: "Black Tiger Partners · 2025 – Present",
    image: null,
    imageAlt: "",
    problem:
      "The agency needed an internal CRM and a way for operators and AI agents to work with the same pipeline.",
    work: "I built the agency CRM with React, Supabase, and Vercel. The system includes WhatsApp bots and an MCP server so AI agents can work with CRM data.",
    stack: ["React", "Supabase", "Vercel", "WhatsApp", "MCP"],
    outcome:
      "The CRM is in use for agency operations, with WhatsApp bots and MCP access for AI agents.",
    href: "https://btp.mx",
    hrefLabel: "Visit btp.mx",
    external: true,
  },
  {
    id: "arco",
    name: "Arco Cart Sync",
    context: "Shopify app",
    image: "/arco.png",
    imageAlt: "Arco Cart Sync logo",
    problem:
      "Logged-in shoppers can lose cart contents when they switch devices, which interrupts checkout.",
    work: "I built a Shopify app that syncs a customer’s cart across devices and sessions after they log in.",
    stack: ["Shopify apps", "Shopify theme embed"],
    outcome: "Arco Cart Sync is published on the Shopify App Store.",
    href: "/portfolio/arco",
    hrefLabel: "View project",
    external: false,
  },
  {
    id: "btp-performance",
    name: "btp.mx performance",
    context: "Black Tiger Partners",
    image: null,
    imageAlt: "",
    problem:
      "The agency site was slower than it needed to be on mobile, which showed up in PageSpeed and Largest Contentful Paint.",
    work: "I worked on the btp.mx frontend performance, focusing on mobile load behavior.",
    stack: ["Web performance", "Mobile PageSpeed"],
    outcome: "Mobile PageSpeed moved from 86 to 96. LCP moved from 4.1s to 1.0s.",
    href: "https://btp.mx",
    hrefLabel: "Visit btp.mx",
    external: true,
  },
];

export const moreProjects = [
  {
    name: "New Era Caps",
    description: "Shopify store frontend development.",
    href: "https://www.neweracap.com/",
    external: true,
  },
  {
    name: "Gladiator by Whirlpool",
    description: "Shopify store frontend development.",
    href: "https://www.gladiatorgarageworks.com/",
    external: true,
  },
  {
    name: "We Feed Raw",
    description: "Shopify store frontend development.",
    href: "https://www.wefeedraw.com/",
    external: true,
  },
  {
    name: "Food In The Box",
    description: "Shopify store management and custom app development.",
    href: "https://www.foodinthebox.com/",
    external: true,
  },
  {
    name: "Eddi",
    description: "Frontend development with Next.js.",
    href: "https://www.edditheapp.com/",
    external: true,
  },
  {
    name: "Rules",
    description: "Shopify app for discount management.",
    href: "https://westmount.solutions/our-apps/",
    external: true,
  },
  {
    name: "Trends",
    description: "Next.js interface for currency prices, exchange rates, and pair trends.",
    href: "/portfolio/trends",
    external: false,
  },
  {
    name: "Dramileidy",
    description: "Redesign of an aesthetic clinic website.",
    href: "/portfolio/dramileidy",
    external: false,
  },
  {
    name: "Valkiria Tech",
    description: "Landing page for a web development company.",
    href: "/portfolio/valkiria",
    external: false,
  },
  {
    name: "Marco",
    description: "Poster generator.",
    href: "/poster",
    external: false,
  },
  {
    name: "MM",
    description: "JavaScript products catalog.",
    href: "/portfolio/mm",
    external: false,
  },
  {
    name: "Arco Play",
    description: "Soccer predictions app.",
    href: "http://arcoplay.net/landing",
    external: true,
    status: "Beta",
  },
  {
    name: "Monarca",
    description: "Personal finance tracker.",
    href: "https://monarca-three.vercel.app/",
    external: true,
    status: "WIP",
  },
  {
    name: "Comarca",
    description: "Property management system.",
    href: "https://comarca-phi.vercel.app/",
    external: true,
    status: "WIP",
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
      "AI coding agents with draft PRs, tsc, lint, Vitest, CI, and automated QA",
    ],
  },
];
