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
    date: "19 June 2025", status: "Published",
    summary: "The government's long-term infrastructure strategy, setting priorities and a decade-long investment envelope across economic and social infrastructure, alongside a published project pipeline.",
    impact: "At least £725bn of government funding over ten years. Includes at least £9bn in 2025-26, rising to over £10bn a year by 2034-35, for maintenance of health, education and justice estates; £7.9bn over ten years for flood defences; and £39bn for affordable homes. Capital budgets are set for five years and reviewed every two.",
    refs: [
      { title: "GOV.UK — UK Infrastructure: A 10 Year Strategy", url: "https://www.gov.uk/government/publications/uk-infrastructure-a-10-year-strategy", kind: "gov" },
      { title: "ICE — what's in the 10 Year Infrastructure Strategy", url: "https://ice.org.uk/news-views-insights/inside-infrastructure/whats-in-uk-10-year-infrastructure-strategy", kind: "other" }
    ]
  },
  {
    title: "Spending Review 2025", kind: "Programme", theme: "cross",
    date: "11 June 2025", status: "Published",
    summary: "Multi-year departmental budgets, including capital allocations for transport, energy, housing and other infrastructure.",
    impact: "£14.2bn for Sizewell C over the review period; £10.2bn for rail enhancements excluding HS2, including £3.5bn for the Transpennine Route Upgrade and £2.5bn for East West Rail; £24bn of capital for roads. DfT capital grows by an average 3.9% a year in real terms to 2029-30.",
    refs: [
      { title: "GOV.UK — Spending Review 2025", url: "https://www.gov.uk/government/publications/spending-review-2025-document/spending-review-2025-html", kind: "gov" },
      { title: "Railway Gazette — rail industry responds to the Spending Review", url: "https://www.railwaygazette.com/uk/rail-industry-responds-to-spending-review/68972.article", kind: "other" }
    ]
  },
  {
    title: "Industrial Strategy", kind: "Strategy", theme: "cross",
    date: "23 June 2025", status: "Published",
    summary: "Modern industrial strategy focused on growth sectors, including clean energy industries and advanced manufacturing.",
    impact: "A British Industrial Competitiveness Scheme from 2027 cuts electricity costs by up to about £40/MWh for more than 7,000 energy-intensive businesses; a Connections Accelerator Service prioritises grid connections for major investment projects; Great British Energy's clean-energy supply-chain fund rises to £1bn.",
    refs: [
      { title: "GOV.UK — Industrial Strategy", url: "https://www.gov.uk/government/publications/industrial-strategy", kind: "gov" },
      { title: "GOV.UK — electricity bills to be cut for over 7,000 businesses", url: "https://www.gov.uk/government/news/powering-britains-future-electricity-bills-to-be-slashed-for-over-7000-businesses-in-major-industry-shake-up", kind: "gov" }
    ]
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
    date: "Royal Assent 18 December 2025", status: "Enacted — commencing in stages through 2026",
    summary: "Reforms to speed up consenting of nationally significant infrastructure, including changes to DCO processes, judicial review and nature restoration.",
    impact: "Some provisions took effect at Royal Assent; a large tranche, including sections 1, 2 and 13 and most of Part 3, commenced on 18 February 2026, with further sections following through 2026 under separate commencement regulations. The effect on DCO timescales and legal challenges has not been assessed here.",
    refs: [
      { title: "legislation.gov.uk — Planning and Infrastructure Act 2025", url: "https://www.legislation.gov.uk/ukpga/2025/34", kind: "gov" },
      { title: "legislation.gov.uk — Commencement No. 3 Regulations 2026", url: "https://www.legislation.gov.uk/uksi/2026/549/made", kind: "gov" }
    ]
  },
  {
    title: "National Policy Statements (NPS) updates", kind: "Programme", theme: "planning",
    date: "Ongoing", status: "Rolling updates",
    summary: "NPSs set the policy basis for DCO decisions by sector (energy, networks, water resources, national networks, airports).",
    impact: "Airports: the review of the 2018 Airports NPS began in October 2025; a draft Heathrow Expansion NPS was published on 18 June 2026 and its consultation closed on 1 September 2026. The Transport Committee is scrutinising it and no designation date has been set. Heathrow is running its own separate consultation ahead of a DCO application.",
    refs: [
      { title: "GOV.UK — NSIPs: National Policy Statements", url: "https://www.gov.uk/guidance/nationally-significant-infrastructure-projects-national-policy-statements", kind: "gov" },
      { title: "GOV.UK — consultation launched on draft Heathrow Expansion NPS", url: "https://www.gov.uk/government/speeches/consultation-launched-on-draft-heathrow-expansion-national-policy-statement", kind: "gov" },
      { title: "Transport Committee — inquiry into the draft Heathrow Expansion NPS", url: "https://committees.parliament.uk/committee/153/transport-committee/news/214491/transport-committee-launches-inquiry-into-draft-heathrow-expansion-national-policy-statement/", kind: "gov" }
    ]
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
    date: "Final Determinations 4 December 2025; in force 1 April 2026", status: "In force — accepted by National Grid and SSEN Transmission",
    summary: "Ofgem's price control setting allowed revenues and investment for electricity transmission and gas networks for 1 April 2026 – 31 March 2031. The real allowed cost of equity is 5.70% at 55% gearing for electricity transmission and 6.12% at 60% gearing for gas.",
    impact: "£28.1bn of upfront funding within a pipeline of around £90bn. National Grid accepted in March 2026 and plans about £31bn of UK transmission investment (its plan asked for up to £35bn); SSEN Transmission also accepted (plan of at least £22bn); SP Energy Networks' plan was £10.6bn. Gas distribution networks appealed to the CMA in March 2026; the outcome was not found.",
    refs: [
      { title: "Ofgem — RIIO-3 Final Determinations", url: "https://www.ofgem.gov.uk/decision/riio-3-final-determinations-electricity-transmission-gas-distribution-and-gas-transmission-sectors", kind: "gov" },
      { title: "Ofgem — £28bn investment press release", url: "https://www.ofgem.gov.uk/press-release/ofgem-unlocks-ps28-billion-investment-maintain-safe-secure-and-resilient-energy-grid-and-upgrade-and-expand-capacity-meet-growing-demands", kind: "gov" },
      { title: "National Grid — RIIO-T3 acceptance (RNS)", url: "https://www.investegate.co.uk/announcement/rns/national-grid--ng./upgraded-5-year-framework-and-riio-t3-acceptance/9452346", kind: "official" },
      { title: "SSEN Transmission — accepts RIIO-T3 Final Determination", url: "https://www.ssen-transmission.co.uk/news/news--views/2026/3/ssen-transmission-accepts-ofgems-riio-t3-final-determination/", kind: "official" },
      { title: "CMA — Energy licence modification appeals 2026", url: "https://www.gov.uk/cma-cases/energy-licence-modification-appeals-2026", kind: "gov" }
    ]
  },
  {
    title: "NESO — strategic energy planning", kind: "Programme", theme: "energy",
    date: "2024 →", status: "Ongoing",
    summary: "The publicly owned National Energy System Operator leads whole-system planning, including a Strategic Spatial Energy Plan and connections reform.",
    impact: "The first Strategic Spatial Energy Plan has slipped from 2026: pathway options went to the Secretary of State in summer 2026, a draft is due for consultation in early 2027 and the final plan by the end of 2027 (one secondary source reports a formal deadline of 31 December 2027).",
    refs: [
      { title: "NESO — new timelines for Strategic Energy Plans", url: "https://www.neso.energy/news/neso-outlines-new-timelines-strategic-energy-plans", kind: "official" },
      { title: "Planning Geek — spatial energy plan deadline moved to December 2027", url: "https://www.planninggeek.co.uk/2026/spatial-energy-plan-deadline-2027/", kind: "other" }
    ],
    verify: true
  },

  /* ── Water ── */
  {
    title: "Water (Special Measures) Act 2025", kind: "Act", theme: "water",
    date: "Royal Assent 24 February 2025", status: "Enacted; measures commencing",
    summary: "Strengthens regulators' powers over water companies, including on executive bonuses, criminal liability and pollution reporting.",
    impact: "Tighter accountability for water company boards. The ban on bonuses for executives of companies that breach standards took effect on 6 June 2025 and was applied to six companies; Ofwat can order clawback. A full provision-by-provision commencement check was not done.",
    refs: [
      { title: "legislation.gov.uk — Water (Special Measures) Act 2025", url: "https://www.legislation.gov.uk/ukpga/2025/5/contents", kind: "gov" },
      { title: "GOV.UK — new measures come into force (June 2025)", url: "https://www.gov.uk/government/news/new-water-special-measures-act-section-comes-into-force", kind: "gov" }
    ]
  },
  {
    title: "Independent Water Commission (Cunliffe review)", kind: "Review", theme: "water",
    date: "21 July 2025", status: "Final report published",
    summary: "Independent review of the water sector in England and Wales chaired by Sir Jon Cunliffe, with recommendations on regulation and the sector's structure.",
    impact: "88 recommendations. Headline: replace Ofwat with a single integrated regulator for England combining Ofwat, the Drinking Water Inspectorate and the water functions of the Environment Agency and Natural England (in Wales, Ofwat's economic role moves to Natural Resources Wales). Also nine regional water planning authorities, stronger consumer advocacy, and changes to the price review to protect asset maintenance. Government accepted the abolition of Ofwat on publication.",
    refs: [
      { title: "GOV.UK — roadmap to rebuild trust in water sector unveiled", url: "https://www.gov.uk/government/news/roadmap-to-rebuild-trust-in-water-sector-unveiled-in-major-new-report", kind: "gov" },
      { title: "GOV.UK — Sir Jon Cunliffe speech on the final report", url: "https://www.gov.uk/government/speeches/sir-jon-cunliffe-speech-on-the-independent-water-commission-final-report", kind: "gov" }
    ]
  },
  {
    title: "A new vision for water: white paper", kind: "White paper", theme: "water",
    date: "20 January 2026", status: "Published; Water Reform Bill not yet introduced",
    summary: "Government's plan for reforming the water sector following the Independent Water Commission.",
    impact: "Proposes abolishing Ofwat and creating a single integrated water regulator from the four existing ones. To be followed by a Transition Plan with interim guidance for the current regulators, and a Water Reform Bill. The House of Commons Library reports no confirmed timetable; commentators expect the Bill in late 2026 or early 2027.",
    refs: [
      { title: "GOV.UK — A new vision for water: white paper", url: "https://www.gov.uk/government/publications/a-new-vision-for-water-white-paper", kind: "gov" },
      { title: "House of Commons Library — Water reform: 'A new vision for water'", url: "https://commonslibrary.parliament.uk/research-briefings/cbp-10998/", kind: "gov" }
    ]
  },
  {
    title: "PR24 / AMP8 (2025–2030)", kind: "Regulatory settlement", theme: "water",
    date: "Final determinations 19 December 2024", status: "In delivery — five companies redetermined by the CMA (March 2026)",
    summary: "Ofwat's 2024 price review setting bills and investment for English & Welsh water companies for 2025–2030.",
    impact: "£104bn total allowance: £60bn base and £44bn enhancement, the latter about four times AMP7. Heavy demand for contractors on storm overflows, treatment works and new resources. Anglian, Northumbrian, South East, Southern and Wessex went to the CMA, which issued final redeterminations on 10 March 2026; revised totals were not captured here.",
    refs: [
      { title: "Ofwat — PR24 final determinations", url: "https://www.ofwat.gov.uk/regulated-companies/price-review/2024-price-review/final-determinations/", kind: "official" },
      { title: "CMA — Water PR24 price redeterminations", url: "https://www.gov.uk/cma-cases/water-pr24-price-redeterminations", kind: "gov" },
      { title: "Slaughter and May — Ofwat publishes PR24 final determinations", url: "https://www.slaughterandmay.com/insights/new-insights/ofwat-publishes-pr24-final-determinations/", kind: "other" }
    ]
  },
  {
    title: "Scottish Water Strategic Review of Charges 2027–33", kind: "Regulatory settlement", theme: "water",
    date: "Final Determination 12 November 2026", status: "Determined — takes effect 1 April 2027",
    summary: "WICS's Final Determination supports around £7.9bn of investment (c. 30% above 2021–27) and caps charge rises at CPI+2.5%, with up to a further 0.3% from 2029-30 if uncertain costs arise. Scottish Water had proposed c. £8.1bn and CPI+3.3%.",
    impact: "Six years of funding certainty for the Scottish supply chain; about a third flows through the new Enterprise (two designers, five delivery partners) — see the Scottish Water tab.",
    refs: [
      { title: "WICS — publishes 2027–33 Final Determination", url: "https://wics.scot/latest/wics-publishes-2027-33-final-determination", kind: "gov" },
      { title: "WICS — Final Determination main document (PDF)", url: "https://wics.scot/system/files/2026-11/Final-Determination-2027-33-main-document.pdf", kind: "gov" }
    ]
  },

  /* ── Transport ── */
  {
    title: "Road Investment Strategy 3 (RIS3): 2026 to 2031", kind: "Strategy", theme: "transport",
    date: "26 March 2026", status: "Published",
    summary: "The government's investment plan for England's strategic road network for 2026–2031, delivered by National Highways.",
    impact: "Over £27bn: £24.99bn for operations, maintenance, renewals and enhancements, £1.65bn for the publicly funded works on the Lower Thames Crossing and £402m for two inward-investment projects. A record £8.4bn goes to renewals against £3.8bn for enhancement schemes; 12 enhancement schemes are due to open in the period.",
    refs: [
      { title: "GOV.UK — RIS3 2026 to 2031", url: "https://www.gov.uk/government/publications/road-investment-strategy-3-ris3-2026-to-2031", kind: "gov" },
      { title: "GOV.UK — analytical approach for RIS3", url: "https://www.gov.uk/government/publications/analytical-approach-for-the-road-investment-strategy-3/analytical-approach-for-the-road-investment-strategy-3", kind: "gov" },
      { title: "Highways Magazine — £27bn RIS3 puts record focus on renewals", url: "https://www.highwaysmagazine.co.uk/news/strategic-road-network/27bn-ris-record-focus-renewals", kind: "other" }
    ]
  },
  {
    title: "HS2 reset", kind: "Programme", theme: "transport",
    date: "Reset announced 19 May 2026", status: "Re-baselined",
    summary: "Government confirmed in 2025 that HS2's 2033 opening window could not be met. The reset announced on 19 May 2026 set a new cost range and opening window for the London–West Midlands railway.",
    impact: "Estimated cost £87.7bn–£102.7bn. First passenger services between 2036 and 2039; the full scheme to Handsacre Junction between May 2040 and December 2043. HS2 Ltd's own target is £93.2bn and late 2037. Top speed reduced to 320 km/h.",
    refs: [
      { title: "HS2 six-monthly report to Parliament, May 2026", url: "https://data.parliament.uk/DepositedPapers/Files/DEP2026-0345/HS2_Parliamentary_Report_May_2026.pdf", kind: "gov" },
      { title: "Rail Technology Magazine — HS2 reset: costs, timelines and speeds", url: "https://www.railtechnologymagazine.com/articles/hs2-reset-government-ends-era-neglect-costs-timelines-and-speeds-are-reset", kind: "other" }
    ]
  },

  /* ── Public ownership ── */
  {
    title: "Great British Railways & rail public ownership", kind: "Programme", theme: "ownership",
    date: "2024 →", status: "Railways Bill in the House of Lords (October 2026)",
    summary: "Passenger rail franchises are returning to public ownership as contracts expire, ahead of Great British Railways bringing track and train together.",
    impact: "Single client for rail infrastructure and operations. The Railways Bill was introduced in November 2025, cleared the Commons in June 2026 and was in the Lords in late October 2026; Royal Assent was targeted for the end of 2026 but is not confirmed. GBR is expected to be established during 2027, about 12 months after Royal Assent. The Bill requires GBR to remain publicly owned.",
    refs: [
      { title: "GOV.UK — Great British Railways and the public ownership programme", url: "https://www.gov.uk/guidance/great-british-railways", kind: "gov" },
      { title: "UK Parliament — Railways Bill", url: "https://bills.parliament.uk/bills/4030", kind: "gov" },
      { title: "Bird & Bird — Railways Bill update, August 2026", url: "https://www.twobirds.com/en/insights/2026/uk/railways-bill-update---august-2026", kind: "other" }
    ]
  },
  {
    title: "Great British Energy", kind: "Programme", theme: "ownership",
    date: "2025 →", status: "Operating",
    summary: "Publicly owned energy company investing in clean power; Great British Energy – Nuclear leads new nuclear including SMRs at Wylfa.",
    impact: "More than £8.3bn over the Parliament, including Great British Energy – Nuclear. The first Strategic Plan (December 2025) targets 15GW of generation and storage by 2030 and £15bn of private finance mobilised, from an initial 53GW project pipeline. The Local Power Plan (February 2026) is backed by £1bn.",
    refs: [
      { title: "GOV.UK — Great British Energy", url: "https://www.gov.uk/government/organisations/great-british-energy", kind: "gov" },
      { title: "GOV.UK — GBE annual report and accounts 2025 to 2026", url: "https://www.gov.uk/government/publications/great-british-energy-annual-report-and-accounts-2025-to-2026/gbe-annual-report-and-accounts-2025-to-2026-html", kind: "gov" },
      { title: "Energy Voice — GBE eyes 15GW", url: "https://www.energyvoice.com/markets/energy-finance/602716/great-british-energy-eyes-15-gw-as-it-invests-in-a-fraction-of-pipeline/", kind: "other" }
    ]
  },
  {
    title: "Water company ownership (e.g. Thames Water)", kind: "Review", theme: "ownership",
    date: "2025 → December 2026", status: "Creditor-led rescue under review",
    summary: "Debate over the future ownership of financially distressed water companies, including contingency for special administration at Thames Water.",
    impact: "The London & Valley Water creditor consortium submitted a revised recapitalisation plan to Ofwat on 1 December 2026 — reported as a £10bn rescue with a 40% debt write-off — backed by the Thames Water board and under review by Ofwat and government. The High Court has allowed restructuring plans to go to a creditor vote; Thames says special administration is the most likely outcome if they fail. No decision had been found at the time of checking.",
    refs: [
      { title: "Water Magazine — Thames Water warns of special administration (30 Nov 2026)", url: "https://www.watermagazine.co.uk/2026/11/30/thames-water-warns-of-special-administration-as-high-court-approves-creditor-vote/", kind: "other" },
      { title: "The Water Report — creditors offer more concessions", url: "https://www.thewaterreport.co.uk/single-post/creditors-offer-more-concessions-as-thames-reports-a-difficult-half-year", kind: "other" },
      { title: "Hansard — Thames Water (Lords, 17 June 2026)", url: "https://hansard.parliament.uk/lords/2026-06-17/debates/25F4F805-3783-4AA5-889A-363A7ED07800/ThamesWater", kind: "gov" }
    ]
  },
  {
    title: "National Wealth Fund", kind: "Programme", theme: "ownership",
    date: "2024 →", status: "Operating",
    summary: "Government-owned investment bank co-investing alongside private capital in infrastructure and clean energy.",
    impact: "£27.8bn core capitalisation, of which £9.5bn was committed at 31 March 2026 (£8.4bn to the private sector, £1.1bn to local authorities); government put the figure at £10.1bn in June 2026. The January 2026 strategic plan aims to commit the remainder over five years and catalyse £100bn.",
    refs: [
      { title: "National Wealth Fund", url: "https://www.nationalwealthfund.org.uk/", kind: "official" },
      { title: "National Wealth Fund — Annual Report and Accounts 2025-26", url: "https://www.nationalwealthfund.org.uk/media/a4bawl52/nwf_annual_report_2026_ara_accessible.pdf", kind: "official" },
      { title: "New Civil Engineer — NWF strategic plan to catalyse £100bn", url: "https://www.newcivilengineer.com/latest/national-wealth-fund-strategic-plan-to-catalyse-100bn-into-infrastructure-and-supply-chain-28-01-2026/", kind: "other" }
    ]
  }
];

