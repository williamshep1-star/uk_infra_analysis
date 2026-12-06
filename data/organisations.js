/*
 * Key organisations in UK infrastructure — OUTLINE / SKETCH.
 *
 * Fields:
 *   name      display name
 *   group     (optional) name in ORG_GROUPS — links the org to dashboard projects
 *             and enables "Show on map"
 *   category  key into ORG_CATEGORIES
 *   role      one-line description of what they do
 *   sectors   array of INFRA_TYPES keys they're most active in
 *   size      headline size (revenue / budget / RAB / headcount) — "TBC" until researched
 *   pipeline  order book / forward pipeline / key upcoming work — "TBC" until researched
 *   short     (optional) short label for the diagram
 *   url       official site
 *
 * Values marked TBC are deliberately left blank in this sketch — capture from
 * annual reports / GOV.UK and cite each figure when researching.
 */

window.ORG_CATEGORIES = {
  gov:        { label: "Government & policy",           desc: "Departments and central bodies that set strategy, fund and approve infrastructure." },
  regulator:  { label: "Regulators & consenting",       desc: "Economic, environmental and planning regulators." },
  delivery:   { label: "Public delivery bodies",        desc: "Publicly owned bodies that own, procure or deliver infrastructure." },
  owner:      { label: "Asset owners & utilities",      desc: "Private / regulated owners and operators of networks and assets." },
  contractor: { label: "Tier 1 contractors",            desc: "Main contractors delivering construction programmes." },
  consultant: { label: "Engineering & design consultancies", desc: "Design, engineering, project and programme management firms." }
};

