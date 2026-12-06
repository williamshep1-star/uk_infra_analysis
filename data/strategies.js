/*
 * Key strategies, policies & regulation shaping UK infrastructure — OUTLINE / SKETCH.
 *
 * Fields:
 *   title, kind ("Strategy" | "Act" | "White paper" | "Plan" | "Regulatory settlement" | "Review" | "Programme")
 *   theme     key into STRATEGY_THEMES
 *   date      publication / Royal Assent date (text)
 *   status    short status text
 *   summary   what it is (keep to verifiable statements)
 *   impact    what it means for the industry — "TO RESEARCH" where not yet analysed
 *   refs      [{title, url, kind}]
 *   verify    true where key facts still need checking
 */

window.STRATEGY_THEMES = {
  cross:     { label: "Cross-cutting strategy & funding", color: "#9c9c9c" },
  planning:  { label: "Planning & consenting",            color: "#9887ef" },
  energy:    { label: "Energy & networks",                color: "#d28e05" },
  water:     { label: "Water",                            color: "#00a888" },
  transport: { label: "Transport",                        color: "#338ced" },
  ownership: { label: "Public ownership & nationalisation", color: "#eb6263" }
};

window.STRATEGIES = [
  /* ── Cross-cutting ── */
  {
    title: "UK Infrastructure: A 10 Year Strategy", kind: "Strategy", theme: "cross",
    date: "June 2025", status: "Published",
    summary: "The government's long-term infrastructure strategy, setting priorities and a decade-long investment envelope across economic and social infrastructure, alongside a published project pipeline.",
    impact: "Longer-term certainty on public capital spend; pipeline visibility for the supply chain. TO RESEARCH: headline investment figure, sector allocations, delivery commitments.",
    refs: [{ title: "GOV.UK — UK Infrastructure: A 10 Year Strategy", url: "https://www.gov.uk/government/publications/uk-infrastructure-a-10-year-strategy", kind: "gov" }],
    verify: true
  },
  {
    title: "Spending Review 2025", kind: "Programme", theme: "cross",
    date: "June 2025", status: "Published",
    summary: "Multi-year departmental budgets, including capital allocations for transport, energy, housing and other infrastructure.",
    impact: "TO RESEARCH: capital settlements by department and named schemes funded/cancelled.",
    refs: [{ title: "GOV.UK — Spending Review 2025", url: "https://www.gov.uk/government/publications/spending-review-2025-document", kind: "gov" }]
  },
  {
    title: "Industrial Strategy", kind: "Strategy", theme: "cross",
    date: "June 2025", status: "Published",
    summary: "Modern industrial strategy focused on growth sectors, including clean energy industries and advanced manufacturing.",
    impact: "TO RESEARCH: implications for clean-energy supply chains, skills and grid connections for industry.",
    refs: [{ title: "GOV.UK — Industrial Strategy", url: "https://www.gov.uk/government/publications/industrial-strategy", kind: "gov" }]
  },
  {
    title: "NISTA & the Government Major Projects Portfolio", kind: "Programme", theme: "cross",
    date: "2025 →", status: "Ongoing",
    summary: "NISTA (formed 2025 from the NIC and IPA) leads infrastructure strategy and assurance and publishes data on the government's major projects.",
    impact: "Annual GMPP data gives delivery-confidence ratings and whole-life costs for major projects — useful for tracking risk.",
    refs: [
      { title: "GOV.UK — NISTA", url: "https://www.gov.uk/government/organisations/national-infrastructure-and-service-transformation-authority", kind: "gov" },
      { title: "GOV.UK — Major projects data", url: "https://www.gov.uk/government/collections/major-projects-data", kind: "gov" }
    ]
  },

  /* ── Planning ── */
  {
    title: "Planning and Infrastructure Act", kind: "Act", theme: "planning",
    date: "2025 (Royal Assent — verify date)", status: "Enacted — commencement in stages (verify)",
    summary: "Reforms to speed up consenting of nationally significant infrastructure, including changes to DCO processes, judicial review and nature restoration.",
    impact: "TO RESEARCH: which measures are in force, effect on DCO timescales and legal challenges.",
    refs: [{ title: "legislation.gov.uk — search 'Planning and Infrastructure Act'", url: "https://www.legislation.gov.uk/search?title=Planning%20and%20Infrastructure%20Act", kind: "gov" }],
    verify: true
  },
  {
    title: "National Policy Statements (NPS) updates", kind: "Programme", theme: "planning",
    date: "Ongoing", status: "Rolling updates",
    summary: "NPSs set the policy basis for DCO decisions by sector (energy, networks, water resources, national networks, airports).",
    impact: "TO RESEARCH: which NPSs are being reviewed (e.g. Airports NPS for Heathrow) and timetables.",
    refs: [{ title: "GOV.UK — NSIPs: National Policy Statements", url: "https://www.gov.uk/guidance/nationally-significant-infrastructure-projects-national-policy-statements", kind: "gov" }]
  },

  /* ── Energy ── */
  {
    title: "Clean Power 2030 Action Plan", kind: "Plan", theme: "energy",
    date: "December 2024", status: "Published",
    summary: "Government plan for a clean power system by 2030: rapid build-out of renewables, grid and flexibility, and reform of grid connections.",
    impact: "Drives demand for transmission build (e.g. Great Grid Upgrade), offshore wind and storage; pressure on supply chain capacity.",
    refs: [{ title: "GOV.UK — Clean Power 2030 Action Plan", url: "https://www.gov.uk/government/publications/clean-power-2030-action-plan", kind: "gov" }]
  },
  {
    title: "RIIO-3 network price controls", kind: "Regulatory settlement", theme: "energy",
    date: "Starts April 2026 (transmission & gas)", status: "In force — CMA appeals 2026",
    summary: "Ofgem's price control setting allowed revenues and investment for electricity transmission and gas networks for 2026–2031.",
    impact: "Sets the investment envelope for National Grid, SSEN Transmission and SPEN. TO RESEARCH: totals, appeal outcomes.",
    refs: [
      { title: "Ofgem", url: "https://www.ofgem.gov.uk/", kind: "official" },
      { title: "CMA — Energy licence modification appeals 2026", url: "https://www.gov.uk/cma-cases/energy-licence-modification-appeals-2026", kind: "gov" }
    ],
    verify: true
  },
  {
    title: "NESO — strategic energy planning", kind: "Programme", theme: "energy",
    date: "2024 →", status: "Ongoing",
    summary: "The publicly owned National Energy System Operator leads whole-system planning, including a Strategic Spatial Energy Plan and connections reform.",
    impact: "TO RESEARCH: SSEP timetable and its effect on where generation and grid get built.",
    refs: [{ title: "NESO", url: "https://www.neso.energy/", kind: "official" }],
    verify: true
  },

  /* ── Water ── */
  {
    title: "Water (Special Measures) Act 2025", kind: "Act", theme: "water",
    date: "2025", status: "Enacted; measures commencing",
    summary: "Strengthens regulators' powers over water companies, including on executive bonuses, criminal liability and pollution reporting.",
    impact: "Tighter accountability for water company boards; TO RESEARCH: which provisions are now in force.",
    refs: [
      { title: "legislation.gov.uk — Water (Special Measures) Act 2025", url: "https://www.legislation.gov.uk/ukpga/2025/5/contents", kind: "gov" },
      { title: "GOV.UK — new measures come into force (June 2025)", url: "https://www.gov.uk/government/news/new-water-special-measures-act-section-comes-into-force", kind: "gov" }
    ]
  },
  {
    title: "Independent Water Commission (Cunliffe review)", kind: "Review", theme: "water",
    date: "July 2025", status: "Final report published",
    summary: "Independent review of the water sector in England and Wales chaired by Sir Jon Cunliffe, with recommendations on regulation and the sector's structure.",
    impact: "Basis for regulatory overhaul, including replacing Ofwat with a new regulator. TO RESEARCH: list of key recommendations.",
    refs: [{ title: "GOV.UK — Sir Jon Cunliffe speech on the final report", url: "https://www.gov.uk/government/speeches/sir-jon-cunliffe-speech-on-the-independent-water-commission-final-report", kind: "gov" }],
    verify: true
  },
  {
    title: "A new vision for water: white paper", kind: "White paper", theme: "water",
    date: "February 2026", status: "Published; legislation to follow (verify)",
    summary: "Government's plan for reforming the water sector following the Independent Water Commission.",
    impact: "TO RESEARCH: new regulator design, timing, and implications for investment programmes.",
    refs: [{ title: "GOV.UK — A new vision for water: white paper", url: "https://www.gov.uk/government/publications/a-new-vision-for-water-white-paper", kind: "gov" }],
    verify: true
  },
  {
    title: "PR24 / AMP8 (2025–2030)", kind: "Regulatory settlement", theme: "water",
    date: "Final determinations December 2024", status: "In delivery",
    summary: "Ofwat's 2024 price review setting bills and investment for English & Welsh water companies for 2025–2030.",
    impact: "Record water capital programme — heavy demand for contractors on storm overflows, treatment works and new resources. TO RESEARCH: total value.",
    refs: [{ title: "Ofwat — PR24 final determinations", url: "https://www.ofwat.gov.uk/regulated-companies/price-review/2024-price-review/final-determinations/", kind: "official" }],
    verify: true
  },
  {
    title: "Scottish Water Strategic Review of Charges 2027–33", kind: "Regulatory settlement", theme: "water",
    date: "Final determination October 2026", status: "Determined (verify outcome)",
    summary: "WICS sets Scottish Water's charges and investment for 2027–2033, based on its £13.4bn business plan.",
    impact: "TO RESEARCH: final allowed investment and enterprise delivery model scope.",
    refs: [{ title: "WICS", url: "https://www.wics.scot/", kind: "official" }],
    verify: true
  },

  /* ── Transport ── */
  {
    title: "Road Investment Strategy 3 (RIS3): 2026 to 2031", kind: "Strategy", theme: "transport",
    date: "November 2026", status: "Published",
    summary: "The government's investment plan for England's strategic road network for 2026–2031, delivered by National Highways.",
    impact: "TO RESEARCH: funding total, schemes included/dropped, maintenance vs enhancement split.",
    refs: [{ title: "GOV.UK — RIS3 2026 to 2031", url: "https://www.gov.uk/government/publications/road-investment-strategy-3-ris3-2026-to-2031", kind: "gov" }]
  },
  {
    title: "HS2 reset", kind: "Programme", theme: "transport",
    date: "2025 →", status: "Schedule & cost re-baselining",
    summary: "Government confirmed in 2025 that HS2's 2033 opening window could not be met and is resetting the programme.",
    impact: "TO RESEARCH: revised opening date and cost when published.",
    refs: [{ title: "GOV.UK — HS2 Ltd", url: "https://www.gov.uk/government/organisations/high-speed-two-limited", kind: "gov" }],
    verify: true
  },

  /* ── Public ownership ── */
  {
    title: "Great British Railways & rail public ownership", kind: "Programme", theme: "ownership",
    date: "2024 →", status: "Operators transferring to public ownership",
    summary: "Passenger rail franchises are returning to public ownership as contracts expire, ahead of Great British Railways bringing track and train together.",
    impact: "Single client for rail infrastructure and operations; TO RESEARCH: GBR legislation status and procurement model.",
    refs: [{ title: "GOV.UK — Great British Railways and the public ownership programme", url: "https://www.gov.uk/guidance/great-british-railways", kind: "gov" }]
  },
  {
    title: "Great British Energy", kind: "Programme", theme: "ownership",
    date: "2025 →", status: "Operating",
    summary: "Publicly owned energy company investing in clean power; Great British Energy – Nuclear leads new nuclear including SMRs at Wylfa.",
    impact: "New public client for energy projects. TO RESEARCH: investment plans and pipeline.",
    refs: [
      { title: "GOV.UK — Great British Energy", url: "https://www.gov.uk/government/organisations/great-british-energy", kind: "gov" },
      { title: "GOV.UK — Great British Energy – Nuclear", url: "https://www.gov.uk/government/organisations/great-british-energy-nuclear", kind: "gov" }
    ]
  },
  {
    title: "Water company ownership (e.g. Thames Water)", kind: "Review", theme: "ownership",
    date: "2025 →", status: "TO RESEARCH",
    summary: "Debate over the future ownership of financially distressed water companies, including contingency for special administration at Thames Water.",
    impact: "TO RESEARCH: current status of Thames Water recapitalisation / special administration and any wider nationalisation proposals.",
    refs: [{ title: "Thames Water", url: "https://www.thameswater.co.uk/", kind: "official" }],
    verify: true
  },
  {
    title: "National Wealth Fund", kind: "Programme", theme: "ownership",
    date: "2024 →", status: "Operating",
    summary: "Government-owned investment bank co-investing alongside private capital in infrastructure and clean energy.",
    impact: "TO RESEARCH: investments to date and pipeline.",
    refs: [{ title: "National Wealth Fund", url: "https://www.nationalwealthfund.org.uk/", kind: "official" }]
  }
];

/* Upcoming horizon — sketch list of things to watch (to be researched & dated) */
window.HORIZON = [
  { when: "2026–27", what: "Water reform legislation following the white paper; new water regulator set-up", theme: "water" },
  { when: "2026–31", what: "RIIO-3 delivery period for electricity transmission", theme: "energy" },
  { when: "2026–31", what: "RIS3 delivery period for strategic roads", theme: "transport" },
  { when: "2027", what: "Scottish Water 2027–33 period starts with new enterprise delivery model", theme: "water" },
  { when: "TBC", what: "Great British Railways established in law and taking over Network Rail", theme: "ownership" },
  { when: "TBC", what: "HS2 revised schedule and cost published", theme: "transport" },
  { when: "TBC", what: "Airports National Policy Statement review (Heathrow expansion)", theme: "planning" }
];
