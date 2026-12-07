/*
 * Client focus pages — Scottish Water and National Grid (NGET).
 *
 * Each client pulls its projects from PROJECTS (via `orgGroup`, an ORG_GROUPS name)
 * and adds researched context. `c: [n, …]` on any item cites entries in that
 * client's `refs` array (1-based, shown as [n] links in the UI).
 * Researched and re-verified December 2026. Items with `verify: true` are still unconfirmed.
 */
window.CLIENTS = {

  /* ══════════════════════════ SCOTTISH WATER ══════════════════════════ */
  sw: {
    name: "Scottish Water",
    tab: "Scottish Water",
    title: "Scottish Water",
    sub: "Publicly owned water utility · SR27 (2027–33) and the Enterprise delivering it",
    orgGroup: "Scottish Water",
    color: "#00a888",
    mapBounds: [[54.8, -7.2], [59.2, -1.2]],

    facts: [
      { label: "SR27 period", value: "Apr 2027 – Mar 2033", c: [2] },
      { label: "Investment allowed", value: "£7.92bn", note: "2024-25 prices · +30% on 2021–27", c: [1, 2] },
      { label: "Charge cap", value: "CPI + 2.5%", note: "up to +0.3% more from 2029-30 if uncertain costs arise", c: [1] },
      { label: "Enterprise partners", value: "7", note: "2 designers + 5 delivery partners", c: [4] },
      { label: "Enterprise share of SR27", value: "c. one third", note: "est. £2.5bn in SR27", c: [4, 6] },
      { label: "Enterprise term", value: "to 2033 + 6 yrs", note: "£5–9bn potential over 13 years", c: [5, 6] }
    ],

    about: [
      { text: "Scottish Water is the publicly owned water and wastewater utility for Scotland — 'publicly owned, commercially run and independently regulated'. The Water Industry Commission for Scotland (WICS) sets its charges, performance targets and investment levels every six years through the Strategic Review of Charges.", c: [1] },
      { text: "For 2027–33 (SR27) Scottish Water's business plan proposed £13.4bn of total spend, including about £8.1bn of capital investment, with charges rising at CPI+3.3%. WICS's Final Determination (12 November 2026, delayed from 29 October) supports around £7.9bn of investment and caps charge increases at CPI+2.5%.", c: [1, 3, 12] },
      { text: "In 2025-26 Scottish Water reported group revenue of £2,360m and record annual investment of about £1.13bn. WICS's monitoring of the current period records £3.636bn invested over five years, with a growing number of enhancement outputs behind forecast.", c: [15, 16] }
    ],

    enterprise: {
      name: "The Enterprise (Delivery Vehicle 4)",
      model: "Enterprise model — long-term integrated partnership",
      summary: "Scottish Water's largest-ever procurement. Primary Designers and Asset Delivery Partners work with embedded Scottish Water staff in integrated teams to deliver programmes of work, rather than being procured project by project. It is expected to deliver about a third of SR27 investment.",
      c: [4, 5],
      lots: [
        { role: "Lot 1 — Primary Designers", members: [
          { name: "Stantec" }, { name: "AECOM" } ] },
        { role: "Lot 2 — Asset Delivery Partners", members: [
          { name: "M Group Water" }, { name: "Mott MacDonald Bentley" }, { name: "Farrans" },
          { name: "WGM Engineering" }, { name: "Ross-Shire Engineering (RSE)" } ] }
      ],
      features: [
        { text: "Initial term to March 2033, with an option to extend for a further six years (up to 13 years in total).", c: [4, 5] },
        { text: "Scale: an estimated £2.5bn through SR27, with potential for £5bn–£9bn over the 13 years; the tender notice estimated up to £9bn across both lots.", c: [6, 5] },
        { text: "Commercial model: a dynamic, outcome-based set of measures, with partners incentivised against service sub-programme and Enterprise-level outcomes, plus minimum business-performance KPI thresholds.", c: [5] },
        { text: "Scottish Water embeds its own people inside the Enterprise; 'enhanced partnering capabilities and a behavioural environment supporting closer resource integration'.", c: [5] },
        { text: "Governance: an Enterprise board had been established by March 2026.", c: [6] },
        { text: "Scottish Water calls it 'the most significant programme of investment and way of working we have ever implemented'.", c: [4] }
      ],
      timeline: [
        { date: "25 Nov 2024", text: "Procurement launched (two lots).", c: [4, 5] },
        { date: "Aug 2025", text: "Improving Urban Waters pilot named Partnership of the Year; Scottish Water confirms it will scale the model to up to £9bn.", c: [7] },
        { date: "18 Dec 2025", text: "Seven preferred bidders announced.", c: [4] },
        { date: "Mar 2026", text: "DV4 enterprise model commenced; Enterprise board established; DV2 extended and DV1 alliances closing down.", c: [6] },
        { date: "May 2026", text: "Scottish Water confirms the seven partner companies.", c: [8] },
        { date: "12 Nov 2026", text: "WICS Final Determination for 2027–33 published.", c: [1] },
        { date: "1 Apr 2027", text: "SR27 begins; new charges take effect.", c: [2] }
      ],
      pilot: { text: "Pilot: the £500m Improving Urban Waters programme tested the model — Scottish Water, designers, contractors and specialists working as one team. Scottish Water reports projects being delivered in around half the time; the programme won Partnership of the Year at the Water Industry Awards.", c: [7, 9] }
    },

    programme: {
      title: "SR27 — what the money is for",
      items: [
        { text: "Record investment of c. £7.9bn over six years — about 30% more than the 2021–27 programme.", c: [1] },
        { text: "Business plan emphasis on maintaining and replacing ageing assets, with selective enhancement (treatment works, trunk mains, sewers, overflow spills, drought resilience).", c: [3] },
        { text: "Final Determination allowance: £7,922m in 2024-25 prices — £4,975m asset maintenance and £2,866m enhancement and growth, plus £95m of additional enhancement allowances (£50m sewer flooding, £12m leakage, £33m for 18 more unsatisfactory intermittent discharges), less £15m for real price effects (Table 109).", c: [2] },
        { text: "By investment area (Table 110, £m): water environment 1,895 · water continuity 1,765 · water quality 1,650 · managing quantity of flows 1,017 · West Central Bioresources 555 · enabling growth 512 · support services 310 · digital 107 · climate change mitigation 59 · transformation and innovation 31 · customer and communities 21 · climate change adaptation 13.", c: [2] },
        { text: "Largest named project: West Central Bioresources (£555m allowed) — a new advanced anaerobic digestion facility at Daldowie plus upgrades across the west-central sludge system.", c: [2] },
        { text: "Enhancement and growth runs at about £495m a year, around 25% above the long-term average WICS assumed for 2021–27. The allowance assumes efficiency of 0.8% a year rising to 1%.", c: [2] },
        { text: "Deliverability: WICS's advisers (Turner & Townsend) had only limited confidence that the full programme could be delivered, citing transition risk from the new Enterprise model. WICS concluded the seven preferred bidders provide enough base capacity for the business-plan DV4 profile, but that delivery risk remains.", c: [2] }
      ]
    },

    frameworks: [
      { name: "Caledonia Water Alliance (SR15 → SR21)", partners: "AECOM + Morrison Water Services (M Group) JV", text: "Has led delivery of Scottish Water capital programmes since 2015; extended for SR21 with remit covering all wastewater. Earlier delivery vehicles are being closed down or extended as the Enterprise starts.", c: [10, 6] },
      { name: "DV3 — major projects", partners: "Procured per project", text: "WICS's determination identifies Delivery Vehicle 3 as the route for major projects, alongside DV4 (the Enterprise), extended existing vehicles and Scottish Water's internal teams; work can be substituted between vehicles.", c: [2] },
      { name: "Ceramic Membrane Programme", partners: "Ross-Shire Engineering (RSE)", text: "Framework of up to £800m for ceramic membrane water treatment works; Turriff is Phase 1.", c: [11] },
      { name: "Digital contracts", partners: "BT, Accenture", text: "Technology contracts worth up to £230m combined, live from 1 September 2026.", c: [13] }
    ],

    /* tiers for the mini organisation diagram (top → bottom) */
    diagram: [
      { label: "Owner & policy", link: "owns · sets objectives", nodes: [{ name: "Scottish Government", pub: true }] },
      { label: "Regulators", link: "regulate", nodes: [
        { name: "WICS", note: "charges & investment", pub: true },
        { name: "SEPA", note: "environment", pub: true },
        { name: "DWQR", note: "drinking water quality", pub: true } ] },
      { label: "Client", link: "leads · embeds staff", nodes: [{ name: "Scottish Water", client: true, pub: true }] },
      { label: "The Enterprise (DV4)", link: "one third of SR27", groups: [
        { title: "Primary Designers", nodes: [{ name: "Stantec" }, { name: "AECOM" }] },
        { title: "Asset Delivery Partners", nodes: [{ name: "M Group Water" }, { name: "Mott MacDonald Bentley" }, { name: "Farrans" }, { name: "WGM Engineering" }, { name: "RSE" }] } ] },
      { label: "Other delivery routes", link: "remaining two thirds", groups: [
        { title: "Alliances & frameworks", nodes: [{ name: "Caledonia Water Alliance" }, { name: "Ceramic Membrane (RSE)" }, { name: "Major projects (procured individually)" }] },
        { title: "Digital", nodes: [{ name: "BT" }, { name: "Accenture" }] } ] }
    ],

    todo: [
      "How work is allocated between the five Asset Delivery Partners (regional vs programme-based) and the detailed incentive mechanism — not published in the sources found.",
      "Investment split by delivery vehicle (DV2 extension, DV3 major projects, DV4, internal teams): WICS shows it only as charts (Figures 26–27), not as figures.",
      "Scottish Water's SR27 delivery plan, once published, for named projects beyond West Central Bioresources.",
      "Corporate facts still missing: customers served, asset base and headcount."
    ],

    refs: [
      { title: "WICS — publishes 2027–33 Final Determination", url: "https://wics.scot/latest/wics-publishes-2027-33-final-determination", kind: "gov" },
      { title: "WICS — Strategic Review of Charges 2027–33: Final Determination (PDF, 12 Nov 2026)", url: "https://wics.scot/system/files/2026-11/Final-Determination-2027-33-main-document.pdf", kind: "gov" },
      { title: "WICS — Scottish Water proposes £8.1bn investment plan for 2027–33", url: "https://wics.scot/latest/scottish-water-proposes-ps81-billion-investment", kind: "gov" },
      { title: "Scottish Water — confirms preferred bidders (18 Dec 2025)", url: "https://www.scottishwater.co.uk/about-us/news-and-views/2025/12/181225-scottish-water-confirms-preferred-bidders", kind: "official" },
      { title: "Find a Tender — Enterprise (DV4) contract notice", url: "https://www.find-tender.service.gov.uk/Notice/038070-2024", kind: "gov" },
      { title: "Scottish Government — Water Industry Investment Group minutes, March 2026", url: "https://www.gov.scot/publications/water-industry-investment-group-minutes-march-2026/", kind: "gov" },
      { title: "Scottish Water — award-winning partnership pilot to deliver billions (Aug 2025)", url: "https://www.scottishwater.co.uk/About-Us/News-and-Views/2025/08/040825-Partnership-Pilot-to-Deliver-Investment", kind: "official" },
      { title: "Water Magazine — Scottish Water confirms companies (May 2026)", url: "https://www.watermagazine.co.uk/2026/05/12/scottish-water-confirms-companies-which-will-help-deliver-multi-billion-pound-transformation-of-water-and-waste-water-infrastructure/", kind: "other" },
      { title: "Scottish Construction Now — positive start to £500m urban investment programme", url: "https://www.scottishconstructionnow.com/articles/scottish-water-makes-positive-start-to-ps500m-urban-investment-programme", kind: "other" },
      { title: "AECOM — Caledonia Water Alliance", url: "https://aecom.com/projects/caledonia-water-alliance/", kind: "other" },
      { title: "Smart Water Magazine — £800m ceramic membrane framework to RSE", url: "https://smartwatermagazine.com/news/smart-water-magazine/scottish-water-awards-ps800-million-ceramic-membrane-framework-ross-shire", kind: "other" },
      { title: "The Water Report — WICS edges up to a CPI+2.5% price cap", url: "https://www.thewaterreport.co.uk/single-post/wics-edges-up-to-a-cpi-2-5-price-cap-in-its-2027-33-final-determination", kind: "other" },
      { title: "Scottish Water — digital contracts announcement (July 2026)", url: "https://www.scottishwater.co.uk/about-us/news-and-views/2026/07/200726-digital-contract-announcement", kind: "official" },
      { title: "New Civil Engineer — preferred enterprise partners named (Dec 2025)", url: "https://www.newcivilengineer.com/latest/scottish-water-names-preferred-enterprise-partners-for-major-infrastructure-overhaul-18-12-2025/", kind: "other" },
      { title: "Scottish Water — Annual Report 2025/26 announcement (Aug 2026)", url: "https://www.scottishwater.co.uk/about-us/news-and-views/2026/08/120826-scottish-water-annual-report", kind: "official" },
      { title: "Water Magazine — WICS flags slippage in Scottish Water investment (Nov 2026)", url: "https://www.watermagazine.co.uk/2026/11/05/wics-flags-slippage-in-scottish-water-investment-and-environmental-commitments/", kind: "other" }
    ]
  },

  /* ══════════════════════════ NATIONAL GRID (NGET) ══════════════════════════ */
  ng: {
    name: "National Grid",
    tab: "National Grid",
    title: "National Grid Electricity Transmission",
    sub: "The Great Grid Upgrade and the Great Grid Partnership delivering it",
    orgGroup: "National Grid",
    color: "#d28e05",
    mapBounds: [[50.6, -4.2], [56.2, 2.4]],

    facts: [
      { label: "RIIO-T3 period", value: "Apr 2026 – Mar 2031", c: [1] },
      { label: "NGET investment", value: "c. £31bn", note: "2026–31, after accepting Ofgem's determination; business plan asked for up to £35bn", c: [15, 2] },
      { label: "Great Grid Upgrade", value: "17 major projects", note: "ASTI projects awarded by Ofgem, Dec 2022", c: [3] },
      { label: "Great Grid Partnership", value: "7 partners", note: "9 ASTI projects at launch, 14 by Dec 2026 · £9bn framework", c: [4, 5, 20] },
      { label: "Electricity Transmission Partnership", value: "£8bn", note: "c. 130 substations + £1.2bn overhead lines", c: [7, 8] },
      { label: "Allowed return", value: "5.70% CoE", note: "real, at 55% gearing (Ofgem); National Grid quotes 6.12% at 60% gearing", c: [21, 2] }
    ],

    about: [
      { text: "National Grid Electricity Transmission (NGET) owns and maintains the high-voltage electricity transmission network in England and Wales. It is a regulated monopoly: Ofgem sets its revenues and investment through RIIO price controls. RIIO-T3 runs from 1 April 2026 to 31 March 2031; Ofgem's Final Determination was published on 4 December 2025.", c: [1, 9] },
      { text: "NGET's RIIO-T3 business plan proposed investing up to £35bn over 2026–31, around two and a half times RIIO-T2. Ofgem's Final Determination set a core baseline totex allowance of about £4.9bn (against £5.7bn submitted, 2023/24 prices) plus £325m of pre-construction funding; most major-project spend is funded through separate mechanisms.", c: [2, 10] },
      { text: "National Grid accepted the determination in full in March 2026 and did not appeal; its upgraded five-year framework plans at least £70bn of group investment, about £31bn of it in UK electricity transmission. Across all RIIO-3 networks Ofgem approved £28.1bn of upfront funding within a pipeline of around £90bn. The only appeals to the CMA came from gas distribution networks.", c: [15, 21, 22] },
      { text: "In 2025/26 National Grid invested £11.6bn across the group, of which £4.4bn was in UK electricity transmission (up 46%).", c: [23] }
    ],

    enterprise: {
      name: "The Great Grid Partnership (GGP)",
      model: "Enterprise model — collaborative long-term partnership",
      summary: "Launched in May 2024, the GGP is described by National Grid and its partners as a collaborative enterprise model: an initial seven supply-chain partners working with NGET to design, consent and build the first nine ASTI projects needed by the end of the decade. It sits within a £9bn supply-chain framework.",
      c: [4, 5],
      lots: [
        { role: "Design & consenting service partners", members: [
          { name: "AECOM Arup (JV)" }, { name: "WSP" } ] },
        { role: "Construction partners", members: [
          { name: "Laing O'Rourke" }, { name: "Morgan Sindall Infrastructure" }, { name: "Morrison Energy Services" },
          { name: "Murphy" }, { name: "Omexom / Taylor Woodrow (OTW)" } ] }
      ],
      features: [
        { text: "Scope: network design and construction work required by the end of the decade for nine onshore ASTI projects across England and Wales; five of the nine are Nationally Significant Infrastructure Projects needing DCOs.", c: [4, 5] },
        { text: "Design partners are responsible for planning, development consent (DCO) and design, working alongside the five construction partners from the outset.", c: [5] },
        { text: "Aim: pool resources and skills across partners to deliver faster and more efficiently, giving the supply chain long-term visibility to invest in capacity and skills.", c: [5, 6] },
        { text: "By 2025–26 National Grid reported that, with the GGP and its HVDC framework, the primary supply chain was contracted or under framework for all 17 ASTI projects.", c: [11], verify: true },
        { text: "Contract structure (per the tender and award notices): a main Enterprise Agreement governing NGET's and the partners' rights, with individual work packages called off under NEC4 contracts. Initial term eight years, extendable to twelve at NGET's option.", c: [17] },
        { text: "Commercial model: call-off packages are cost-reimbursable with a small base fee; a bespoke programme-level incentive shared by all Enterprise Partners is intended to be their principal source of profit.", c: [17] },
        { text: "Governance: National Grid's December 2026 GGP annual report says the model follows Project 13 principles, with two design partners and five construction partners working as one integrated organisation, common governance, assurance and commercial decision-making, and an 'Initial Enterprise Allowance' framework for cost assurance. Fourteen projects were then progressing under the single delivery model.", c: [20] }
      ],
      timeline: [
        { date: "Dec 2022", text: "Ofgem awards 17 ASTI projects to National Grid (basis of the Great Grid Upgrade).", c: [3] },
        { date: "May 2024", text: "Great Grid Partnership launched with seven partners.", c: [4] },
        { date: "Mar 2025", text: "£59bn HVDC supply-chain framework awarded: six cable and four converter suppliers.", c: [18, 19] },
        { date: "Jul 2025", text: "£8bn Electricity Transmission Partnership launched for c. 130 substations (initial £1.3bn allocated).", c: [7] },
        { date: "4 Dec 2025", text: "Ofgem RIIO-T3 Final Determination published.", c: [9] },
        { date: "Mar 2026", text: "National Grid accepts the RIIO-T3 determination; plans c. £31bn of UK transmission investment.", c: [15] },
        { date: "1 Apr 2026", text: "RIIO-T3 begins.", c: [1] },
        { date: "Jun 2026", text: "Next ETP phase: £1.2bn of overhead-line reconductoring awarded to five partners.", c: [8] },
        { date: "30 Oct 2026", text: "Sea Link granted development consent.", c: [12] },
        { date: "Dec 2026", text: "GGP annual report: fourteen projects under the integrated delivery model.", c: [20] }
      ],
      /* the nine GGP projects — `id` links to a mapped project */
      projects: {
        title: "The nine initial GGP projects",
        note: "As listed in trade-press coverage of the May 2024 launch. Tilbury to Grain and Tilbury to Kingsnorth count as one project; Pentir to Trawsfynydd counts as two. National Grid's December 2026 annual report says fourteen projects are now in the partnership — the five added are not named in the sources found. Allocation of partners to projects is not published.",
        c: [4, 16],
        rows: [
          { name: "Norwich to Tilbury (North)", id: "norwich-tilbury" },
          { name: "Norwich to Tilbury (South)", id: "norwich-tilbury" },
          { name: "North Humber to High Marnham", id: "north-humber-high-marnham" },
          { name: "Grimsby to Walpole", id: "grimsby-walpole" },
          { name: "Chesterfield to Willington" },
          { name: "Brinsworth to High Marnham" },
          { name: "Tilbury to Grain and Tilbury to Kingsnorth" },
          { name: "Pentir to Trawsfynydd (cable replacement)" },
          { name: "Pentir to Trawsfynydd (second circuit)" }
        ]
      }
    },

    programme: {
      title: "The Great Grid Upgrade",
      items: [
        { text: "National Grid's name for its programme of 17 major transmission projects — the ASTI (Accelerated Strategic Transmission Investment) projects awarded by Ofgem in December 2022 — described as the largest overhaul of the grid in generations.", c: [3] },
        { text: "Three broad categories: new offshore/marine links (e.g. Eastern Green Links, Sea Link), new onshore infrastructure (e.g. Norwich to Tilbury), and upgrades to existing infrastructure (e.g. Yorkshire GREEN, Bramford to Twinstead).", c: [3] },
        { text: "Delivery routes differ by project type: the GGP for nine onshore schemes; an HVDC supply-chain framework and joint ventures with SSEN Transmission / SP Energy Networks for the subsea links; individual contracts for schemes already in construction (e.g. Balfour Beatty on Bramford to Twinstead).", c: [11, 13], verify: true },
        { text: "The 17 are grouped into Wave 1 (the six most advanced, with the earliest delivery dates) and Wave 2 (eleven). Projects named in the sources found: Eastern Green Links 1–4, Sea Link, Norwich to Tilbury (North and South), Bramford to Twinstead, Yorkshire GREEN, North London Reinforcement, Tilbury to Grain, North Humber to High Marnham, Grimsby to Walpole, Chesterfield to Willington, Brinsworth to High Marnham and Pentir to Trawsfynydd. No single authoritative list of all 17 was found.", c: [3, 16], verify: true }
      ]
    },

    frameworks: [
      { name: "Electricity Transmission Partnership — substations (£8bn, July 2025)", partners: "Regional: Balfour Beatty (North East), Morgan Sindall Infrastructure (North West), Murphy (South West 1; London & South East), M Group Energy (South West 2), OTW (Central West). National: Linxon, Burns & McDonnell", text: "Regional delivery partners for construction and upgrade of around 130 substations through RIIO-T3; initial £1.3bn of projects allocated.", c: [7, 14] },
      { name: "Electricity Transmission Partnership — overhead lines (£1.2bn, June 2026)", partners: "Balfour Beatty, M Group, Morgan Sindall Infrastructure, Murphy, OTW", text: "Major reconductoring across more than 1,000 km of routes in England and Wales to increase overhead-line capacity.", c: [8] },
      { name: "HVDC supply-chain framework (£59bn, 2025)", partners: "Cables (£21.3bn): Hellenic & Jan De Nul consortium, LS Cable & System, NKT, Prysmian, Sumitomo Electric, Taihan. Converters (£24.6bn): GE Vernova, Hitachi Energy, Mitsubishi Electric, Siemens Energy. Converter civils: Balfour Beatty, BAM Nuttall, Galliford Try, Laing O'Rourke, Skanska, Taylor Woodrow. Onshore cable civils: Balfour Beatty, Murphy, VolkerFitzpatrick", text: "Five-year framework (extendable by three) for early projects including Eastern Green Link 4, Sea Link and LionLink. The civils lots, worth about £12bn, were awarded as the final stage.", c: [18, 19] }
    ],

    diagram: [
      { label: "Policy", link: "sets policy · decides DCOs", nodes: [{ name: "DESNZ", pub: true }, { name: "NESO", note: "system planning", pub: true }] },
      { label: "Regulators & consenting", link: "regulate · consent", nodes: [
        { name: "Ofgem", note: "RIIO-T3 · ASTI", pub: true },
        { name: "Planning Inspectorate", note: "examines DCOs", pub: true } ] },
      { label: "Client", link: "leads", nodes: [{ name: "National Grid Electricity Transmission", client: true }] },
      { label: "Great Grid Partnership", link: "9 ASTI projects at launch · 14 by Dec 2026", groups: [
        { title: "Design & consenting", nodes: [{ name: "AECOM Arup JV" }, { name: "WSP" }] },
        { title: "Construction", nodes: [{ name: "Laing O'Rourke" }, { name: "Morgan Sindall Infrastructure" }, { name: "Morrison Energy Services" }, { name: "Murphy" }, { name: "OTW" }] } ] },
      { label: "Other delivery routes", link: "substations · lines · subsea", groups: [
        { title: "Electricity Transmission Partnership", nodes: [{ name: "Balfour Beatty" }, { name: "Morgan Sindall Infrastructure" }, { name: "Murphy" }, { name: "M Group" }, { name: "OTW" }, { name: "Linxon" }, { name: "Burns & McDonnell" }] },
        { title: "Subsea link JVs / HVDC", nodes: [{ name: "SSEN Transmission (EGL2)" }, { name: "SP Energy Networks (EGL1)" }, { name: "HVDC framework suppliers" }] } ] }
    ],

    todo: [
      "A definitive list of all 17 Great Grid Upgrade projects, and the five projects added to the GGP since launch (nine → fourteen). National Grid's own pages block automated access, so these need checking by hand.",
      "The GGP incentive formula and KPIs — only the structure is public; the detail sits in the contract documents.",
      "NGET's total RIIO-T3 allowance including ASTI and uncertainty-mechanism funding (only baseline totex was confirmed).",
      "Add the missing GGP projects to the map (Chesterfield–Willington, Brinsworth–High Marnham, Tilbury–Grain/Kingsnorth, Pentir–Trawsfynydd) and EGL3/EGL4."
    ],

    refs: [
      { title: "Ofgem — RIIO-3 Final Determinations (decision page)", url: "https://www.ofgem.gov.uk/decision/riio-3-final-determinations-electricity-transmission-gas-distribution-and-gas-transmission-sectors", kind: "gov" },
      { title: "National Grid — response to Ofgem's RIIO-T3 Final Determination", url: "https://www.nationalgrid.com/ofgems-riio-t3-final-determination-published-national-grid-response", kind: "official" },
      { title: "National Grid — The Great Grid Upgrade", url: "https://www.nationalgrid.com/the-great-grid-upgrade", kind: "official" },
      { title: "National Grid — Great Grid Partnership launch (press release)", url: "https://www.nationalgrid.com/media-centre/press-releases/huge-boost-uk-supply-chain-national-grid-launches-great-grid-partnership-seven-new-industry", kind: "official" },
      { title: "AECOM — Great Grid Partnership: enabling the UK's energy transition", url: "https://aecom.com/projects/great-grid-partnership-enabling-the-uks-energy-transition/", kind: "other" },
      { title: "New Civil Engineer — how partnership and innovation are powering the Great Grid Upgrade (May 2025)", url: "https://www.newcivilengineer.com/in-depth/how-partnership-and-innovation-are-powering-the-great-grid-upgrade-30-05-2025/", kind: "other" },
      { title: "National Grid — £8bn Electricity Transmission Partnership launch", url: "https://www.nationalgrid.com/media-centre/press-releases/National-Grid-launches-Partnership-to-help-power-Britain-clean-energy-future", kind: "official" },
      { title: "New Civil Engineer — firms appointed to next phase of the ETP (June 2026)", url: "https://www.newcivilengineer.com/latest/firms-appointed-to-next-phase-of-national-grids-electricity-transmission-partnership-26-06-2026/", kind: "other" },
      { title: "Ofgem — RIIO-3 Final Determinations: NGET annex (PDF)", url: "https://www.ofgem.gov.uk/sites/default/files/2025-12/RIIO-3-Final-Determinations-NGET.pdf", kind: "gov" },
      { title: "Ofgem — NGET annex (baseline totex tables)", url: "https://www.ofgem.gov.uk/sites/default/files/2025-12/RIIO-3-Final-Determinations-NGET.pdf", kind: "gov" },
      { title: "National Grid — Great Grid Partnership", url: "https://www.nationalgrid.com/responsibility/great-grid-partnership", kind: "official" },
      { title: "GOV.UK — Sea Link development consent decision", url: "https://www.gov.uk/government/news/sea-link-development-consent-decision-announced", kind: "gov" },
      { title: "Construction Index — Balfour Beatty lands £363m National Grid contract", url: "https://www.theconstructionindex.co.uk/news/view/balfour-beatty-lands-363m-national-grid-contract", kind: "other" },
      { title: "Balfour Beatty — appointed to National Grid's £8bn ETP", url: "https://www.balfourbeatty.com/media-centre/latest/balfour-beatty-appointed-to-national-grid-s-8-billion-electricity-transmission-partnership/", kind: "other" },
      { title: "National Grid — upgraded 5-year framework and RIIO-T3 acceptance (RNS, Mar 2026)", url: "https://www.investegate.co.uk/announcement/rns/national-grid--ng./upgraded-5-year-framework-and-riio-t3-acceptance/9452346", kind: "official" },
      { title: "Construction Wave — firms hired for major grid upgrade (lists the nine projects, May 2024)", url: "https://constructionwave.co.uk/2024/05/01/laing-orourke-and-morgan-sindall-among-firms-hired-for-major-grid-upgrade/", kind: "other" },
      { title: "Find a Tender — The Great Grid Upgrade Partnership notice (015304-2023)", url: "https://www.find-tender.service.gov.uk/Notice/015304-2023", kind: "gov" },
      { title: "National Grid — HVDC supply chain framework contracts awarded", url: "https://www.nationalgrid.com/media-centre/press-releases/national-grid-awards-hvdc-supply-chain-framework-contracts", kind: "official" },
      { title: "Construction Enquirer — key suppliers named for £59bn HVDC deal (Mar 2025)", url: "https://www.constructionenquirer.com/2025/03/17/national-grid-names-key-suppliers-for-59bn-hvdc-deal", kind: "other" },
      { title: "National Grid — Great Grid Partnership annual report (Dec 2026)", url: "https://www.nationalgrid.com/document/603906/download", kind: "official" },
      { title: "Ofgem — RIIO-3 Final Determination investor call transcript", url: "https://www.ofgem.gov.uk/sites/default/files/2025-12/RIIO-3%20Investor%20Call%20%E2%80%93%20Final%20Determination%20transcript.pdf", kind: "gov" },
      { title: "Ofgem — £28bn investment press release (RIIO-3)", url: "https://www.ofgem.gov.uk/press-release/ofgem-unlocks-ps28-billion-investment-maintain-safe-secure-and-resilient-energy-grid-and-upgrade-and-expand-capacity-meet-growing-demands", kind: "gov" },
      { title: "National Grid — Annual Report and Accounts 2025/26", url: "https://www.nationalgrid.com/sites/default/files/documents/2026-06/National%20Grid%20Annual%20Report%20and%20Accounts%202025-26.pdf", kind: "official" }
    ]
  }
};
