/*
 * Alliances & enterprise models in UK infrastructure — OUTLINE / SKETCH.
 *
 * Primary source: Project 13 (ICE-backed industry initiative) — https://www.project13.info/
 * Status: first-pass outline written from general knowledge of Project 13.
 * Anything with `verify: true` or "TO RESEARCH" still needs checking against
 * the Project 13 publications before relying on it.
 */

window.ALLIANCES = {
  intro: {
    title: "Alliances & enterprises in UK infrastructure",
    lede: "How infrastructure owners and their supply chains are moving from one-off, transactional contracts towards long-term collaborative alliances and 'enterprises' — the model championed by Project 13.",
    sources: [
      { title: "Project 13 — official site", url: "https://www.project13.info/", kind: "official" }
    ]
  },

  /* Section 1 — what Project 13 is */
  project13: {
    summary: "Project 13 is an industry-led initiative, supported by the Institution of Civil Engineers (ICE), that sets out a new business model for delivering and operating infrastructure. It argues that the traditional transactional model — owners buying from tiers of contractors through lowest-price competition — produces poor outcomes, low productivity and thin margins, and proposes instead an 'enterprise' built around long-term relationships, shared outcomes and a capable owner.",
    verify: true,
    keyIdeas: [
      "Shift from transactions to enterprises: an owner and its key suppliers act as a single, long-term organisation focused on outcomes for the asset and its users.",
      "Value over cost: incentives tied to whole-life performance, not just capex delivered at lowest bid price.",
      "Early supplier involvement and shared planning across a programme of work, not project-by-project procurement.",
      "Continuous improvement, innovation and digital transformation enabled by stable, multi-year workbanks."
    ],
    pillars: [
      { name: "Governance",            text: "Joint, outcome-focused governance between owner and partners; clear decision-making and shared objectives.", verify: true },
      { name: "Organisation",          text: "An integrated enterprise organisation rather than separate firms working at arm's length.", verify: true },
      { name: "Integration",           text: "Integration across the supply chain — design, construction, operations and maintenance — through an integrator role.", verify: true },
      { name: "Capable owner",         text: "The asset owner has the capability to define outcomes, lead the enterprise and manage long-term value.", verify: true },
      { name: "Digital transformation", text: "Use of data and digital tools (BIM, digital twins, shared data environments) to drive productivity and asset performance.", verify: true }
    ],
    roles: [
      { name: "Owner",      text: "The client / asset owner who sets outcomes and leads the enterprise." },
      { name: "Integrator", text: "Plans and integrates the work of all partners across the programme; may be in-house or a supply-chain partner." },
      { name: "Advisors",   text: "Design, engineering and specialist advisers." },
      { name: "Partners",   text: "Long-term delivery partners (typically main contractors) with a stake in enterprise outcomes." },
      { name: "Suppliers",  text: "Specialist and tier-2/3 suppliers brought in early under longer-term arrangements." }
    ],
    rolesVerify: true
  },

  /* Section 2 — model comparison table */
  models: {
    columns: ["Traditional (transactional)", "Alliance", "Enterprise (Project 13)"],
    rows: [
      { label: "Commercial basis",  cells: ["Competitive tender per project; fixed price or target cost", "Single multi-party contract (e.g. NEC4 Alliance) with pain/gain share", "Long-term relationship contracts across a programme; outcome-based incentives"] },
      { label: "Risk",              cells: ["Transferred down the supply chain", "Pooled and shared between parties", "Owned by the party best able to manage it; enterprise-level"] },
      { label: "Duration",          cells: ["Single project", "Programme / regulatory period (often 5 years)", "Long-term (multiple periods); persistent organisation"] },
      { label: "Incentives",        cells: ["Margin on cost / claims", "Collective performance vs. targets", "Whole-life value and asset/customer outcomes"] },
      { label: "Owner role",        cells: ["Buyer / contract administrator", "Alliance member / leader", "Capable owner leading an integrated enterprise"] },
      { label: "Typical examples",  cells: ["Many one-off civils contracts", "Rail upgrade alliances, water capital alliances", "Anglian Water @one, Sellafield, Scottish Water enterprise (TO VERIFY)"] }
    ],
    note: "Generalised comparison for orientation — TO RESEARCH: align terminology with Project 13 and NEC4 Alliance Contract guidance."
  },

  /* Section 3 — examples (link to dashboard projects where possible) */
  examples: [
    {
      name: "@one Alliance (Anglian Water)",
      sector: "water",
      owner: "Anglian Water",
      members: "TO RESEARCH (contractor & consultant partners)",
      summary: "Long-running capital delivery alliance for Anglian Water, widely cited as an early adopter and inspiration for Project 13.",
      p13: "Early adopter (TO VERIFY)",
      projects: [],
      refs: [{ title: "Anglian Water", url: "https://www.anglianwater.co.uk/", kind: "official" }]
    },
    {
      name: "Scottish Water enterprise (2027–2033)",
      sector: "water",
      owner: "Scottish Water",
      members: "Stantec (primary designer), M Group Water (asset delivery partner) — preferred bidders",
      summary: "Long-term enterprise model expected to deliver around a third of Scottish Water's 2027–33 investment.",
      p13: "Described as an enterprise model (alignment with P13 TO VERIFY)",
      projects: ["sw-investment-2027-33"],
      refs: [{ title: "Stantec — preferred bidder announcement", url: "https://www.stantec.com/en/news/2026/scottish-water-names-stantec-preferred-bidder-deliver-multibillion-pound-transformation-water-wastewater-infrastructure", kind: "other" }]
    },
    {
      name: "East West Rail Alliance",
      sector: "rail",
      owner: "Network Rail / East West Railway Company",
      members: "Network Rail, Atkins, Laing O'Rourke, VolkerRail",
      summary: "Alliance that delivered Connection Stage 1 (Bicester – Bletchley) of East West Rail.",
      p13: "TO RESEARCH",
      projects: ["east-west-rail"],
      refs: [{ title: "East West Rail", url: "https://eastwestrail.co.uk/", kind: "official" }]
    },
    {
      name: "Transpennine Route Upgrade alliances",
      sector: "rail",
      owner: "Network Rail",
      members: "TO RESEARCH (route-section alliances with industry partners)",
      summary: "TRU is delivered through route-section alliances between Network Rail and industry partners.",
      p13: "TO RESEARCH",
      projects: ["tru"],
      refs: [{ title: "Transpennine Route Upgrade — Wikipedia", url: "https://en.wikipedia.org/wiki/Transpennine_Route_Upgrade", kind: "wiki" }]
    },
    {
      name: "A14 Integrated Delivery Team",
      sector: "road",
      owner: "Highways England (now National Highways)",
      members: "Costain, Skanska, Balfour Beatty, with Atkins and Jacobs",
      summary: "Integrated client/contractor team that delivered the A14 Cambridge to Huntingdon scheme ahead of schedule.",
      p13: "TO RESEARCH",
      projects: ["a14-cambridge-huntingdon"],
      refs: [{ title: "A14 road (England) — Wikipedia", url: "https://en.wikipedia.org/wiki/A14_road_(England)", kind: "wiki" }]
    },
    {
      name: "Great Grid Partnership (National Grid)",
      sector: "energy",
      owner: "National Grid Electricity Transmission",
      members: "TO RESEARCH (partners for the Great Grid Upgrade programme)",
      summary: "Partnership model for delivering the Great Grid Upgrade's portfolio of transmission projects.",
      p13: "TO RESEARCH",
      projects: ["norwich-tilbury", "sea-link", "bramford-twinstead", "yorkshire-green", "north-humber-high-marnham", "grimsby-walpole"],
      refs: [{ title: "National Grid — The Great Grid Upgrade", url: "https://www.nationalgrid.com/the-great-grid-upgrade", kind: "official" }]
    },
    {
      name: "Sellafield programme partnerships",
      sector: "energy",
      owner: "Sellafield Ltd (NDA)",
      members: "TO RESEARCH",
      summary: "Long-term programme and project partnerships for decommissioning work at Sellafield, often cited as a Project 13 adopter.",
      p13: "Adopter (TO VERIFY)",
      projects: [],
      refs: []
    }
  ],

  /* Section 4 — benefits & challenges */
  benefits: [
    "Stable, long-term workbanks let suppliers invest in people, innovation and offsite/modern methods.",
    "Earlier supplier involvement improves designs, buildability and cost certainty.",
    "Shared incentives reduce adversarial behaviour and claims.",
    "Better whole-life outcomes for asset owners and customers."
  ],
  challenges: [
    "Demands a genuinely capable owner organisation — skills and governance capacity.",
    "Procurement rules and regulatory cycles (e.g. 5-year price controls) can cut across long-term relationships.",
    "Measuring value and demonstrating efficiency to regulators/funders.",
    "Risk of complacency without competitive tension; needs strong performance management."
  ],

  /* Section 5 — research backlog for this tab */
  todo: [
    "Pull definitions, pillars and roles directly from Project 13 publications and cite page-level sources.",
    "Build a list of confirmed Project 13 adopters / Early Adopters network members.",
    "Capture each alliance's members, value, duration, contract form (NEC4 ALC, etc.) and performance claims.",
    "Add case studies with outcomes (cost, schedule, carbon) and links to independent evaluations."
  ]
};