window.ORGANISATIONS = [
  /* ── Government & policy ── */
  { name: "HM Treasury", category: "gov", role: "Sets fiscal rules and spending envelopes; owns infrastructure investment policy (with NISTA).", sectors: [], size: "TBC", pipeline: "Spending Review settlements", url: "https://www.gov.uk/government/organisations/hm-treasury" },
  { name: "NISTA (National Infrastructure and Service Transformation Authority)", short: "NISTA", group: "NISTA", category: "gov", role: "Formed 2025 from the National Infrastructure Commission and Infrastructure and Projects Authority; leads the 10-year infrastructure strategy, pipeline and major projects assurance.", sectors: [], size: "TBC", pipeline: "Publishes the infrastructure pipeline and Government Major Projects Portfolio", url: "https://www.gov.uk/government/organisations/national-infrastructure-and-service-transformation-authority" },
  { name: "Department for Transport", short: "DfT", group: "Department for Transport", category: "gov", role: "Sponsors rail, road, aviation and maritime policy and funding (HS2, Network Rail, National Highways).", sectors: ["rail", "road", "aviation"], size: "TBC", pipeline: "RIS3 (2026–31), Control Period 7 rail funding, HS2", url: "https://www.gov.uk/government/organisations/department-for-transport" },
  { name: "DESNZ (Department for Energy Security and Net Zero)", short: "DESNZ", group: "DESNZ", category: "gov", role: "Energy policy, Clean Power 2030, nuclear, CCUS and network policy; decides energy DCOs.", sectors: ["energy", "ccus"], size: "TBC", pipeline: "Clean Power 2030, Sizewell C, SMRs, CCUS clusters", url: "https://www.gov.uk/government/organisations/department-for-energy-security-and-net-zero" },
  { name: "DEFRA", category: "gov", role: "Water and flood policy; sponsors the Environment Agency; leading water sector reform.", sectors: ["water", "flood"], size: "TBC", pipeline: "Water reform following the Independent Water Commission", url: "https://www.gov.uk/government/organisations/department-for-environment-food-rural-affairs" },
  { name: "Devolved governments (Scotland, Wales, NI)", short: "Devolved govts", group: "Transport Scotland", category: "gov", role: "Devolved responsibility for many transport, water and planning matters (e.g. Transport Scotland, Welsh Government, DfI NI).", sectors: ["rail", "road", "water"], size: "TBC", pipeline: "TBC", url: "https://www.transport.gov.scot/" },

  /* ── Regulators & consenting ── */
  { name: "Ofgem", group: "Ofgem", category: "regulator", role: "GB energy regulator — sets network price controls (RIIO-3), approves major transmission investment.", sectors: ["energy"], size: "TBC", pipeline: "RIIO-3 (2026–2031)", url: "https://www.ofgem.gov.uk/" },
  { name: "Ofwat", group: "Ofwat", category: "regulator", role: "Economic regulator of water in England & Wales (being replaced by a new single water regulator under reform plans — verify timing).", sectors: ["water"], size: "TBC", pipeline: "PR24 / AMP8 (2025–2030)", url: "https://www.ofwat.gov.uk/" },
  { name: "Office of Rail and Road (ORR)", short: "ORR", category: "regulator", role: "Economic and safety regulator for rail; monitors National Highways.", sectors: ["rail", "road"], size: "TBC", pipeline: "TBC", url: "https://www.orr.gov.uk/" },
  { name: "WICS (Water Industry Commission for Scotland)", short: "WICS", category: "regulator", role: "Economic regulator for Scottish Water.", sectors: ["water"], size: "TBC", pipeline: "Strategic Review of Charges 2027–33", url: "https://www.wics.scot/" },
  { name: "Environment Agency", short: "Env. Agency", group: "Environment Agency", category: "regulator", role: "Environmental regulator in England and lead delivery body for flood and coastal risk management.", sectors: ["flood", "water"], size: "TBC", pipeline: "Flood & coastal investment programme (TBC)", url: "https://www.gov.uk/government/organisations/environment-agency" },
  { name: "Planning Inspectorate", short: "Planning Insp.", group: "Planning Inspectorate", category: "regulator", role: "Examines Nationally Significant Infrastructure Project (DCO) applications.", sectors: [], size: "TBC", pipeline: "Live NSIP casework", url: "https://www.gov.uk/government/organisations/planning-inspectorate" },

  /* ── Public delivery bodies ── */
  { name: "Network Rail", group: "Network Rail", category: "delivery", role: "Owns and operates Britain's rail infrastructure; to be absorbed into Great British Railways.", sectors: ["rail"], size: "TBC", pipeline: "Control Period 7 (2024–29)", url: "https://www.networkrail.co.uk/" },
  { name: "National Highways", group: "National Highways", category: "delivery", role: "Operates and improves England's strategic road network.", sectors: ["road"], size: "TBC", pipeline: "RIS3 (2026–31), Lower Thames Crossing", url: "https://nationalhighways.co.uk/" },
  { name: "HS2 Ltd", group: "HS2 Ltd", category: "delivery", role: "Builds High Speed 2 Phase One.", sectors: ["rail"], size: "TBC", pipeline: "Phase One completion (schedule being reset)", url: "https://www.hs2.org.uk/" },
  { name: "Scottish Water", group: "Scottish Water", category: "delivery", role: "Publicly owned water and wastewater utility for Scotland.", sectors: ["water"], size: "TBC", pipeline: "£13.4bn 2027–33 business plan", url: "https://www.scottishwater.co.uk/" },
  { name: "Great British Energy / GBE-Nuclear", short: "GB Energy", group: "Great British Energy", category: "delivery", role: "Publicly owned energy investment company; GBE-Nuclear leads new nuclear (e.g. Wylfa SMRs).", sectors: ["energy"], size: "TBC", pipeline: "TBC", url: "https://www.gov.uk/government/organisations/great-british-energy" },
  { name: "NESO (National Energy System Operator)", short: "NESO", category: "delivery", role: "Publicly owned system operator; whole-system and spatial energy planning, grid connections reform.", sectors: ["energy"], size: "TBC", pipeline: "Strategic Spatial Energy Plan (TBC)", url: "https://www.neso.energy/" },
  { name: "National Wealth Fund", short: "Nat. Wealth Fund", category: "delivery", role: "Government-owned investment bank co-financing infrastructure and clean energy.", sectors: ["energy", "ccus"], size: "TBC", pipeline: "TBC", url: "https://www.nationalwealthfund.org.uk/" },

  /* ── Asset owners & utilities ── */
  { name: "National Grid", group: "National Grid", category: "owner", role: "Owns electricity transmission in England & Wales; delivering the Great Grid Upgrade.", sectors: ["energy"], size: "TBC", pipeline: "Great Grid Upgrade (17 major projects), RIIO-3", url: "https://www.nationalgrid.com/" },
  { name: "SSE / SSEN Transmission", short: "SSE / SSEN", group: "SSE / SSEN", category: "owner", role: "Transmission owner in north of Scotland; SSE Renewables develops wind and hydro.", sectors: ["energy"], size: "TBC", pipeline: "TBC", url: "https://www.sse.com/" },
  { name: "EDF", group: "EDF", category: "owner", role: "Operates UK nuclear fleet; building Hinkley Point C; shareholder in Sizewell C.", sectors: ["energy"], size: "TBC", pipeline: "HPC, Sizewell C", url: "https://www.edfenergy.com/" },
  { name: "Thames Water", group: "Thames Water", category: "owner", role: "Largest water company in England; financial distress and possible special administration (TO RESEARCH).", sectors: ["water"], size: "TBC", pipeline: "AMP8 programme, SESRO", url: "https://www.thameswater.co.uk/" },
  { name: "Anglian Water", group: "Anglian Water", category: "owner", role: "Water company for the East of England; @one Alliance; promoting new reservoirs.", sectors: ["water"], size: "TBC", pipeline: "Fens & Lincolnshire reservoirs, AMP8", url: "https://www.anglianwater.co.uk/" },

  /* ── Tier 1 contractors ── */
  { name: "Balfour Beatty", group: "Balfour Beatty", category: "contractor", role: "UK's largest listed contractor; strong in power transmission, rail, roads and HS2.", sectors: ["energy", "rail", "road"], size: "TBC", pipeline: "TBC (order book)", url: "https://www.balfourbeatty.com/" },
  { name: "Kier", group: "Kier", category: "contractor", role: "Infrastructure and construction services; HS2 (EKFB), roads and water frameworks.", sectors: ["road", "rail", "water"], size: "TBC", pipeline: "TBC", url: "https://www.kier.co.uk/" },
  { name: "Morgan Sindall", group: "Morgan Sindall", category: "contractor", role: "Infrastructure division active in rail, highways, water and nuclear.", sectors: ["rail", "water"], size: "TBC", pipeline: "TBC", url: "https://www.morgansindall.com/" },
  { name: "Costain", group: "Costain", category: "contractor", role: "Engineering-led contractor in transport, water and energy.", sectors: ["rail", "road", "water"], size: "TBC", pipeline: "TBC", url: "https://www.costain.com/" },
  { name: "Galliford Try", group: "Galliford Try", category: "contractor", role: "Building and infrastructure contractor with large water frameworks.", sectors: ["water", "road"], size: "TBC", pipeline: "TBC", url: "https://www.gallifordtry.co.uk/" },
  { name: "Laing O'Rourke", group: "Laing O'Rourke", category: "contractor", role: "Privately owned engineering contractor; HPC (Bylor), EWR Alliance, hospitals.", sectors: ["energy", "rail", "health"], size: "TBC", pipeline: "TBC", url: "https://www.laingorourke.com/" },
  { name: "Skanska UK", group: "Skanska", category: "contractor", role: "UK arm of Swedish group; HS2 (SCS JV), Lower Thames Crossing.", sectors: ["rail", "road"], size: "TBC", pipeline: "TBC", url: "https://www.skanska.co.uk/" },
  { name: "BAM", group: "BAM", category: "contractor", role: "Dutch-owned contractor; BAM Nuttall civils in UK (tunnels, flood defence).", sectors: ["water", "flood", "rail"], size: "TBC", pipeline: "TBC", url: "https://www.bam.com/en" },
  { name: "VINCI", group: "VINCI", category: "contractor", role: "French group; HS2 (BBV), Tideway, airports (Gatwick owner).", sectors: ["rail", "water", "aviation"], size: "TBC", pipeline: "TBC", url: "https://www.vinci.com/" },
  { name: "Ferrovial", group: "Ferrovial", category: "contractor", role: "Spanish group; HS2 (EKFB), Silvertown, Tideway.", sectors: ["rail", "road", "water"], size: "TBC", pipeline: "TBC", url: "https://www.ferrovial.com/en/" },
  { name: "Murphy", group: "Murphy", category: "contractor", role: "Family-owned civils contractor; tunnelling, power and rail (LTC, LPT2).", sectors: ["energy", "road"], size: "TBC", pipeline: "TBC", url: "https://www.murphygroup.com/" },
  { name: "Mace", group: "Mace", category: "contractor", role: "Construction and consultancy; HS2 Euston (Mace Dragados).", sectors: ["rail"], size: "TBC", pipeline: "TBC", url: "https://www.macegroup.com/" },
  { name: "Amey", group: "Amey", category: "contractor", role: "Infrastructure services — rail, highways, utilities maintenance.", sectors: ["rail", "road"], size: "TBC", pipeline: "TBC", url: "https://www.amey.co.uk/" },
  { name: "Sir Robert McAlpine", short: "McAlpine", group: "Sir Robert McAlpine", category: "contractor", role: "Privately owned contractor; HS2 (Align JV).", sectors: ["rail"], size: "TBC", pipeline: "TBC", url: "https://www.srm.com/" },

  /* ── Consultancies ── */
  { name: "AtkinsRéalis", group: "Atkins", category: "consultant", role: "Engineering, design and nuclear services.", sectors: ["rail", "road", "energy"], size: "TBC", pipeline: "TBC", url: "https://www.atkinsrealis.com/" },
  { name: "Arup", group: "Arup", category: "consultant", role: "Employee-owned engineering and design consultancy.", sectors: [], size: "TBC", pipeline: "TBC", url: "https://www.arup.com/" },
  { name: "AECOM", group: "AECOM", category: "consultant", role: "Design, engineering and programme management.", sectors: ["energy", "rail"], size: "TBC", pipeline: "TBC", url: "https://aecom.com/" },
  { name: "Jacobs", group: "Jacobs", category: "consultant", role: "Engineering and programme management.", sectors: ["road", "water"], size: "TBC", pipeline: "TBC", url: "https://www.jacobs.com/" },
  { name: "Mott MacDonald", group: "Mott MacDonald", category: "consultant", role: "Employee-owned engineering consultancy.", sectors: ["flood", "rail"], size: "TBC", pipeline: "TBC", url: "https://www.mottmac.com/" },
  { name: "WSP", group: "WSP", category: "consultant", role: "Engineering and environmental consultancy.", sectors: [], size: "TBC", pipeline: "TBC", url: "https://www.wsp.com/en-gb" },
  { name: "Stantec", group: "Stantec", category: "consultant", role: "Design and engineering; Scottish Water enterprise primary designer.", sectors: ["water"], size: "TBC", pipeline: "TBC", url: "https://www.stantec.com/" }
];

