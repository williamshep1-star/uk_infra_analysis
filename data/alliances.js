/*
 * Enterprise models (and alliances) in UK infrastructure — OUTLINE / SKETCH.
 * Shown on the "Enterprise" tab. Scottish Water and National Grid examples are researched
 * (see data/clients.js); the rest is still outline.
 *
 * Primary source: Project 13 (ICE-backed industry initiative) — https://www.project13.info/
 * Status (Dec 2026): pillar names, roles, adopters and example members are checked
 * against published sources. project13.info and ice.org.uk block automated access,
 * so the one-line pillar descriptions remain paraphrases (`verify: true`).
 */

window.ALLIANCES = {
  intro: {
    title: "Enterprise models in UK infrastructure",
    lede: "How infrastructure owners and their supply chains are moving from one-off, transactional contracts towards long-term collaborative alliances and 'enterprises' — the model championed by Project 13.",
    sources: [
      { title: "Project 13 — official site", url: "https://www.project13.info/", kind: "official" },
      { title: "ICE — exploring Project 13 principles", url: "https://ice.org.uk/news-views-insights/inside-infrastructure/exploring-project-13-principles", kind: "other" },
      { title: "Project 13 — adopters double in number in 2020", url: "https://www.project13.info/news/project-13-adopters-double-in-number-in-2020-r12/", kind: "official" }
    ]
  },

  /* Section 1 — what Project 13 is */
  project13: {
    summary: "Project 13 is an industry-led initiative, supported by the Institution of Civil Engineers (ICE), that sets out a new business model for delivering and operating infrastructure. It argues that the traditional transactional model — owners buying from tiers of contractors through lowest-price competition — produces poor outcomes, low productivity and thin margins, and proposes instead an 'enterprise' built around long-term relationships, shared outcomes and a capable owner. It is organised around five pillars and 16 principles, and by 2020 had 13 adopter programmes including Anglian Water, National Grid's London Power Tunnels, Sellafield, the Environment Agency, Network Rail's Transpennine Route Upgrade and Sydney Water.",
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
      { name: "Advisers",   text: "Design, engineering and specialist advisers." },
      { name: "Suppliers",  text: "Contractors and specialist suppliers with a long-term stake in enterprise outcomes; they can also act as advisers when engaged early." }
    ],
    rolesVerify: false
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
      { label: "Typical examples",  cells: ["Many one-off civils contracts", "Rail upgrade alliances, water capital alliances", "Scottish Water Enterprise, National Grid Great Grid Partnership, Anglian Water @one, Sellafield Programme and Project Partners"] }
    ],
    note: "Generalised comparison for orientation; the wording is not taken from Project 13 or NEC4 Alliance Contract guidance."
  },

  /* Section 3 — examples (link to dashboard projects where possible) */
  examples: [
    {
      name: "@one Alliance (Anglian Water)",
      sector: "water",
      owner: "Anglian Water",
      members: "Anglian Water, Balfour Beatty, Barhale, Binnies, Mott MacDonald Bentley, MWH Treatment, Skanska, Sweco",
      summary: "Capital delivery alliance running for more than 20 years. All partners recommitted for AMP8 (2025–30), with Binnies rejoining from April 2024, to deliver a record £2.6bn package of investment.",
      p13: "Early Adopter — Anglian Water's capital delivery alliances were one of the first four",
      projects: [],
      refs: [
        { title: "Anglian Water — @one Alliance to deliver £2.6bn package", url: "https://www.anglianwater.co.uk/news/anglian-waters-one-alliance-to-deliver-2.6-billion-package-of-investment", kind: "official" },
        { title: "Project 13 — adopters", url: "https://www.project13.info/news/project-13-adopters-double-in-number-in-2020-r12/", kind: "official" }
      ]
    },
    {
      name: "Scottish Water enterprise (2027–2033)",
      sector: "water",
      owner: "Scottish Water",
      members: "Primary designers: Stantec, AECOM. Asset delivery partners: M Group Water, Mott MacDonald Bentley, Farrans, WGM Engineering, Ross-Shire Engineering",
      summary: "'The Enterprise' (Delivery Vehicle 4): integrated teams of designers, delivery partners and embedded Scottish Water staff delivering about a third of SR27 investment (est. £2.5bn), to 2033 with a six-year extension option (£5–9bn potential). Outcome-based incentives at programme and Enterprise level. Piloted on the £500m Improving Urban Waters programme.",
      p13: "Called an enterprise model by Scottish Water and WICS; not on the Project 13 adopter lists found",
      client: "sw",
      projects: ["sw-investment-2027-33"],
      refs: [
        { title: "Scottish Water — preferred bidders (Dec 2025)", url: "https://www.scottishwater.co.uk/about-us/news-and-views/2025/12/181225-scottish-water-confirms-preferred-bidders", kind: "official" },
        { title: "Find a Tender — Enterprise contract notice", url: "https://www.find-tender.service.gov.uk/Notice/038070-2024", kind: "gov" }
      ]
    },
    {
      name: "East West Rail Alliance",
      sector: "rail",
      owner: "Network Rail / East West Railway Company",
      members: "Network Rail, Atkins, Laing O'Rourke, VolkerRail",
      summary: "Alliance that delivered Connection Stage 1 (Bicester – Bletchley) of East West Rail.",
      p13: "No Project 13 link found",
      projects: ["east-west-rail"],
      refs: [{ title: "East West Rail", url: "https://eastwestrail.co.uk/", kind: "official" }]
    },
    {
      name: "Transpennine Route Upgrade alliances",
      sector: "rail",
      owner: "Network Rail",
      members: "TRU West (Manchester–Leeds): Network Rail, Amey, BAM, Arup, Siemens. TRU East (Leeds–York): Network Rail, VolkerRail, Murphy, Siemens Mobility, SYSTRA",
      summary: "TRU is delivered through two route-section alliances, first contracted in 2017, that integrate at programme level.",
      p13: "Listed as a Project 13 adopter (2020)",
      projects: ["tru"],
      refs: [
        { title: "Network Rail — contracts awarded to two alliances", url: "https://www.networkrailmediacentre.co.uk/news/network-rail-awards-contracts-to-two-alliances-as-industry-supports-partnership-for-britains-prosperity", kind: "official" },
        { title: "VolkerRail — TRU East Alliance", url: "https://www.volkerrail.co.uk/en/news/tru-east-alliance-completes-major-upgrades-will-transform-train-travel-north-england", kind: "other" },{ title: "Transpennine Route Upgrade — Wikipedia", url: "https://en.wikipedia.org/wiki/Transpennine_Route_Upgrade", kind: "wiki" }]
    },
    {
      name: "A14 Integrated Delivery Team",
      sector: "road",
      owner: "Highways England (now National Highways)",
      members: "Costain, Skanska, Balfour Beatty, with Atkins and Jacobs",
      summary: "Integrated client/contractor team that delivered the A14 Cambridge to Huntingdon scheme ahead of schedule.",
      p13: "No Project 13 link found",
      projects: ["a14-cambridge-huntingdon"],
      refs: [{ title: "A14 road (England) — Wikipedia", url: "https://en.wikipedia.org/wiki/A14_road_(England)", kind: "wiki" }]
    },
    {
      name: "Great Grid Partnership (National Grid)",
      sector: "energy",
      owner: "National Grid Electricity Transmission",
      members: "Design & consenting: AECOM Arup JV, WSP. Construction: Laing O'Rourke, Morgan Sindall Infrastructure, Morrison Energy Services, Murphy, Omexom / Taylor Woodrow (OTW)",
      summary: "Launched May 2024 as a 'collaborative enterprise model': seven supply-chain partners working with NGET to design, consent and build the first nine ASTI projects of the Great Grid Upgrade, within a £9bn supply-chain framework. A main Enterprise Agreement with NEC4 call-off packages; eight years, extendable to twelve; partners earn profit mainly through a shared programme-level incentive. Fourteen projects by December 2026.",
      p13: "Built on Project 13 principles (National Grid's GGP annual report, Dec 2026); National Grid's London Power Tunnels was an Early Adopter",
      client: "ng",
      projects: ["norwich-tilbury", "sea-link", "bramford-twinstead", "yorkshire-green", "north-humber-high-marnham", "grimsby-walpole"],
      refs: [
        { title: "National Grid — Great Grid Partnership", url: "https://www.nationalgrid.com/responsibility/great-grid-partnership", kind: "official" },
        { title: "AECOM — Great Grid Partnership", url: "https://aecom.com/projects/great-grid-partnership-enabling-the-uks-energy-transition/", kind: "other" }
      ]
    },
    {
      name: "Sellafield programme partnerships",
      sector: "energy",
      owner: "Sellafield Ltd (NDA)",
      members: "Sellafield Ltd with KBR (integration), Amentum — formerly Jacobs (design & engineering), Morgan Sindall Infrastructure (civils), Altrad Babcock — formerly Doosan Babcock (process construction)",
      summary: "The Programme and Project Partners (PPP), appointed in May 2019 for 20 years to deliver Sellafield's major projects; forecast spend of about £7bn over its life. Uses NEC4 cost-reimbursable contracts with bespoke incentives.",
      p13: "Project 13 enterprise framework (adopter)",
      projects: [],
      refs: [
        { title: "GOV.UK — Sellafield Ltd awards 20-year project partnership", url: "https://www.gov.uk/government/news/sellafield-ltd-awards-20-year-project-partnership", kind: "gov" },
        { title: "GOV.UK — Sellafield Ltd major frameworks and contracts", url: "https://www.gov.uk/government/publications/sellafield-ltd-major-frameworks-and-contracts/sellafield-ltd-major-frameworks-and-contracts", kind: "gov" },
        { title: "NEC — Sellafield PPP framework", url: "https://www.neccontract.com/projects/sellafield-programme-and-project-partners-ppp-framework-uk", kind: "other" }
      ]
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
    "Check the one-line pillar descriptions against the Project 13 Blueprint by hand (the site blocks automated access).",
    "Find a current Project 13 adopter list — the latest found is from 2020 (13 programmes).",
    "Capture value, duration and contract form for the East West Rail Alliance and A14 Integrated Delivery Team.",
    "Add case studies with outcomes (cost, schedule, carbon) and links to independent evaluations."
  ]
};