/* Upcoming horizon — things to watch (checked December 2026) */
window.HORIZON = [
  { when: "Late 2026 – 2027", what: "Water Reform Bill and Transition Plan following the January 2026 white paper; new water regulator set-up (no confirmed timetable)", theme: "water" },
  { when: "Early 2027", what: "Draft Strategic Spatial Energy Plan consultation; final plan by end of 2027", theme: "energy" },
  { when: "2026–31", what: "RIIO-3 delivery period for electricity transmission", theme: "energy" },
  { when: "2026–31", what: "RIS3 delivery period for strategic roads", theme: "transport" },
  { when: "1 Apr 2027", what: "Scottish Water SR27 period starts (c. £7.9bn); the Enterprise begins delivery", theme: "water" },
  { when: "2027", what: "Great British Railways established, about 12 months after the Railways Bill receives Royal Assent (targeted for end of 2026)", theme: "ownership" },
  { when: "2036–39", what: "HS2 first passenger services (May 2026 reset); full scheme 2040–43", theme: "transport" },
  { when: "Not set", what: "Decision on designating the Heathrow Expansion National Policy Statement (consultation closed 1 September 2026)", theme: "planning" },
  { when: "Pending", what: "Thames Water: Ofwat and government decision on the creditor-led recapitalisation", theme: "ownership" }
];