/*
 * Structural relationships for the organisation diagram (by organisation `name`).
 * type: "sponsors" (department / owner → body), "regulates" (economic or
 * environmental regulator → regulated body), "consents" (planning / consenting).
 * "Shared project" links between clients and suppliers are NOT listed here —
 * they are derived automatically from the projects on the map.
 */
window.ORG_RELATIONS = [
  { from: "HM Treasury", to: "NISTA (National Infrastructure and Service Transformation Authority)", type: "sponsors" },
  { from: "HM Treasury", to: "National Wealth Fund", type: "sponsors" },
  { from: "Department for Transport", to: "Network Rail", type: "sponsors" },
  { from: "Department for Transport", to: "National Highways", type: "sponsors" },
  { from: "Department for Transport", to: "HS2 Ltd", type: "sponsors" },
  { from: "DESNZ (Department for Energy Security and Net Zero)", to: "Great British Energy / GBE-Nuclear", type: "sponsors" },
  { from: "DESNZ (Department for Energy Security and Net Zero)", to: "NESO (National Energy System Operator)", type: "sponsors" },
  { from: "DEFRA", to: "Environment Agency", type: "sponsors" },
  { from: "Devolved governments (Scotland, Wales, NI)", to: "Scottish Water", type: "sponsors" },
  { from: "Ofgem", to: "National Grid", type: "regulates" },
  { from: "Ofgem", to: "SSE / SSEN Transmission", type: "regulates" },
  { from: "Ofgem", to: "NESO (National Energy System Operator)", type: "regulates" },
  { from: "Ofwat", to: "Thames Water", type: "regulates" },
  { from: "Ofwat", to: "Anglian Water", type: "regulates" },
  { from: "Environment Agency", to: "Thames Water", type: "regulates" },
  { from: "Environment Agency", to: "Anglian Water", type: "regulates" },
  { from: "WICS (Water Industry Commission for Scotland)", to: "Scottish Water", type: "regulates" },
  { from: "Office of Rail and Road (ORR)", to: "Network Rail", type: "regulates" },
  { from: "Office of Rail and Road (ORR)", to: "National Highways", type: "regulates" },
  { from: "Planning Inspectorate", to: "National Grid", type: "consents" },
  { from: "Planning Inspectorate", to: "National Highways", type: "consents" }
];
