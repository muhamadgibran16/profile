import type { Dictionary } from "./id";

export const en: Dictionary = {
  meta: {
    title: "Websites, ERP, POS & Custom Software Development",
    description:
      "Website, landing page, ERP, POS, and custom software development for your business — built directly by a developer.",
    ogLocale: "en_US",
  },
  role: "Software Developer",
  whatsappMessage: "Hi, I'd like to discuss building an app/website.",
  header: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      process: "Process",
      advantages: "Why Me",
      faq: "FAQ",
    },
    contact: "Contact Me",
    themeToggle: "Toggle light/dark theme",
    languageSwitcher: "Choose language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    badge: "Available for new projects",
    title: "Turn your digital ideas into",
    highlight: "software that works.",
    intro: (owner: string) =>
      `Hi, I'm ${owner} — a software developer helping businesses build websites, landing pages, ERP systems, POS apps, and custom software. Built hands-on, clean, and ready to grow.`,
    primaryCta: "Discuss Your Project",
    secondaryCta: "View Services",
    tags: ["Website", "Landing Page", "ERP", "POS", "Custom Software"],
  },
  services: {
    eyebrow: "Services",
    title: "End-to-end",
    highlight: "digital solutions",
    description:
      "From a simple promo page to complex operational systems — everything is built around your business needs.",
    items: {
      website: {
        title: "Website & Company Profile",
        description: "Professional websites that are fast, SEO-friendly, and easy to manage.",
        points: ["Responsive", "Basic SEO", "Optional CMS"],
      },
      landing: {
        title: "Landing Page",
        description: "Conversion-focused pages for products, events, or ad campaigns.",
        points: ["Conversion copy & layout", "WhatsApp integration", "Pixel & analytics"],
      },
      erp: {
        title: "ERP System",
        description: "Bring inventory, purchasing, sales, finance, and HR into one system.",
        points: ["Multi-branch & roles", "Real-time reports", "Modules fit your workflow"],
      },
      pos: {
        title: "POS / Cashier App",
        description: "Modern point of sale for retail, F&B, and services — online or offline.",
        points: ["Inventory management", "Receipt printing", "Shift & revenue reports"],
      },
      custom: {
        title: "Custom Software",
        description: "Web or mobile apps built specifically for your business's unique problems.",
        points: ["Dashboards & admin panels", "API integrations", "Process automation"],
      },
      digital: {
        title: "Other Digital Products",
        description: "Templates, plugins, membership and booking systems, or MVPs for startups.",
        points: ["Fast MVP", "Payment gateway", "Ready to scale"],
      },
    },
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Projects",
    highlight: "already running",
    description: "Short case studies: what the problem was, how it was solved, and what changed.",
    legendTitle: "Project labels:",
    filters: {
      all: "All",
      website: "Website",
      erp: "ERP",
      pos: "POS",
      custom: "Custom",
    },
    kinds: {
      employment: "Employer Project",
      freelance: "Client Project",
      personal: "Personal Project",
    },
    labels: {
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      demo: "View demo",
      filter: "Filter project category",
    },
    // SAMPLE DATA — replace with your own projects before publishing.
    items: {
      erpDistribution: {
        title: "Multi-Warehouse Distribution ERP",
        client: "FMCG distribution company",
        context: "While employed at PT Contoh Teknologi · Backend Developer (team of 5)",
        problem:
          "Stock for 4 warehouses lived in separate spreadsheets, causing frequent mismatches.",
        solution:
          "Inventory & inter-warehouse transfer modules with real-time stock and tiered approvals.",
        result: "Stock discrepancies down ~80% and stock-taking finished 2× faster.",
      },
      posCoffee: {
        title: "Multi-Branch Coffee Shop POS",
        client: "Coffee shop, 3 branches",
        context: "End to end: analysis, design, development, and deployment",
        problem: "Manual cashiering; branch reports were only compiled at month end.",
        solution: "Offline-first POS app with automatic sync and an owner dashboard.",
        result:
          "Closing the register went from ~1 hour to 10 minutes; daily revenue visible for all branches.",
      },
      contractorProfile: {
        title: "Contractor Company Profile",
        client: "Civil & interior contractor",
        context: "UI design, development, and basic SEO",
        problem: "No website; prospects couldn't easily judge the company's track record.",
        solution: "Company profile site with a project gallery, CMS, and WhatsApp button.",
        result: "WhatsApp inquiries doubled within 3 months.",
      },
      skincareLanding: {
        title: "Product Launch Landing Page",
        client: "Local skincare brand",
        context: "Copy co-written with the client, design, and ad pixel integration",
        problem: "Ads were running, but traffic went to marketplaces and was hard to measure.",
        solution:
          "Fast landing page with pixel tracking, headline A/B tests, and WhatsApp checkout.",
        result: "4.8% conversion rate in the first week of the campaign.",
      },
      fleetDashboard: {
        title: "Fleet Monitoring Dashboard",
        client: "Logistics company",
        context: "While employed at PT Contoh Logistik · Fullstack Developer",
        problem: "Delivery location and status could only be checked by calling drivers.",
        solution: "Real-time map dashboard, delivery status, and late-delivery alerts.",
        result: "Far fewer status calls to drivers; delays are spotted earlier.",
      },
      clinicBooking: {
        title: "Clinic Booking System",
        client: "Demo product",
        context: "Built in-house as a ready-to-use product for clinics & practices",
        problem: "Patient queues pile up and doctor schedules often clash.",
        solution: "Online booking, doctor schedules, WhatsApp reminders, and simple visit records.",
        result: "Try it right away via the live demo; customizable per clinic.",
      },
    },
  },
  process: {
    eyebrow: "Workflow",
    title: "A clear process,",
    highlight: "no surprises",
    description: "You always know which stage your project is in and what comes next.",
    steps: [
      {
        title: "Consultation",
        description: "We discuss your needs, goals, and budget. Free, no commitment.",
      },
      {
        title: "Planning & Design",
        description:
          "I define the scope, timeline, and UI design so the outcome is clear from day one.",
      },
      {
        title: "Development",
        description: "Built in stages with regular progress updates and demos you can try.",
      },
      {
        title: "Launch & Support",
        description: "Server deployment, handover, and bug-fix support after going live.",
      },
    ],
  },
  advantages: {
    eyebrow: "Why Me",
    title: "Agency quality,",
    highlight: "freelancer closeness",
    description: "You get professional results with personal, responsive communication.",
    items: {
      direct: {
        title: "Work directly with the developer",
        description: "No middlemen. Faster discussions, better technical decisions.",
      },
      pricing: {
        title: "Transparent pricing",
        description: "Detailed per-feature quotes with no hidden costs.",
      },
      quality: {
        title: "Clean & secure code",
        description: "Built to modern standards so it's easy to extend later.",
      },
      support: {
        title: "Post-launch support",
        description: "Bug-fix warranty and optional monthly maintenance.",
      },
    },
    techTitle: "Technologies I use",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked",
    highlight: "questions",
    items: [
      {
        question: "How long does it take?",
        answer:
          "A landing page usually takes 3–7 business days and a company profile website 1–3 weeks. ERP, POS, or custom software depends on the number of modules — I'll give you an estimate after the consultation.",
      },
      {
        question: "How much does it cost?",
        answer:
          "Pricing depends on your needs. After the consultation, you'll receive a written quote detailing features, timeline, and cost.",
      },
      {
        question: "Will I own the source code?",
        answer:
          "Yes. Once fully paid, the source code and server/domain access are handed over to you entirely.",
      },
      {
        question: "What if there are changes or bugs after launch?",
        answer:
          "Every project comes with a bug-fix warranty period. New features or ongoing maintenance are available as separate packages.",
      },
    ],
  },
  footer: {
    tagline:
      "Building websites, ERP systems, POS apps, and custom software that are clean, secure, and ready to grow with your business.",
    services: "Services",
    contact: "Contact",
    responseTime: "Reply within 1 business day",
    cta: "Discuss your project",
    rights: "All rights reserved.",
  },
  legal: {
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    eyebrow: "Legal",
    updated: "Last updated",
    toc: "Contents",
    related: "See also",
    backHome: "Back to home",
  },
  contact: {
    title: "Have an idea or",
    highlight: "a system in mind?",
    description:
      "Tell me what you need through the form or a direct chat. The consultation is free, and you'll get a clear estimate of time and cost.",
    whatsapp: "Chat on WhatsApp",
    perks: [
      "Free consultation, no commitment",
      "Reply within 1 business day",
      "Your data is handled per the Privacy Policy",
    ],
    direct: "Or reach out directly",
    form: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "name@company.com",
      whatsapp: "WhatsApp number",
      whatsappPlaceholder: "+62 8xx-xxxx-xxxx",
      optional: "optional",
      service: "Service needed",
      servicePlaceholder: "Choose a service",
      other: "Other",
      budget: "Estimated budget",
      budgetPlaceholder: "Choose a budget range",
      budgets: {
        lt5: "< IDR 5M",
        "5to15": "IDR 5–15M",
        "15to50": "IDR 15–50M",
        gt50: "> IDR 50M",
        unsure: "Not sure yet / need advice",
      },
      message: "Tell me about your needs",
      messagePlaceholder:
        "Example: I need a POS app for 2 coffee shop branches that can print receipts and show daily reports.",
      consentPrefix: "I agree to my data being processed per the",
      consentLink: "Privacy Policy",
      submit: "Send Message",
      sending: "Sending…",
      successTitle: "Message sent!",
      successMessage: "Thanks for reaching out. I'll reply to your email within 1 business day.",
      sendAnother: "Send another message",
      errors: {
        required: "This field is required.",
        too_short: "Too short, at least {min} characters.",
        too_long: "Too long, at most {max} characters.",
        invalid_email: "Please enter a valid email.",
        invalid_phone: "Please enter a valid WhatsApp number.",
        consent_required: "Please tick the consent box to continue.",
      },
      status: {
        invalid: "Please check the highlighted fields.",
        not_configured: "The form isn't active yet. Please reach out via WhatsApp or email.",
        rate_limited: "Too many submissions. Please try again in a few minutes.",
        send_failed: "Your message couldn't be sent. Try again, or reach out via WhatsApp.",
      },
    },
  },
};
