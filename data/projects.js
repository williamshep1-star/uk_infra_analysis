/*
 * UK major infrastructure projects — curated dataset.
 *
 * Schema (one object per project):
 *   id         unique slug
 *   name       display name
 *   type       key into INFRA_TYPES
 *   status     "completed" | "ongoing" | "planned" | "cancelled"
 *   region     nation / region label
 *   start,end  years used by the timeline filter (null = not yet fixed)
 *   approx     true if start/end are indicative rather than confirmed
 *   dates      human-readable date summary (shown in the detail panel)
 *   cost       headline cost / budget text
 *   summary    one-paragraph description
 *   provides   what the project delivers (bullet list)
 *   involved   [{name, role}] — sponsors, owners, contractors, partners
 *   point      [lat, lng] for the marker
 *   paths      optional array of polylines [[lat,lng],...] for linear schemes
 *   programme  optional programme / portfolio label (e.g. "Great Grid Upgrade")
 *   refs       [{title, url, kind}] — kind: "official" | "gov" | "wiki" | "other"
 *
 * Every figure shown in the UI should be traceable to one of the project's refs.
 * Statuses/dates move — always check the linked source before relying on them.
 */

window.DATA_REVIEWED = "December 2026";

window.INFRA_TYPES = {
  rail:     { label: "Rail & transit",     short: "R", color: "#338ced" },
  road:     { label: "Roads & crossings",  short: "H", color: "#e76624" },
  water:    { label: "Water",              short: "W", color: "#00a888" },
  energy:   { label: "Energy & grid",      short: "E", color: "#d28e05" },
  health:   { label: "Health",             short: "+", color: "#e24d8b" },
  flood:    { label: "Flood defence",      short: "F", color: "#0aac23" },
  aviation: { label: "Aviation",           short: "A", color: "#9887ef" },
  ccus:     { label: "Carbon capture",     short: "C", color: "#eb6263" }
};

window.PROJECTS = [
  /* ───────────────────────────── RAIL ───────────────────────────── */
  {
    id: "hs2-phase1",
    name: "HS2 Phase One (London – Birmingham)",
    type: "rail", status: "ongoing", region: "England — London, South East, Midlands",
    start: 2020, end: 2039, approx: true,
    dates: "Main civils construction began Sept 2020. Original opening window 2029–2033. The reset of 19 May 2026 moved first passenger services to 2036–2039, with the full scheme to Handsacre Junction in 2040–2043.",
    cost: "£87.7bn–£102.7bn (May 2026 reset); HS2 Ltd target £93.2bn",
    summary: "New high-speed railway between London Euston and Birmingham Curzon Street, with major interchange stations at Old Oak Common (west London) and near Birmingham Airport. Phase 2 north of Birmingham was cancelled in October 2023.",
    provides: [
      "c.225 km (140 mi) of new high-speed line",
      "New stations: Euston (rebuild), Old Oak Common, Birmingham Interchange, Birmingham Curzon Street",
      "Released capacity on the West Coast Main Line for freight and local services"
    ],
    involved: [
      { name: "HS2 Ltd", role: "Delivery body (DfT-owned)" },
      { name: "Department for Transport", role: "Sponsor / funder" },
      { name: "Skanska Costain STRABAG JV", role: "Main works — London tunnels" },
      { name: "Align JV (Bouygues, VolkerFitzpatrick, Sir Robert McAlpine)", role: "Main works — Chiltern tunnel" },
      { name: "EKFB (Eiffage, Kier, Ferrovial, BAM Nuttall)", role: "Main works — central section" },
      { name: "Balfour Beatty VINCI", role: "Main works — West Midlands" },
      { name: "Hitachi Rail / Alstom JV", role: "Rolling stock" }
    ],
    point: [52.07, -1.18],
    paths: [[
      [51.5282, -0.1337], [51.5255, -0.2487], [51.565, -0.42], [51.58, -0.50], [51.68, -0.62],
      [51.76, -0.74], [51.83, -0.83], [51.93, -1.00], [52.03, -1.15], [52.25, -1.38],
      [52.36, -1.55], [52.452, -1.722], [52.505, -1.78], [52.4818, -1.8879]
    ], [
      [52.505, -1.78], [52.62, -1.80], [52.73, -1.83]
    ]],
    refs: [
      { title: "HS2 six-monthly report to Parliament, May 2026", url: "https://data.parliament.uk/DepositedPapers/Files/DEP2026-0345/HS2_Parliamentary_Report_May_2026.pdf", kind: "gov" },
      { title: "HS2 Ltd — official site", url: "https://www.hs2.org.uk/", kind: "official" },
      { title: "High Speed Two Ltd — GOV.UK", url: "https://www.gov.uk/government/organisations/high-speed-two-limited", kind: "gov" },
      { title: "High Speed 2 — Wikipedia", url: "https://en.wikipedia.org/wiki/High_Speed_2", kind: "wiki" }
    ]
  },
  {
    id: "elizabeth-line",
    name: "Elizabeth line (Crossrail)",
    type: "rail", status: "completed", region: "England — London & South East",
    start: 2009, end: 2022,
    dates: "Construction began 2009. Central section opened 24 May 2022; full through-services from May 2023.",
    cost: "c. £19bn",
    summary: "East–west railway under central London linking Reading and Heathrow in the west with Shenfield and Abbey Wood in the east via 21 km of twin-bore tunnels.",
    provides: [
      "Around 118 km (73 mi) route; 42 km of new tunnels",
      "10 new stations, incl. Paddington, Bond Street, Tottenham Court Road, Farringdon, Liverpool Street, Canary Wharf",
      "Roughly 10% increase in central London rail capacity"
    ],
    involved: [
      { name: "Crossrail Ltd / Transport for London", role: "Delivery & owner" },
      { name: "Department for Transport", role: "Joint sponsor" },
      { name: "Network Rail", role: "Surface works on existing lines" },
      { name: "Bombardier (now Alstom)", role: "Class 345 trains" },
      { name: "MTR Elizabeth line", role: "Operator" }
    ],
    point: [51.5178, -0.0823],
    paths: [[
      [51.4588, -0.9718], [51.5187, -0.7227], [51.5118, -0.5913], [51.503, -0.4207], [51.5149, -0.3017],
      [51.5154, -0.1755], [51.514, -0.149], [51.5163, -0.1305], [51.5203, -0.1053], [51.5178, -0.0823],
      [51.5195, -0.0597], [51.5416, -0.0034], [51.559, 0.0687], [51.5751, 0.1832], [51.6308, 0.3299]
    ], [
      [51.5195, -0.0597], [51.5059, -0.0182], [51.5096, 0.0258], [51.4916, 0.0716], [51.4910, 0.1214]
    ], [
      [51.503, -0.4207], [51.471, -0.4545]
    ]],
    refs: [
      { title: "Elizabeth line — Wikipedia", url: "https://en.wikipedia.org/wiki/Elizabeth_line", kind: "wiki" },
      { title: "Crossrail (project) — Wikipedia", url: "https://en.wikipedia.org/wiki/Crossrail", kind: "wiki" },
      { title: "TfL — Elizabeth line", url: "https://tfl.gov.uk/modes/elizabeth-line/", kind: "official" }
    ]
  },
  {
    id: "tru",
    name: "Transpennine Route Upgrade",
    type: "rail", status: "ongoing", region: "England — North West & Yorkshire",
    start: 2020, end: 2041, approx: true,
    dates: "Major works under way since early 2020s; full completion forecast in the mid-2030s to early 2040s.",
    cost: "c. £9–11bn",
    summary: "Upgrade of the main rail route between Manchester, Huddersfield, Leeds and York: full electrification, digital signalling and extra tracks to cut journey times and increase capacity across the Pennines.",
    provides: [
      "Electrification of Manchester – York via Huddersfield and Leeds",
      "Additional tracks and rebuilt stations (e.g. Huddersfield)",
      "Faster, more frequent and more reliable trans-Pennine services"
    ],
    involved: [
      { name: "Network Rail", role: "Client / delivery" },
      { name: "Department for Transport", role: "Sponsor / funder" },
      { name: "Industry delivery alliances", role: "Design & construction (see source)" }
    ],
    point: [53.6485, -1.7845],
    paths: [[
      [53.4875, -2.2425], [53.484, -2.0625], [53.6485, -1.7845], [53.6914, -1.6336], [53.7955, -1.5476],
      [53.7965, -1.3828], [53.826, -1.227], [53.958, -1.093]
    ]],
    refs: [
      { title: "Transpennine Route Upgrade — Wikipedia", url: "https://en.wikipedia.org/wiki/Transpennine_Route_Upgrade", kind: "wiki" }
    ]
  },
  {
    id: "east-west-rail",
    name: "East West Rail (Oxford – Cambridge)",
    type: "rail", status: "ongoing", region: "England — East & South East",
    start: 2016, end: null, approx: true,
    dates: "Oxford – Bicester upgraded 2016. Bicester – Bletchley rebuild (Connection Stage 1) completed mid-2020s with Oxford – Milton Keynes services to follow. Bedford – Cambridge new line in development (planning consent still required).",
    cost: "Varies by stage — see sources",
    summary: "Restores a direct rail link between Oxford, Milton Keynes, Bedford and Cambridge, partly reopening the former 'Varsity Line' and building a new section between Bedford and Cambridge.",
    provides: [
      "Direct services Oxford – Bicester – Milton Keynes (first stage)",
      "Later extension to Bedford and a new line to Cambridge",
      "New stations incl. Winslow and Cambourne (proposed)"
    ],
    involved: [
      { name: "East West Railway Company", role: "Promoter (DfT-owned)" },
      { name: "Network Rail", role: "Infrastructure owner" },
      { name: "EWR Alliance (Network Rail, Atkins, Laing O'Rourke, VolkerRail)", role: "Connection Stage 1 delivery" },
      { name: "Department for Transport", role: "Sponsor / funder" }
    ],
    point: [51.94, -0.88],
    paths: [[
      [51.7535, -1.2701], [51.8935, -1.1488], [51.94, -0.88], [51.9953, -0.7364]
    ], [
      [51.9953, -0.7364], [52.1362, -0.4793], [52.17, -0.29], [52.22, -0.06], [52.1943, 0.1375]
    ]],
    refs: [
      { title: "East West Rail — official site", url: "https://eastwestrail.co.uk/", kind: "official" },
      { title: "East West Rail — Wikipedia", url: "https://en.wikipedia.org/wiki/East_West_Rail", kind: "wiki" }
    ]
  },
  {
    id: "npr",
    name: "Northern Powerhouse Rail",
    type: "rail", status: "planned", region: "England — North",
    start: 2030, end: null, approx: true,
    dates: "In development. Scope set by the 2021 Integrated Rail Plan and subsequent government announcements; phased delivery expected from the 2030s.",
    cost: "To be confirmed",
    summary: "Programme of new and upgraded lines to improve east–west rail links across the North of England, centred on Liverpool, Manchester, Bradford and Leeds.",
    provides: [
      "Faster, more frequent services between northern cities",
      "New line options between Liverpool and Manchester",
      "Capacity for freight and regional growth"
    ],
    involved: [
      { name: "Transport for the North", role: "Statutory sub-national transport body / co-client" },
      { name: "Department for Transport", role: "Sponsor / funder" },
      { name: "Network Rail", role: "Development & delivery" }
    ],
    point: [53.60, -2.10],
    paths: [[
      [53.4075, -2.9779], [53.392, -2.58], [53.4774, -2.2309], [53.7915, -1.7495], [53.7955, -1.5476]
    ]],
    refs: [
      { title: "Northern Powerhouse Rail — Wikipedia", url: "https://en.wikipedia.org/wiki/Northern_Powerhouse_Rail", kind: "wiki" },
      { title: "Transport for the North", url: "https://transportforthenorth.com/", kind: "official" }
    ]
  },
  {
    id: "gwml-electrification",
    name: "Great Western Main Line electrification",
    type: "rail", status: "completed", region: "England & Wales — South West, South Wales",
    start: 2010, end: 2020,
    dates: "Programme announced 2009–10; electrification to Cardiff completed January 2020 (several sections deferred).",
    cost: "c. £2.8bn+ for electrification (well above original estimate)",
    summary: "Modernisation of the Great Western Main Line including overhead electrification from London to Bristol Parkway and Cardiff, plus new Intercity Express Trains.",
    provides: [
      "Electrified railway London Paddington – Reading – Swindon – Bristol Parkway – Cardiff",
      "New bi-mode/electric Intercity Express Trains",
      "Reduced journey times and emissions"
    ],
    involved: [
      { name: "Network Rail", role: "Infrastructure delivery" },
      { name: "Department for Transport", role: "Sponsor" },
      { name: "Hitachi Rail", role: "Intercity Express Programme trains" }
    ],
    point: [51.5655, -1.7855],
    paths: [[
      [51.5154, -0.1755], [51.4588, -0.9718], [51.6113, -1.2433], [51.5655, -1.7855], [51.5136, -2.5422],
      [51.5885, -3.0003], [51.4752, -3.1791]
    ]],
    refs: [
      { title: "21st-century modernisation of the Great Western Main Line — Wikipedia", url: "https://en.wikipedia.org/wiki/21st-century_modernisation_of_the_Great_Western_Main_Line", kind: "wiki" },
      { title: "Great Western Main Line — Wikipedia", url: "https://en.wikipedia.org/wiki/Great_Western_Main_Line", kind: "wiki" }
    ]
  },
  {
    id: "thameslink",
    name: "Thameslink Programme",
    type: "rail", status: "completed", region: "England — London & South East",
    start: 2009, end: 2018,
    dates: "Works 2009–2018 including full London Bridge rebuild; timetable expansion completed by 2020.",
    cost: "c. £7bn",
    summary: "Major upgrade of the north–south Thameslink route through central London, including rebuilt London Bridge and Blackfriars stations and new Class 700 trains.",
    provides: [
      "Up to 24 trains per hour through the central London core",
      "Rebuilt London Bridge station and new Blackfriars station across the Thames",
      "Fleet of new Class 700 trains"
    ],
    involved: [
      { name: "Network Rail", role: "Infrastructure delivery" },
      { name: "Department for Transport", role: "Sponsor" },
      { name: "Siemens Mobility", role: "Class 700 trains" },
      { name: "Costain", role: "London Bridge station works" }
    ],
    point: [51.5045, -0.0865],
    paths: [[
      [52.1362, -0.4793], [51.882, -0.414], [51.5308, -0.1260], [51.5115, -0.1033], [51.5045, -0.0865],
      [51.3753, -0.0928], [51.1565, -0.1610], [50.8291, -0.1411]
    ]],
    refs: [
      { title: "Thameslink Programme — Wikipedia", url: "https://en.wikipedia.org/wiki/Thameslink_Programme", kind: "wiki" }
    ]
  },
  {
    id: "edinburgh-trams-newhaven",
    name: "Edinburgh Trams to Newhaven",
    type: "rail", status: "completed", region: "Scotland — Edinburgh",
    start: 2019, end: 2023,
    dates: "Construction from late 2019; opened to passengers 7 June 2023.",
    cost: "c. £207m",
    summary: "4.7 km extension of the Edinburgh tram line from York Place along Leith Walk to Newhaven, serving Leith and Ocean Terminal.",
    provides: ["4.7 km (2.9 mi) of new tramway", "8 new stops serving Leith and Newhaven"],
    involved: [
      { name: "City of Edinburgh Council", role: "Promoter / owner" },
      { name: "Sacyr, Farrans & Neopul (SFN)", role: "Infrastructure and systems contractor" },
      { name: "Morrison Utility Services", role: "Utilities diversions" },
      { name: "Edinburgh Trams", role: "Operator" }
    ],
    point: [55.9670, -3.1760],
    paths: [[[55.9567, -3.1868], [55.9670, -3.1760], [55.9750, -3.1700], [55.9810, -3.1760], [55.9810, -3.1950]]],
    refs: [
      { title: "Edinburgh Trams — official site", url: "https://edinburghtrams.com/", kind: "official" },
      { title: "Edinburgh Trams — Wikipedia", url: "https://en.wikipedia.org/wiki/Edinburgh_Trams", kind: "wiki" }
    ]
  },
  {
    id: "nle-battersea",
    name: "Northern line extension to Battersea",
    type: "rail", status: "completed", region: "England — London",
    start: 2015, end: 2021,
    dates: "Construction 2015–2021; opened 20 September 2021.",
    cost: "c. £1.1bn",
    summary: "3.2 km extension of the Northern line's Charing Cross branch from Kennington to new stations at Nine Elms and Battersea Power Station, supporting regeneration of the area.",
    provides: ["Two new Underground stations: Nine Elms and Battersea Power Station", "Transport link for the Vauxhall–Nine Elms–Battersea Opportunity Area"],
    involved: [
      { name: "Transport for London", role: "Client" },
      { name: "Ferrovial Laing O'Rourke JV", role: "Main contractor" },
      { name: "Battersea Power Station Development Company", role: "Funding contributor" }
    ],
    point: [51.4799, -0.1418],
    paths: [[[51.4884, -0.1053], [51.4797, -0.1285], [51.4799, -0.1418]]],
    refs: [
      { title: "Northern line extension to Battersea — Wikipedia", url: "https://en.wikipedia.org/wiki/Northern_line_extension_to_Battersea", kind: "wiki" },
      { title: "Battersea Power Station tube station — Wikipedia", url: "https://en.wikipedia.org/wiki/Battersea_Power_Station_tube_station", kind: "wiki" }
    ]
  },
  {
    id: "levenmouth",
    name: "Levenmouth Rail Link",
    type: "rail", status: "completed", region: "Scotland — Fife",
    start: 2022, end: 2024,
    dates: "Main works 2022–2024; passenger services began 2 June 2024.",
    cost: "c. £116m",
    summary: "Reopening of the 5-mile Thornton – Leven branch in Fife to passengers for the first time since 1969.",
    provides: ["New stations at Cameron Bridge and Leven", "Direct services to Edinburgh via the Fife Circle"],
    involved: [
      { name: "Transport Scotland", role: "Sponsor / funder" },
      { name: "Network Rail Scotland", role: "Delivery" },
      { name: "Fife Council", role: "Local partner" },
      { name: "ScotRail", role: "Operator" }
    ],
    point: [56.1880, -3.0465],
    paths: [[[56.16, -3.15], [56.1880, -3.0465], [56.1924, -3.0060]]],
    refs: [
      { title: "Levenmouth rail link — Wikipedia", url: "https://en.wikipedia.org/wiki/Levenmouth_rail_link", kind: "wiki" }
    ]
  },
  {
    id: "south-wales-metro",
    name: "South Wales Metro — Core Valley Lines",
    type: "rail", status: "ongoing", region: "Wales — Cardiff & the Valleys",
    start: 2020, end: 2026, approx: true,
    dates: "Transformation works from 2020; electrified services phased in from 2024 with completion in the mid-2020s.",
    cost: "c. £1bn programme",
    summary: "Transformation of the Core Valley Lines north of Cardiff (to Treherbert, Aberdare, Merthyr Tydfil, Rhymney and Coryton) with electrification, new tram-trains and higher frequencies.",
    provides: [
      "Electrified Valley lines with up to 4 trains/hour on main branches",
      "New Stadler tram-trains and trains",
      "New Taff's Well depot and control centre"
    ],
    involved: [
      { name: "Transport for Wales", role: "Owner / delivery" },
      { name: "Welsh Government", role: "Funder" },
      { name: "Amey Infrastructure Wales", role: "Infrastructure manager / contractor" },
      { name: "Stadler", role: "Rolling stock" }
    ],
    point: [51.5996, -3.3417],
    paths: [[
      [51.4752, -3.1791], [51.482, -3.170], [51.5400, -3.2700], [51.5996, -3.3417], [51.672, -3.536]
    ], [[51.5996, -3.3417], [51.715, -3.443]], [[51.6450, -3.3200], [51.744, -3.377]], [[51.482, -3.170], [51.5850, -3.2200], [51.758, -3.289]]],
    refs: [
      { title: "Transport for Wales — South Wales Metro", url: "https://tfw.wales/projects/metro/south-wales-metro", kind: "official" },
      { title: "South Wales Metro — Wikipedia", url: "https://en.wikipedia.org/wiki/South_Wales_Metro", kind: "wiki" }
    ]
  },
  {
    id: "belfast-grand-central",
    name: "Belfast Grand Central Station",
    type: "rail", status: "completed", region: "Northern Ireland — Belfast",
    start: 2020, end: 2024,
    dates: "Construction from 2020/21; opened in phases from September 2024.",
    cost: "c. £340m",
    summary: "New integrated bus and rail hub replacing Europa Buscentre and Great Victoria Street station — the largest transport project in Northern Ireland's history.",
    provides: ["Integrated bus/rail transport hub", "Capacity for future cross-border Enterprise services", "Catalyst for the Weavers Cross regeneration area"],
    involved: [
      { name: "Translink", role: "Client / operator" },
      { name: "Department for Infrastructure (NI)", role: "Sponsor" },
      { name: "Farrans / Sacyr JV", role: "Main contractor" }
    ],
    point: [54.5945, -5.9412],
    refs: [
      { title: "Belfast Grand Central station — Wikipedia", url: "https://en.wikipedia.org/wiki/Belfast_Grand_Central_station", kind: "wiki" },
      { title: "Translink — official site", url: "https://www.translink.co.uk/", kind: "official" }
    ]
  },
  {
    id: "bakerloo-extension",
    name: "Bakerloo line extension",
    type: "rail", status: "planned", region: "England — South London",
    start: null, end: null, approx: true,
    dates: "Safeguarded route; no full funding agreed. Earliest opening would be the 2030s or later.",
    cost: "Not yet funded",
    summary: "Proposed extension of the Bakerloo line from Elephant & Castle to Lewisham via the Old Kent Road, with potential later extension towards Hayes and Beckenham.",
    provides: ["New Underground stations along the Old Kent Road", "Support for new homes in south-east London"],
    involved: [
      { name: "Transport for London", role: "Promoter" },
      { name: "Southwark & Lewisham councils", role: "Local partners" }
    ],
    point: [51.48, -0.06],
    paths: [[[51.4943, -0.1001], [51.4880, -0.0770], [51.4800, -0.0600], [51.4740, -0.0400], [51.4657, -0.0142]]],
    refs: [
      { title: "Bakerloo line extension — Wikipedia", url: "https://en.wikipedia.org/wiki/Bakerloo_line_extension", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── ROADS ───────────────────────────── */
  {
    id: "lower-thames-crossing",
    name: "Lower Thames Crossing",
    type: "road", status: "planned", region: "England — Kent & Essex",
    start: 2026, end: 2032, approx: true,
    dates: "Development Consent Order granted March 2025. Main construction expected from the mid-2020s; opening targeted early 2030s.",
    cost: "Estimated up to c. £9bn",
    summary: "New 23 km road connecting Kent and Essex east of Gravesend, including the UK's longest road tunnel (c. 4.2 km) beneath the Thames, to relieve the Dartford Crossing.",
    provides: [
      "Twin-bore road tunnel under the Thames — the longest in the UK",
      "c. 14.3 mi (23 km) of new road linking the A2/M2 and the M25",
      "Additional river-crossing capacity east of London"
    ],
    involved: [
      { name: "National Highways", role: "Promoter / client" },
      { name: "Department for Transport", role: "Sponsor" },
      { name: "Bouygues Travaux Publics / Murphy JV", role: "Tunnels contract (preferred bidder)" },
      { name: "Balfour Beatty", role: "Roads north of the Thames" },
      { name: "Skanska", role: "Kent roads" }
    ],
    point: [51.468, 0.43],
    paths: [[[51.41, 0.44], [51.455, 0.44], [51.48, 0.42], [51.51, 0.37], [51.57, 0.30]]],
    refs: [
      { title: "National Highways — Lower Thames Crossing", url: "https://www.nationalhighways.co.uk/our-roads/lower-thames-crossing/", kind: "official" },
      { title: "Lower Thames Crossing — Wikipedia", url: "https://en.wikipedia.org/wiki/Lower_Thames_Crossing", kind: "wiki" }
    ]
  },
  {
    id: "a303-stonehenge",
    name: "A303 Stonehenge tunnel",
    type: "road", status: "cancelled", region: "England — Wiltshire",
    start: 2020, end: 2024,
    dates: "DCO granted 2020, quashed 2021, re-granted July 2024; scheme cancelled by government in the July 2024 public spending audit.",
    cost: "Estimated c. £2.5bn (at cancellation)",
    summary: "Proposed 3.3 km road tunnel to take the A303 past the Stonehenge World Heritage Site, with an 8 mile dual-carriageway upgrade.",
    provides: ["(Cancelled) Would have removed A303 traffic from view of Stonehenge and relieved a major bottleneck to the South West"],
    involved: [
      { name: "National Highways", role: "Promoter" },
      { name: "Department for Transport", role: "Sponsor" }
    ],
    point: [51.179, -1.826],
    paths: [[[51.183, -1.90], [51.177, -1.86], [51.179, -1.826], [51.174, -1.78]]],
    refs: [
      { title: "Stonehenge road tunnel — Wikipedia", url: "https://en.wikipedia.org/wiki/Stonehenge_road_tunnel", kind: "wiki" },
      { title: "A303 road — Wikipedia", url: "https://en.wikipedia.org/wiki/A303_road", kind: "wiki" }
    ]
  },
  {
    id: "silvertown-tunnel",
    name: "Silvertown Tunnel",
    type: "road", status: "completed", region: "England — London",
    start: 2019, end: 2025,
    dates: "Construction from 2019 (TBM tunnelling 2021–2022); opened 7 April 2025 with user charging.",
    cost: "c. £2.2bn (DBFM contract over 25 years)",
    summary: "1.4 km twin-bore road tunnel under the Thames between the Greenwich Peninsula and Silvertown, relieving the Blackwall Tunnel.",
    provides: ["New Thames road crossing in east London", "Dedicated bus/coach/HGV lanes and cross-river bus routes", "Road user charge with Blackwall Tunnel"],
    involved: [
      { name: "Transport for London", role: "Client" },
      { name: "Riverlinx consortium (incl. Aberdeen Standard, Cintra, Macquarie, SK E&C, BAM PPP)", role: "Design, build, finance, maintain" },
      { name: "BAM Nuttall, Ferrovial, SK E&C JV", role: "Construction" }
    ],
    point: [51.502, 0.013],
    paths: [[[51.4995, 0.0070], [51.5048, 0.0195]]],
    refs: [
      { title: "Silvertown Tunnel — Wikipedia", url: "https://en.wikipedia.org/wiki/Silvertown_Tunnel", kind: "wiki" },
      { title: "TfL — Silvertown Tunnel", url: "https://tfl.gov.uk/travel-information/improvements-and-projects/silvertown-tunnel", kind: "official" }
    ]
  },
  {
    id: "a14-cambridge-huntingdon",
    name: "A14 Cambridge to Huntingdon improvement",
    type: "road", status: "completed", region: "England — Cambridgeshire",
    start: 2016, end: 2020,
    dates: "Construction from late 2016; opened to traffic December 2019, fully completed May 2020.",
    cost: "c. £1.5bn",
    summary: "Upgrade of 21 miles of the A14 between Cambridge and Huntingdon, including a new bypass south of Huntingdon and widening of the A1.",
    provides: ["21 mi of upgraded road including a new 12 mi Huntingdon southern bypass", "Removal of the A14 viaduct in Huntingdon", "Improved freight route to Felixstowe"],
    involved: [
      { name: "Highways England (now National Highways)", role: "Client" },
      { name: "A14 Integrated Delivery Team (Costain, Skanska, Balfour Beatty, with Atkins and Jacobs)", role: "Design & construction" }
    ],
    point: [52.29, -0.12],
    paths: [[[52.35, -0.31], [52.30, -0.20], [52.29, -0.12], [52.26, -0.03], [52.235, 0.075]]],
    refs: [
      { title: "A14 road (England) — Wikipedia", url: "https://en.wikipedia.org/wiki/A14_road_(England)", kind: "wiki" }
    ]
  },
  {
    id: "a66-ntp",
    name: "A66 Northern Trans-Pennine",
    type: "road", status: "planned", region: "England — Cumbria & North Yorkshire",
    start: 2025, end: 2030, approx: true,
    dates: "Development Consent Order granted March 2024; construction phased from the mid-2020s.",
    cost: "c. £1.5bn",
    summary: "Dualling of the remaining single-carriageway sections of the A66 between the M6 at Penrith and the A1(M) at Scotch Corner.",
    provides: ["c. 18 mi of new dual carriageway across six sections", "Safer, more resilient east–west strategic route across the Pennines"],
    involved: [
      { name: "National Highways", role: "Promoter / client" },
      { name: "Department for Transport", role: "Sponsor" }
    ],
    point: [54.53, -2.32],
    paths: [[[54.65, -2.77], [54.58, -2.49], [54.53, -2.32], [54.49, -2.00], [54.44, -1.67]]],
    refs: [
      { title: "A66 road — Wikipedia", url: "https://en.wikipedia.org/wiki/A66_road", kind: "wiki" }
    ]
  },
  {
    id: "a9-dualling",
    name: "A9 dualling: Perth to Inverness",
    type: "road", status: "ongoing", region: "Scotland — Perth & Kinross, Highland",
    start: 2015, end: 2035,
    dates: "First section (Kincraig–Dalraddy) completed 2017; remaining sections being procured in stages with a 2035 completion target.",
    cost: "c. £3.7bn+",
    summary: "Upgrade of the 80 miles of single carriageway between Perth and Inverness to dual carriageway, improving safety on one of Scotland's key routes.",
    provides: ["Continuous dual carriageway Perth – Inverness (c. 80 mi upgraded)", "Improved road safety and journey reliability"],
    involved: [
      { name: "Transport Scotland", role: "Client" },
      { name: "Scottish Government", role: "Funder" },
      { name: "Various contractors per section", role: "Construction (see source)" }
    ],
    point: [56.94, -4.24],
    paths: [[[56.40, -3.43], [56.56, -3.59], [56.70, -3.73], [56.80, -4.00], [56.94, -4.24], [57.08, -4.05], [57.19, -3.83], [57.33, -3.97], [57.477, -4.224]]],
    refs: [
      { title: "Transport Scotland — A9 Dualling", url: "https://www.transport.gov.scot/projects/a9-dualling-perth-to-inverness/", kind: "gov" },
      { title: "A9 road (Scotland) — Wikipedia", url: "https://en.wikipedia.org/wiki/A9_road_(Scotland)", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── WATER ───────────────────────────── */
  {
    id: "tideway",
    name: "Thames Tideway Tunnel",
    type: "water", status: "completed", region: "England — London",
    start: 2016, end: 2025,
    dates: "Construction 2016–2024; system connected October 2024; project completed 2025.",
    cost: "c. £4.5bn",
    summary: "25 km 'super sewer' under the River Thames that intercepts combined sewer overflows that previously discharged untreated sewage into the river.",
    provides: ["25 km tunnel, up to 7.2 m diameter, mostly beneath the Thames", "Captures the vast majority of overflow sewage from 34 CSOs", "New public riverside spaces"],
    involved: [
      { name: "Tideway (Bazalgette Tunnel Ltd)", role: "Licensed infrastructure provider" },
      { name: "Thames Water", role: "Operator after handover" },
      { name: "BAM Nuttall, Morgan Sindall, Balfour Beatty JV", role: "West section" },
      { name: "Ferrovial / Laing O'Rourke JV", role: "Central section" },
      { name: "Costain, VINCI, Bachy Soletanche JV", role: "East section" }
    ],
    point: [51.48, -0.15],
    paths: [[[51.505, -0.27], [51.488, -0.225], [51.466, -0.216], [51.48, -0.15], [51.509, -0.105], [51.505, -0.075], [51.509, -0.035], [51.531, 0.0], [51.515, 0.08]]],
    refs: [
      { title: "Tideway — official site", url: "https://www.tideway.london/", kind: "official" },
      { title: "Thames Tideway Tunnel — Wikipedia", url: "https://en.wikipedia.org/wiki/Thames_Tideway_Tunnel", kind: "wiki" }
    ]
  },
  {
    id: "havant-thicket",
    name: "Havant Thicket Reservoir",
    type: "water", status: "ongoing", region: "England — Hampshire",
    start: 2023, end: 2030, approx: true,
    dates: "Planning permission 2021; main construction under way; completion expected around the end of the decade.",
    cost: "c. £350m+ (see source)",
    summary: "First new major reservoir in the South East of England for decades, fed by surplus spring water, to supply water to Southern Water's region via Portsmouth Water.",
    provides: ["Reservoir of c. 8.7bn litres", "Around 21 million litres/day additional supply", "New wetland habitat and public recreation space"],
    involved: [
      { name: "Portsmouth Water", role: "Promoter / owner" },
      { name: "Southern Water", role: "Customer / funding partner" },
      { name: "Ofwat", role: "Regulator" }
    ],
    point: [50.88, -0.97],
    refs: [
      { title: "Havant Thicket Reservoir — Wikipedia", url: "https://en.wikipedia.org/wiki/Havant_Thicket_Reservoir", kind: "wiki" },
      { title: "Portsmouth Water", url: "https://www.portsmouthwater.co.uk/", kind: "official" }
    ]
  },
  {
    id: "fens-reservoir",
    name: "Fens Reservoir",
    type: "water", status: "planned", region: "England — Cambridgeshire",
    start: 2029, end: 2036, approx: true,
    dates: "In planning (Nationally Significant Infrastructure Project route). Target operation mid-2030s.",
    cost: "To be confirmed",
    summary: "Proposed new strategic reservoir near Chatteris to secure future water supplies for Cambridgeshire and the wider East of England, one of the driest regions in the UK.",
    provides: ["Around 50bn litres of storage (proposed)", "Supply for c. 250,000 homes", "Wetland habitat and recreation"],
    involved: [
      { name: "Anglian Water", role: "Joint promoter" },
      { name: "Cambridge Water", role: "Joint promoter" }
    ],
    point: [52.46, 0.05],
    refs: [
      { title: "Fens Reservoir — official project site", url: "https://www.fensreservoir.co.uk/", kind: "official" },
      { title: "Fens Reservoir — Wikipedia", url: "https://en.wikipedia.org/wiki/Fens_Reservoir", kind: "wiki" }
    ]
  },
  {
    id: "sesro",
    name: "South East Strategic Reservoir Option (Abingdon)",
    type: "water", status: "planned", region: "England — Oxfordshire",
    start: null, end: null, approx: true,
    dates: "Included in Thames Water's water resources plan; in pre-application planning. Completion expected in the 2040s.",
    cost: "Several £bn (to be confirmed)",
    summary: "Proposed large reservoir south-west of Abingdon to supply London and the South East, filled from the River Thames.",
    provides: ["Up to c. 150bn litres of storage (proposed)", "Drought resilience for London and the South East"],
    involved: [
      { name: "Thames Water", role: "Joint promoter" },
      { name: "Affinity Water", role: "Joint promoter" },
      { name: "Southern Water", role: "Potential partner" }
    ],
    point: [51.64, -1.34],
    refs: [
      { title: "SESRO — project site", url: "https://www.sesro.co.uk/", kind: "official" },
      { title: "Abingdon Reservoir — Wikipedia", url: "https://en.wikipedia.org/wiki/Abingdon_Reservoir", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── ENERGY ───────────────────────────── */
  {
    id: "hinkley-point-c",
    name: "Hinkley Point C nuclear power station",
    type: "energy", status: "ongoing", region: "England — Somerset",
    start: 2017, end: 2031, approx: true,
    dates: "Construction began 2017 (first nuclear concrete 2018/19). EDF confirmed in February 2026 that Unit 1 is due to start up in 2030.",
    cost: "£35bn (2015 prices), EDF estimate February 2026",
    summary: "Two-reactor EPR nuclear power station, the first new nuclear plant built in the UK in a generation.",
    provides: ["3.2 GW of low-carbon electricity", "Power for c. 6 million homes (c. 7% of UK electricity)", "60-year design life"],
    involved: [
      { name: "EDF Energy", role: "Developer / majority owner" },
      { name: "China General Nuclear (CGN)", role: "Minority shareholder" },
      { name: "Bylor (Bouygues / Laing O'Rourke JV)", role: "Main civil works" },
      { name: "Framatome", role: "Nuclear steam supply" },
      { name: "GE Vernova (Arabelle Solutions)", role: "Turbine islands" }
    ],
    point: [51.2089, -3.1312],
    refs: [
      { title: "New Civil Engineer — Hinkley Point C cost climbs to £35bn (Feb 2026)", url: "https://www.newcivilengineer.com/latest/hinkley-point-cs-cost-climbs-to-35bn-with-confirmation-unit-1-will-power-up-in-2030-20-02-2026/", kind: "other" },
      { title: "EDF — Hinkley Point C", url: "https://www.edfenergy.com/energy/nuclear-new-build-projects/hinkley-point-c", kind: "official" },
      { title: "Hinkley Point C nuclear power station — Wikipedia", url: "https://en.wikipedia.org/wiki/Hinkley_Point_C_nuclear_power_station", kind: "wiki" }
    ]
  },
  {
    id: "sizewell-c",
    name: "Sizewell C nuclear power station",
    type: "energy", status: "ongoing", region: "England — Suffolk",
    start: 2025, end: null, approx: true,
    dates: "Development consent July 2022; Final Investment Decision July 2025. Baseline completion July 2039; a later estimate gives a range of 2039–2043.",
    cost: "£38.2bn baseline (at FID, 2025); later range £40.5bn–£47.7bn",
    summary: "Twin-EPR nuclear power station replicating the Hinkley Point C design, financed via the Regulated Asset Base (RAB) model.",
    provides: ["3.2 GW of low-carbon electricity", "Power for around 6 million homes", "Around 7% of the UK's electricity needs"],
    involved: [
      { name: "UK Government", role: "Largest shareholder" },
      { name: "La Caisse (CDPQ)", role: "Shareholder" },
      { name: "Centrica", role: "Shareholder" },
      { name: "EDF", role: "Shareholder / technical lead" },
      { name: "Amber Infrastructure", role: "Shareholder" }
    ],
    point: [52.2147, 1.6197],
    refs: [
      { title: "NAO — Sizewell C (May 2026)", url: "https://www.nao.org.uk/wp-content/uploads/2026/05/sizewell-c.pdf", kind: "gov" },
      { title: "Sizewell C — official site", url: "https://www.sizewellc.com/", kind: "official" },
      { title: "Sizewell C nuclear power station — Wikipedia", url: "https://en.wikipedia.org/wiki/Sizewell_C_nuclear_power_station", kind: "wiki" }
    ]
  },
  {
    id: "wylfa-smr",
    name: "Wylfa — Small Modular Reactors",
    type: "energy", status: "planned", region: "Wales — Anglesey",
    start: null, end: null, approx: true,
    dates: "Site selected November 2025 for the UK's first SMRs; regulatory and planning stages to follow. First power expected mid-2030s.",
    cost: "To be confirmed",
    summary: "Great British Energy – Nuclear plans to host the UK's first fleet of Rolls-Royce SMR small modular reactors at the former Wylfa nuclear site on Anglesey.",
    provides: ["Up to three SMR units (c. 470 MW each, proposed)", "Firm low-carbon power and new skilled jobs in North Wales"],
    involved: [
      { name: "Great British Energy – Nuclear", role: "Developer (government-owned)" },
      { name: "Rolls-Royce SMR", role: "Technology vendor" },
      { name: "DESNZ", role: "Sponsor department" }
    ],
    point: [53.4166, -4.4833],
    refs: [
      { title: "Great British Energy – Nuclear — GOV.UK", url: "https://www.gov.uk/government/organisations/great-british-energy-nuclear", kind: "gov" },
      { title: "Wylfa nuclear power station — Wikipedia", url: "https://en.wikipedia.org/wiki/Wylfa_nuclear_power_station", kind: "wiki" }
    ]
  },
  {
    id: "dogger-bank",
    name: "Dogger Bank Wind Farm (A, B & C)",
    type: "energy", status: "ongoing", region: "North Sea — off Yorkshire / Teesside",
    start: 2020, end: 2027, approx: true,
    dates: "Onshore construction from 2020; first power October 2023; phases A, B and C being commissioned in sequence.",
    cost: "c. £9bn (A & B) plus C",
    summary: "The world's largest offshore wind farm, built in three phases more than 130 km off the north-east coast of England.",
    provides: ["3.6 GW total capacity", "Power for c. 6 million UK homes", "First use of 13 MW+ turbines at scale"],
    involved: [
      { name: "SSE Renewables", role: "Joint venture partner / construction lead" },
      { name: "Equinor", role: "Joint venture partner / operator" },
      { name: "Vårgrønn", role: "Joint venture partner" },
      { name: "GE Vernova", role: "Haliade-X turbines" }
    ],
    point: [54.85, 1.95],
    paths: [[[54.85, 1.95], [54.35, -0.4], [53.79, -0.45]], [[55.05, 2.45], [54.62, -1.15]]],
    refs: [
      { title: "Dogger Bank Wind Farm — official site", url: "https://doggerbank.com/", kind: "official" },
      { title: "Dogger Bank Wind Farm — Wikipedia", url: "https://en.wikipedia.org/wiki/Dogger_Bank_Wind_Farm", kind: "wiki" }
    ]
  },
  {
    id: "hornsea-3",
    name: "Hornsea 3 offshore wind farm",
    type: "energy", status: "ongoing", region: "North Sea — off Yorkshire / Norfolk",
    start: 2023, end: 2027, approx: true,
    dates: "Consent 2020; Final Investment Decision Dec 2023; full operation expected around 2027.",
    cost: "Not disclosed (multi-£bn)",
    summary: "Third phase of the Hornsea zone, set to be one of the world's largest single offshore wind farms, connecting to the grid in Norfolk.",
    provides: ["c. 2.9 GW capacity", "Power for over 3 million UK homes"],
    involved: [
      { name: "Ørsted", role: "Developer / joint owner" },
      { name: "Apollo", role: "50% equity partner (2025)" },
      { name: "Siemens Gamesa", role: "Turbines" }
    ],
    point: [53.88, 2.55],
    paths: [[[53.88, 2.55], [53.05, 1.40], [52.60, 1.20]]],
    refs: [
      { title: "Hornsea projects — Ørsted site", url: "https://hornseaprojects.co.uk/", kind: "official" },
      { title: "Hornsea Wind Farm — Wikipedia", url: "https://en.wikipedia.org/wiki/Hornsea_Wind_Farm", kind: "wiki" }
    ]
  },
  {
    id: "hornsea-2",
    name: "Hornsea 2 offshore wind farm",
    type: "energy", status: "completed", region: "North Sea — off Yorkshire",
    start: 2018, end: 2022,
    dates: "Construction from 2018; fully operational August 2022.",
    cost: "Not disclosed",
    summary: "Completed second phase of the Hornsea zone — at commissioning the world's largest operating offshore wind farm.",
    provides: ["1.32 GW capacity", "Power for c. 1.4 million homes"],
    involved: [
      { name: "Ørsted", role: "Developer / operator" },
      { name: "Global Infrastructure Partners", role: "50% owner" },
      { name: "Siemens Gamesa", role: "Turbines (165 × 8 MW)" }
    ],
    point: [53.95, 1.75],
    refs: [
      { title: "Hornsea Wind Farm — Wikipedia", url: "https://en.wikipedia.org/wiki/Hornsea_Wind_Farm", kind: "wiki" },
      { title: "Hornsea projects — Ørsted site", url: "https://hornseaprojects.co.uk/", kind: "official" }
    ]
  },
  {
    id: "seagreen",
    name: "Seagreen offshore wind farm",
    type: "energy", status: "completed", region: "Scotland — off Angus",
    start: 2020, end: 2023,
    dates: "Construction 2020–2023; fully operational October 2023.",
    cost: "c. £3bn",
    summary: "Scotland's largest offshore wind farm at completion, located 27 km off the Angus coast, using the world's deepest fixed-bottom turbine foundations at the time.",
    provides: ["1,075 MW capacity", "114 turbines", "Power for c. 1.6 million homes"],
    involved: [
      { name: "SSE Renewables", role: "Joint owner / operator" },
      { name: "TotalEnergies", role: "Joint owner" },
      { name: "Vestas", role: "Turbines" }
    ],
    point: [56.60, -1.75],
    refs: [
      { title: "Seagreen Wind Energy — official site", url: "https://www.seagreenwindenergy.com/", kind: "official" }
    ]
  },
  {
    id: "moray-west",
    name: "Moray West offshore wind farm",
    type: "energy", status: "completed", region: "Scotland — Moray Firth",
    start: 2022, end: 2025,
    dates: "Offshore construction 2022–2024; first power 2024; full commercial operation 2025.",
    cost: "c. £2.5bn",
    summary: "882 MW offshore wind farm in the outer Moray Firth, one of the first UK projects to secure a CfD with a merchant share.",
    provides: ["882 MW capacity", "60 × 14.7 MW turbines", "Power for c. 1.3 million homes"],
    involved: [
      { name: "Ocean Winds (EDPR & ENGIE JV)", role: "Developer" },
      { name: "Siemens Gamesa", role: "Turbines" }
    ],
    point: [58.10, -3.10],
    refs: [
      { title: "Moray West — official site", url: "https://www.moraywest.com/", kind: "official" },
      { title: "Moray West Wind Farm — Wikipedia", url: "https://en.wikipedia.org/wiki/Moray_West_Wind_Farm", kind: "wiki" }
    ]
  },
  {
    id: "east-anglia-three",
    name: "East Anglia THREE offshore wind farm",
    type: "energy", status: "ongoing", region: "North Sea — off Suffolk",
    start: 2022, end: 2026, approx: true,
    dates: "Final Investment Decision 2022; offshore installation 2024–2026; full operation expected 2026.",
    cost: "c. £4bn+",
    summary: "Major offshore wind farm 69 km off the Suffolk coast, part of Iberdrola's East Anglia Hub.",
    provides: ["c. 1.4 GW capacity", "Power for over 1.3 million homes"],
    involved: [
      { name: "ScottishPower Renewables (Iberdrola)", role: "Developer" },
      { name: "Masdar", role: "Co-investor" },
      { name: "Siemens Gamesa", role: "Turbines" }
    ],
    point: [52.67, 2.82],
    paths: [[[52.67, 2.82], [52.10, 1.60], [52.07, 1.06]]],
    refs: [
      { title: "East Anglia Array — Wikipedia", url: "https://en.wikipedia.org/wiki/East_Anglia_Array", kind: "wiki" },
      { title: "ScottishPower Renewables — East Anglia THREE", url: "https://www.scottishpowerrenewables.com/pages/east_anglia_three.aspx", kind: "official" }
    ]
  },
  {
    id: "egl1",
    programme: "Great Grid Upgrade",
    name: "Eastern Green Link 1 (Torness – Hawthorn Pit)",
    type: "energy", status: "ongoing", region: "Scotland & England — East Lothian to County Durham",
    start: 2024, end: 2027, approx: true,
    dates: "Ofgem approval 2023/24; construction from 2024; target energisation c. 2027.",
    cost: "c. £2.5bn",
    summary: "2 GW HVDC subsea cable along the North Sea coast transferring Scottish renewable power to England.",
    provides: ["2 GW transfer capacity", "c. 196 km subsea + onshore HVDC link"],
    involved: [
      { name: "SP Energy Networks", role: "Joint developer" },
      { name: "National Grid Electricity Transmission", role: "Joint developer" },
      { name: "Ofgem", role: "Regulator" },
      { name: "Prysmian", role: "Cables" },
      { name: "GE Vernova", role: "Converter stations" }
    ],
    point: [55.40, -1.40],
    paths: [[[55.968, -2.408], [55.80, -2.00], [55.40, -1.40], [54.95, -1.25], [54.80, -1.37]]],
    refs: [
      { title: "Eastern Green Links — Wikipedia", url: "https://en.wikipedia.org/wiki/Eastern_Green_Links", kind: "wiki" },
      { title: "SP Energy Networks — EGL1", url: "https://www.spenergynetworks.co.uk/pages/eastern_green_link_1.aspx", kind: "official" }
    ]
  },
  {
    id: "egl2",
    programme: "Great Grid Upgrade",
    name: "Eastern Green Link 2 (Peterhead – Drax)",
    type: "energy", status: "ongoing", region: "Scotland & England — Aberdeenshire to North Yorkshire",
    start: 2024, end: 2029, approx: true,
    dates: "Ofgem approval 2024; construction from 2025; target operation c. 2029.",
    cost: "c. £4.3bn",
    summary: "Britain's longest HVDC cable (c. 505 km): a 2 GW subsea link from Aberdeenshire to Drax in North Yorkshire.",
    provides: ["2 GW transfer capacity", "Enough to power c. 2 million homes"],
    involved: [
      { name: "SSEN Transmission", role: "Joint developer" },
      { name: "National Grid Electricity Transmission", role: "Joint developer" },
      { name: "Prysmian", role: "HVDC cable" },
      { name: "Hitachi Energy", role: "Converter stations" },
      { name: "Balfour Beatty / Bechtel", role: "Onshore civil works" }
    ],
    point: [56.20, -1.20],
    paths: [[[57.48, -1.79], [57.00, -1.30], [56.20, -1.20], [55.20, -0.70], [54.40, -0.20], [54.04, -0.23], [53.735, -0.996]]],
    refs: [
      { title: "SSEN Transmission — Eastern Green Link 2", url: "https://www.ssen-transmission.co.uk/projects/project-map/eastern-green-link-2/", kind: "official" },
      { title: "Eastern Green Links — Wikipedia", url: "https://en.wikipedia.org/wiki/Eastern_Green_Links", kind: "wiki" }
    ]
  },
  {
    id: "viking-link",
    name: "Viking Link interconnector (GB – Denmark)",
    type: "energy", status: "completed", region: "England — Lincolnshire (to Denmark)",
    start: 2019, end: 2023,
    dates: "Construction from 2019; commercial operation from 29 December 2023.",
    cost: "c. £1.7bn (€2bn)",
    summary: "At completion, the world's longest land and subsea electricity interconnector, linking Bicker Fen in Lincolnshire with Revsing in Denmark.",
    provides: ["1.4 GW interconnection capacity", "c. 765 km HVDC link", "Access to Danish wind power and improved security of supply"],
    involved: [
      { name: "National Grid Ventures", role: "Joint owner" },
      { name: "Energinet", role: "Joint owner (Denmark)" },
      { name: "Prysmian & NKT", role: "Cables" },
      { name: "Siemens Energy", role: "Converter stations" }
    ],
    point: [52.93, -0.20],
    paths: [[[52.93, -0.20], [53.15, 0.33], [54.20, 3.50], [55.50, 8.10]]],
    refs: [
      { title: "Viking Link — Wikipedia", url: "https://en.wikipedia.org/wiki/Viking_Link", kind: "wiki" }
    ]
  },
  {
    id: "coire-glas",
    name: "Coire Glas pumped storage hydro",
    type: "energy", status: "planned", region: "Scotland — Highland (Great Glen)",
    start: null, end: null, approx: true,
    dates: "Consented 2020; early works and ground investigation undertaken; final investment decision awaits a long-duration storage support mechanism (cap-and-floor).",
    cost: "c. £1.5bn+",
    summary: "Proposed pumped hydro storage scheme above Loch Lochy — the first large-scale pumped storage in the UK for around 40 years.",
    provides: ["Up to 1.3 GW generating capacity", "Around 30 GWh storage", "Long-duration balancing for a renewables-led grid"],
    involved: [
      { name: "SSE Renewables", role: "Developer" },
      { name: "Ofgem", role: "Regulator (cap-and-floor regime)" }
    ],
    point: [56.99, -4.90],
    refs: [
      { title: "Coire Glas — project site", url: "https://www.coireglas.com/", kind: "official" },
      { title: "Coire Glas power station — Wikipedia", url: "https://en.wikipedia.org/wiki/Coire_Glas_power_station", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── CARBON CAPTURE ───────────────────────────── */
  {
    id: "nz-teesside",
    name: "Net Zero Teesside Power & Northern Endurance Partnership",
    type: "ccus", status: "ongoing", region: "England — Teesside",
    start: 2025, end: 2028, approx: true,
    dates: "Final Investment Decision December 2024; construction from 2025; operation targeted 2028.",
    cost: "c. £4bn+ (NZT Power & NEP combined, see sources)",
    summary: "The world's first commercial-scale gas-fired power station with carbon capture, with CO₂ piped to permanent storage under the North Sea (Endurance aquifer) as part of the East Coast Cluster.",
    provides: ["Up to 742 MW of flexible low-carbon power", "Capture of up to 2 million tonnes CO₂ per year", "Shared CO₂ transport & storage for Teesside industry"],
    involved: [
      { name: "bp", role: "Operator / lead partner" },
      { name: "Equinor", role: "Partner" },
      { name: "TotalEnergies", role: "NEP partner" },
      { name: "Technip Energies / GE Vernova / Balfour Beatty", role: "EPC contractors" },
      { name: "DESNZ", role: "Government sponsor" }
    ],
    point: [54.62, -1.17],
    paths: [[[54.62, -1.17], [54.70, -0.60], [54.30, 1.00]]],
    refs: [
      { title: "Net Zero Teesside — official site", url: "https://www.netzeroteesside.co.uk/", kind: "official" },
      { title: "Net Zero Teesside — Wikipedia", url: "https://en.wikipedia.org/wiki/Net_Zero_Teesside", kind: "wiki" }
    ]
  },
  {
    id: "hynet",
    name: "HyNet North West (CO₂ transport & storage)",
    type: "ccus", status: "ongoing", region: "England & Wales — North West / Liverpool Bay",
    start: 2025, end: 2028, approx: true,
    dates: "Track-1 cluster selected 2021; government support for Liverpool Bay CCS confirmed 2025; first CO₂ injection targeted later this decade.",
    cost: "Multi-£bn (part of £21.7bn government CCUS commitment, 2024)",
    summary: "Industrial decarbonisation cluster capturing CO₂ from industry in North West England and North Wales and storing it in depleted gas fields under Liverpool Bay, plus low-carbon hydrogen production.",
    provides: ["CO₂ pipeline network and offshore storage", "Decarbonisation of cement, refinery and energy-from-waste sites", "Low-carbon hydrogen production capacity"],
    involved: [
      { name: "Eni (Liverpool Bay CCS)", role: "CO₂ transport & storage operator" },
      { name: "Progressive Energy", role: "HyNet founding partner" },
      { name: "Essar, Heidelberg Materials, others", role: "Emitter / anchor projects" },
      { name: "DESNZ", role: "Government sponsor" }
    ],
    point: [53.28, -2.90],
    paths: [[[53.28, -2.90], [53.30, -3.20], [53.55, -3.60]]],
    refs: [
      { title: "HyNet North West — official site", url: "https://hynet.co.uk/", kind: "official" }
    ]
  },

  /* ───────────────────────────── AVIATION ───────────────────────────── */
  {
    id: "heathrow-r3",
    name: "Heathrow third runway",
    type: "aviation", status: "planned", region: "England — London",
    start: null, end: 2035, approx: true,
    dates: "Government backed expansion in January 2025; Airports National Policy Statement under review and planning (DCO) process to follow. Heathrow targets opening around 2035.",
    cost: "Heathrow estimate c. £49bn (incl. terminals), privately financed",
    summary: "Proposed north-west runway at Heathrow and associated terminal capacity, raising the airport's annual capacity substantially.",
    provides: ["Third full-length runway", "Capacity for up to c. 140 million passengers a year (proposed)", "Increased long-haul connectivity and freight capacity"],
    involved: [
      { name: "Heathrow Airport Ltd", role: "Promoter / funder" },
      { name: "Department for Transport", role: "Policy (Airports NPS)" },
      { name: "Planning Inspectorate", role: "DCO examination" }
    ],
    point: [51.495, -0.50],
    refs: [
      { title: "Heathrow — Expansion", url: "https://www.heathrow.com/company/about-heathrow/expansion", kind: "official" },
      { title: "Third runway at Heathrow — Wikipedia", url: "https://en.wikipedia.org/wiki/Third_runway_at_Heathrow", kind: "wiki" }
    ]
  },
  {
    id: "gatwick-northern-runway",
    name: "Gatwick Northern Runway",
    type: "aviation", status: "planned", region: "England — West Sussex",
    start: 2026, end: 2030, approx: true,
    dates: "Development Consent granted by the Transport Secretary in September 2025. Gatwick expects the runway in use by around the end of the decade.",
    cost: "c. £2.2bn (privately funded)",
    summary: "Bringing Gatwick's existing standby northern runway into routine dual use alongside the main runway.",
    provides: ["Dual-runway operation at Gatwick", "Capacity for c. 75–80 million passengers a year by late 2030s"],
    involved: [
      { name: "Gatwick Airport Ltd (VINCI Airports majority owner)", role: "Promoter / funder" },
      { name: "Department for Transport", role: "Decision maker (DCO)" }
    ],
    point: [51.156, -0.18],
    refs: [
      { title: "Gatwick Airport — Wikipedia", url: "https://en.wikipedia.org/wiki/Gatwick_Airport", kind: "wiki" },
      { title: "Gatwick — Northern Runway project", url: "https://www.gatwickairport.com/company/future-plans/northern-runway.html", kind: "official" }
    ]
  },
  {
    id: "luton-expansion",
    name: "London Luton Airport expansion",
    type: "aviation", status: "planned", region: "England — Bedfordshire",
    start: null, end: null, approx: true,
    dates: "Development Consent granted April 2025; phased delivery over the following years.",
    cost: "c. £2.5bn (phased)",
    summary: "Expansion of London Luton Airport including a new second terminal, raising capacity from 18 to 32 million passengers a year.",
    provides: ["New Terminal 2", "Capacity of up to 32 million passengers per year"],
    involved: [
      { name: "Luton Rising (Luton Borough Council-owned)", role: "Airport owner / promoter" },
      { name: "London Luton Airport Operations Ltd", role: "Operator" }
    ],
    point: [51.8747, -0.3683],
    refs: [
      { title: "Luton Rising — official site", url: "https://www.lutonrising.org.uk/", kind: "official" },
      { title: "London Luton Airport — Wikipedia", url: "https://en.wikipedia.org/wiki/London_Luton_Airport", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── FLOOD DEFENCE ───────────────────────────── */
  {
    id: "boston-barrier",
    name: "Boston Barrier",
    type: "flood", status: "completed", region: "England — Lincolnshire",
    start: 2017, end: 2021,
    dates: "Construction 2017–2020; officially opened 2021.",
    cost: "c. £100m+",
    summary: "Tidal barrier on the River Haven protecting the town of Boston from tidal surges, following severe flooding in 2013.",
    provides: ["Moveable tidal flood gate", "Reduced flood risk for c. 14,000 properties"],
    involved: [
      { name: "Environment Agency", role: "Client" },
      { name: "BAM Nuttall", role: "Main contractor" },
      { name: "Mott MacDonald", role: "Designer" },
      { name: "Lincolnshire County Council", role: "Partner" }
    ],
    point: [52.968, -0.02],
    refs: [
      { title: "Boston Barrier — Wikipedia", url: "https://en.wikipedia.org/wiki/Boston_Barrier", kind: "wiki" }
    ]
  },
  {
    id: "te2100",
    name: "Thames Estuary 2100 Plan",
    type: "flood", status: "ongoing", region: "England — London & Thames Estuary",
    start: 2012, end: 2100,
    dates: "Plan adopted 2012; updated 2023. Current phase upgrades defences to 2035/2050; decision on Thames Barrier replacement needed by 2040, with a new barrier expected by 2070.",
    cost: "Long-term programme (multi-£bn)",
    summary: "Environment Agency's long-term strategy to manage tidal flood risk for 1.4 million people and £320bn of property across the Thames estuary, adapting to climate change.",
    provides: ["Maintenance and raising of 330 km of river walls and embankments", "Operation and eventual replacement of the Thames Barrier", "Adaptive, climate-led decision-making"],
    involved: [
      { name: "Environment Agency", role: "Lead" },
      { name: "DEFRA", role: "Sponsor department" },
      { name: "Riparian local authorities", role: "Partners" }
    ],
    point: [51.497, 0.037],
    refs: [
      { title: "Thames Estuary 2100 — GOV.UK", url: "https://www.gov.uk/government/collections/thames-estuary-2100-te2100", kind: "gov" },
      { title: "Thames Barrier — Wikipedia", url: "https://en.wikipedia.org/wiki/Thames_Barrier", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── HEALTH ───────────────────────────── */
  {
    id: "midland-metropolitan",
    name: "Midland Metropolitan University Hospital",
    type: "health", status: "completed", region: "England — West Midlands (Smethwick)",
    start: 2016, end: 2024,
    dates: "Construction began 2016; halted by Carillion's collapse in January 2018; resumed 2019; opened October 2024.",
    cost: "See sources (substantially increased after Carillion collapse)",
    summary: "New acute hospital for Sandwell and West Birmingham, consolidating services from City and Sandwell hospitals.",
    provides: ["c. 700-bed acute hospital", "New emergency department and maternity unit"],
    involved: [
      { name: "Sandwell and West Birmingham NHS Trust", role: "Client" },
      { name: "Balfour Beatty", role: "Main contractor (from 2019)" },
      { name: "Carillion", role: "Original PFI contractor (collapsed 2018)" },
      { name: "Department of Health and Social Care", role: "Funder" }
    ],
    point: [52.4957, -1.9581],
    refs: [
      { title: "Midland Metropolitan University Hospital — Wikipedia", url: "https://en.wikipedia.org/wiki/Midland_Metropolitan_University_Hospital", kind: "wiki" }
    ]
  },
  {
    id: "royal-liverpool",
    name: "New Royal Liverpool University Hospital",
    type: "health", status: "completed", region: "England — Liverpool",
    start: 2013, end: 2022,
    dates: "Construction from 2013; delayed by Carillion's collapse (2018); opened October 2022.",
    cost: "See sources",
    summary: "Replacement for the 1970s Royal Liverpool hospital — the largest hospital in the North West, with all single-bed rooms.",
    provides: ["Around 650 single en-suite rooms", "Major trauma centre and emergency department"],
    involved: [
      { name: "Liverpool University Hospitals NHS FT", role: "Client" },
      { name: "Laing O'Rourke", role: "Completion contractor (from 2018)" },
      { name: "Carillion", role: "Original contractor (collapsed 2018)" },
      { name: "Department of Health and Social Care", role: "Funder" }
    ],
    point: [53.4100, -2.9660],
    refs: [
      { title: "Royal Liverpool University Hospital — Wikipedia", url: "https://en.wikipedia.org/wiki/Royal_Liverpool_University_Hospital", kind: "wiki" }
    ]
  },
  /* ─────────────── NATIONAL GRID — THE GREAT GRID UPGRADE ─────────────── */
  {
    id: "norwich-tilbury",
    name: "Norwich to Tilbury reinforcement",
    type: "energy", status: "planned", region: "England — Norfolk, Suffolk & Essex",
    programme: "Great Grid Upgrade",
    start: 2027, end: 2031, approx: true,
    dates: "DCO application accepted 2025; examination closed 10 August 2026; Planning Inspectorate recommendation now with the Secretary of State (decision stage). National Grid targets main construction from 2027.",
    cost: "Not published on project page — see sources",
    summary: "New c. 180 km 400 kV electricity transmission line from Norwich Main substation via Bramford and a new East Anglia Connection Node substation to a new Tilbury North substation, to carry offshore wind power from the East Anglian coast towards demand centres.",
    provides: [
      "c. 180 km of new 400 kV overhead line (with undergrounding in sensitive areas)",
      "New East Anglia Connection Node and Tilbury North substations",
      "Capacity to connect offshore wind and interconnectors in East Anglia"
    ],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Applicant / developer" },
      { name: "Great Grid Partnership — AECOM Arup JV, WSP (design & consenting)", role: "GGP design & consenting partners" },
      { name: "Great Grid Partnership — Laing O'Rourke, Morgan Sindall Infrastructure, Morrison Energy Services, Murphy, Omexom / Taylor Woodrow (OTW)", role: "GGP construction partners (allocation by project not published)" },
      { name: "Planning Inspectorate", role: "Examining authority" },
      { name: "DESNZ (Secretary of State)", role: "Decision maker" },
      { name: "Ofgem", role: "Regulator (ASTI funding)" }
    ],
    point: [52.07, 1.06],
    paths: [[[52.59, 1.27], [52.40, 1.18], [52.20, 1.10], [52.07, 1.06], [51.95, 1.02], [51.88, 1.00], [51.75, 0.75], [51.60, 0.50], [51.49, 0.38]]],
    refs: [
      { title: "Planning Inspectorate — Norwich to Tilbury (EN020027)", url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020027", kind: "gov" },
      { title: "National Grid — Norwich to Tilbury", url: "https://www.nationalgrid.com/electricity-transmission/network-and-infrastructure/infrastructure-projects/norwich-to-tilbury", kind: "official" },
      { title: "National Grid — planning application accepted", url: "https://www.nationalgrid.com/norwich-tilbury-planning-application-accepted-key-energy-milestone", kind: "official" },
      { title: "AECOM — Great Grid Partnership (the nine initial projects)", url: "https://aecom.com/projects/great-grid-partnership-enabling-the-uks-energy-transition/", kind: "other" }
    ]
  },
  {
    id: "sea-link",
    name: "Sea Link (Suffolk – Kent HVDC)",
    type: "energy", status: "planned", region: "England — Suffolk & Kent (subsea)",
    programme: "Great Grid Upgrade",
    start: 2027, end: 2031, approx: true,
    dates: "Development consent granted 30 October 2026. Construction expected from early 2027, with commissioning around 2031.",
    cost: "Not published — see sources",
    summary: "New 2 GW high-voltage direct current link, mostly under the sea, between Suffolk and Kent, with converter stations in each county, to move power around the congested south-east network.",
    provides: [
      "Up to 2 GW of transfer capacity",
      "c. 138 km subsea HVDC cable plus onshore cables",
      "Converter stations in Suffolk and Kent"
    ],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Developer" },
      { name: "DESNZ (Secretary of State)", role: "Granted development consent" },
      { name: "Planning Inspectorate", role: "Examining authority" }
    ],
    point: [51.75, 1.65],
    paths: [[[52.21, 1.50], [52.15, 1.70], [51.90, 1.75], [51.55, 1.60], [51.33, 1.40], [51.30, 1.33]]],
    refs: [
      { title: "GOV.UK — Sea Link development consent decision announced", url: "https://www.gov.uk/government/news/sea-link-development-consent-decision-announced", kind: "gov" },
      { title: "Planning Inspectorate — Sea Link (EN020026)", url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020026", kind: "gov" },
      { title: "National Grid — Sea Link", url: "https://www.nationalgrid.com/the-great-grid-upgrade/sea-link", kind: "official" },
      { title: "Enerdata — UK grants consent to 2 GW Sea Link", url: "https://www.enerdata.net/publications/daily-energy-news/uk-grants-consent-2-gw-sea-link-offshore-high-voltage-connection.html", kind: "other" }
    ]
  },
  {
    id: "bramford-twinstead",
    name: "Bramford to Twinstead reinforcement",
    type: "energy", status: "ongoing", region: "England — Suffolk & Essex",
    programme: "Great Grid Upgrade",
    start: 2024, end: 2030, approx: true,
    dates: "Development consent granted September 2024. Twinstead Green substation works began 2024; route-wide construction from early 2026. National Grid's 2025 newsletter gives 2030 for completion (earlier documents said 2028).",
    cost: "Main works contract c. £363m (Balfour Beatty)",
    summary: "c. 29 km reinforcement of the 400 kV network between Bramford substation (near Ipswich) and Twinstead Tee, including sections of underground cable through the Dedham Vale AONB and Stour Valley, with removal of an existing 132 kV line.",
    provides: [
      "New 400 kV overhead line and c. 11 km of underground cable",
      "New grid supply point substation at Twinstead Green",
      "Removal of c. 25 km of existing 132 kV overhead line"
    ],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Developer" },
      { name: "Balfour Beatty", role: "Main works contractor" },
      { name: "DESNZ (Secretary of State)", role: "Granted development consent" }
    ],
    point: [52.04, 0.88],
    paths: [[[52.07, 1.06], [52.04, 0.95], [52.02, 0.82], [52.02, 0.68]]],
    refs: [
      { title: "Planning Inspectorate — Bramford to Twinstead (EN020002)", url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020002", kind: "gov" },
      { title: "National Grid — Bramford to Twinstead", url: "https://www.nationalgrid.com/the-great-grid-upgrade/bramford-to-twinstead", kind: "official" },
      { title: "Construction Index — Balfour Beatty lands £363m National Grid contract", url: "https://www.theconstructionindex.co.uk/news/view/balfour-beatty-lands-363m-national-grid-contract", kind: "other" }
    ]
  },
  {
    id: "yorkshire-green",
    name: "Yorkshire GREEN",
    type: "energy", status: "ongoing", region: "England — North Yorkshire",
    programme: "Great Grid Upgrade",
    start: 2025, end: 2028,
    dates: "Development consent granted 14 March 2024. Main construction began early 2025. Some new infrastructure expected operational in 2027; all works complete by end of 2028.",
    cost: "c. £400m",
    summary: "Upgrade of the transmission network around York (Shipton, Osbaldwick, Tadcaster area) to move more power — including from offshore wind — from the north to demand centres in the south.",
    provides: [
      "New substations, overhead line sections, underground cables and cable sealing end compounds",
      "Increased north-to-south transfer capacity across Yorkshire"
    ],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Developer" },
      { name: "DESNZ (Secretary of State)", role: "Granted development consent" }
    ],
    point: [53.96, -1.15],
    paths: [[[54.03, -1.20], [53.99, -1.15], [53.96, -1.03]], [[53.99, -1.15], [53.93, -1.22], [53.88, -1.26]]],
    refs: [
      { title: "National Grid — Yorkshire GREEN construction milestones (2026)", url: "https://www.nationalgrid.com/yorkshire-green-reaches-major-construction-milestones-energy-network-upgrade-progresses", kind: "official" },
      { title: "National Grid — Yorkshire GREEN FAQs", url: "https://www.nationalgrid.com/the-great-grid-upgrade/yorkshire-green/frequently-asked-questions", kind: "official" },
      { title: "ACE Infrastructure Intelligence — Yorkshire GREEN milestones", url: "https://www.acenet.co.uk/news/infrastructure-intelligence/yorkshire-green-reaches-major-construction-milestones/", kind: "other" }
    ]
  },
  {
    id: "north-humber-high-marnham",
    name: "North Humber to High Marnham",
    type: "energy", status: "planned", region: "England — East Riding, Lincolnshire & Nottinghamshire",
    programme: "Great Grid Upgrade",
    start: null, end: null, approx: true,
    dates: "Statutory consultation Feb–Apr 2025. DCO application submitted and accepted; now at the pre-examination stage with the Planning Inspectorate.",
    cost: "To be confirmed",
    summary: "Proposed new c. 90 km 400 kV overhead line between Birkhill Wood substation (East Riding of Yorkshire) and High Marnham substation (Nottinghamshire), crossing the Humber.",
    provides: ["c. 90 km of new 400 kV overhead line", "New Birkhill Wood substation", "North–south capacity for offshore wind landing in the Humber region"],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Applicant / developer" },
      { name: "Great Grid Partnership — AECOM Arup JV, WSP (design & consenting)", role: "GGP design & consenting partners" },
      { name: "Great Grid Partnership — Laing O'Rourke, Morgan Sindall Infrastructure, Morrison Energy Services, Murphy, Omexom / Taylor Woodrow (OTW)", role: "GGP construction partners (allocation by project not published)" },
      { name: "Planning Inspectorate", role: "Examining authority" }
    ],
    point: [53.55, -0.62],
    paths: [[[53.81, -0.43], [53.70, -0.55], [53.55, -0.62], [53.40, -0.72], [53.23, -0.79]]],
    refs: [
      { title: "Planning Inspectorate — North Humber to High Marnham (EN020034)", url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020034", kind: "gov" },
      { title: "Planning Inspectorate — Adequacy of Consultation report", url: "https://nsip-documents.planninginspectorate.gov.uk/published-documents/EN020034-000128-Adequacy%20of%20Consultation%20Report.pdf", kind: "gov" },
      { title: "National Grid — Project background document (2023)", url: "https://www.nationalgrid.com/document/348931/download", kind: "official" },
      { title: "AECOM — Great Grid Partnership (the nine initial projects)", url: "https://aecom.com/projects/great-grid-partnership-enabling-the-uks-energy-transition/", kind: "other" }
    ]
  },
  {
    id: "grimsby-walpole",
    name: "Grimsby to Walpole",
    type: "energy", status: "planned", region: "England — Lincolnshire & Norfolk",
    programme: "Great Grid Upgrade",
    start: null, end: null, approx: true,
    dates: "Stage 2 consultation from June 2025; still at pre-application stage. National Grid's indicative timetable showed DCO examination in winter 2027 and a decision in 2028.",
    cost: "To be confirmed",
    summary: "Proposed new c. 140 km 400 kV line from a new Grimsby West substation through Lincolnshire to a new substation in the Walpole area of Norfolk, with new substations to connect offshore wind farms.",
    provides: ["New 400 kV overhead line through Lincolnshire", "New substations at Grimsby West, Walpole and intermediate connection points", "Grid capacity for offshore wind landing on the Lincolnshire coast"],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Developer" },
      { name: "Great Grid Partnership — AECOM Arup JV, WSP (design & consenting)", role: "GGP design & consenting partners" },
      { name: "Great Grid Partnership — Laing O'Rourke, Morgan Sindall Infrastructure, Morrison Energy Services, Murphy, Omexom / Taylor Woodrow (OTW)", role: "GGP construction partners (allocation by project not published)" }
    ],
    point: [53.15, 0.05],
    paths: [[[53.55, -0.15], [53.35, 0.05], [53.15, 0.10], [52.95, 0.05], [52.73, 0.20]]],
    refs: [
      { title: "Planning Inspectorate — Grimsby to Walpole (EN020036)", url: "https://national-infrastructure-consenting.planninginspectorate.gov.uk/projects/EN020036", kind: "gov" },
      { title: "National Grid community newsletter — Stage 2 consultation", url: "https://www.burghlemarsh-tc.gov.uk/wp-content/uploads/Grimsby-to-Walpole-Community-newletter-consulation-2.pdf", kind: "official" },
      { title: "Holmes & Hills — Great Grid Upgrade: Grimsby to Walpole", url: "https://www.holmes-hills.co.uk/news/2024/september/great-grid-upgrade-grimsby-to-walpole/", kind: "other" },
      { title: "AECOM — Great Grid Partnership (the nine initial projects)", url: "https://aecom.com/projects/great-grid-partnership-enabling-the-uks-energy-transition/", kind: "other" }
    ]
  },
  {
    id: "hinkley-connection",
    name: "Hinkley Connection Project (T-pylons)",
    type: "energy", status: "ongoing", region: "England — Somerset",
    programme: "National Grid",
    start: 2018, end: 2026, approx: true,
    dates: "Consented 2016; construction from 2018. World's first T-pylons energised (Bridgwater–Loxton) in 2022–23. Northern section (Sandford–Seabank) energised June 2026; underground cables through the Mendips completed by September 2026.",
    cost: "See sources",
    summary: "57 km 400 kV connection from the new Shurton substation at Hinkley Point C to Seabank substation near Avonmouth, using the world's first T-pylons and undergrounding through the Mendip Hills AONB.",
    provides: ["57 km of new 400 kV connection", "116 T-pylons (first use worldwide)", "Grid connection for Hinkley Point C's 3.2 GW output"],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Developer" }
    ],
    point: [51.30, -2.88],
    paths: [[[51.205, -3.13], [51.13, -3.00], [51.20, -2.95], [51.30, -2.88], [51.33, -2.84], [51.43, -2.78], [51.53, -2.68]]],
    refs: [
      { title: "National Grid — Hinkley Connection northern section energised (2026)", url: "https://www.nationalgrid.com/hinkley-connection-project-reaches-major-milestone-northern-section-energised", kind: "official" },
      { title: "National Grid — Hinkley Connection news", url: "https://www.nationalgrid.com/electricity-transmission/network-and-infrastructure/hinkley-connection/news", kind: "official" }
    ]
  },
  {
    id: "london-power-tunnels-2",
    name: "London Power Tunnels (Phase 2)",
    type: "energy", status: "ongoing", region: "England — South London",
    programme: "National Grid",
    start: 2020, end: 2026, approx: true,
    dates: "Construction from 2020; tunnelling completed with final breakthrough at Eltham. Circuits being energised in stages (New Cross–Hurst, Hurst–Crayford); completion due 2026.",
    cost: "c. £1bn",
    summary: "32.5 km of deep cable tunnels beneath South London between Wimbledon, New Cross, Hurst and Crayford, rewiring the capital's high-voltage network.",
    provides: ["32.5 km of 3 m-diameter cable tunnels", "New 400 kV cable circuits across South London", "Replacement of ageing underground cables"],
    involved: [
      { name: "National Grid Electricity Transmission", role: "Client" },
      { name: "Hochtief Murphy JV", role: "Tunnelling contractor" },
      { name: "AECOM", role: "Engineering support" }
    ],
    point: [51.46, 0.00],
    paths: [[[51.42, -0.21], [51.45, -0.12], [51.475, -0.04], [51.45, 0.05], [51.44, 0.13], [51.455, 0.18]]],
    refs: [
      { title: "National Grid — London Power Tunnels", url: "https://www.nationalgrid.com/electricity-transmission/network-and-infrastructure/infrastructure-projects/london-power-tunnels", kind: "official" },
      { title: "National Grid — tunnelling completes on £1bn project", url: "https://nationalgrid.com/national-grids-london-power-tunnels-breakthrough-completes-ps1-billion-projects-tunnelling-activity", kind: "official" },
      { title: "London Power Tunnels — Wikipedia", url: "https://en.wikipedia.org/wiki/London_Power_Tunnels", kind: "wiki" }
    ]
  },

  /* ───────────────────────────── SCOTTISH WATER ───────────────────────────── */
  {
    id: "sw-investment-2027-33",
    name: "Scottish Water investment programme 2027–2033",
    type: "water", status: "planned", region: "Scotland — nationwide (marker indicative)",
    programme: "Scottish Water",
    start: 2027, end: 2033,
    dates: "Business plan published early 2026 (£13.4bn total, c. £8.1bn capital). WICS Final Determination published 12 November 2026. SR27 runs 1 April 2027 – 31 March 2033.",
    cost: "£7.92bn investment allowed by WICS, 2024-25 prices (charges capped at CPI+2.5%)",
    summary: "Scottish Water's next six-year regulatory period (SR27): maintenance and selective enhancement of pipes, treatment works and sewers across Scotland. About a third will be delivered by 'the Enterprise' (Delivery Vehicle 4) — a long-term partnership of two primary designers and five asset delivery partners.",
    provides: [
      "Renewal of water mains, treatment works and sewer networks",
      "Reduction of spills from storm overflows and improved river water quality",
      "Resilience to drought and climate change"
    ],
    involved: [
      { name: "Scottish Water", role: "Publicly owned water & wastewater utility" },
      { name: "Water Industry Commission for Scotland (WICS)", role: "Economic regulator" },
      { name: "Scottish Government", role: "Owner / sets ministerial objectives" },
      { name: "Stantec", role: "Enterprise primary designer" },
      { name: "AECOM", role: "Enterprise primary designer" },
      { name: "M Group Water", role: "Enterprise asset delivery partner" },
      { name: "Mott MacDonald Bentley", role: "Enterprise asset delivery partner" },
      { name: "Farrans", role: "Enterprise asset delivery partner" },
      { name: "WGM Engineering", role: "Enterprise asset delivery partner" },
      { name: "Ross-Shire Engineering (RSE)", role: "Enterprise asset delivery partner" }
    ],
    point: [56.40, -3.90],
    refs: [
      { title: "WICS — 2027–33 Final Determination (12 Nov 2026)", url: "https://wics.scot/latest/wics-publishes-2027-33-final-determination", kind: "gov" },
      { title: "Scottish Water — confirms Enterprise preferred bidders (Dec 2025)", url: "https://www.scottishwater.co.uk/about-us/news-and-views/2025/12/181225-scottish-water-confirms-preferred-bidders", kind: "official" },
      { title: "New Civil Engineer — Scottish Water details £13.4bn business plan", url: "https://www.newcivilengineer.com/latest/scottish-water-details-13-4bn-business-plan-including-targeted-investments-in-assets-03-03-2026/", kind: "other" },
      { title: "Stantec — named preferred bidder for Scottish Water enterprise", url: "https://www.stantec.com/en/news/2026/scottish-water-names-stantec-preferred-bidder-deliver-multibillion-pound-transformation-water-wastewater-infrastructure", kind: "other" },
      { title: "Scottish Water — Wikipedia", url: "https://en.wikipedia.org/wiki/Scottish_Water", kind: "wiki" }
    ]
  },
  {
    id: "sw-daldowie-bioresources",
    name: "Daldowie Bioresources (West Central Bio-Resource)",
    type: "water", status: "planned", region: "Scotland — Glasgow",
    programme: "Scottish Water",
    start: null, end: null, approx: true,
    dates: "Procurement launched 2024 with an Early Contractor Involvement phase; planning application to follow. Construction dates not yet confirmed.",
    cost: "Estimated up to £415m (tender notice, excl. VAT)",
    summary: "Major upgrade of sludge (bioresources) treatment at Daldowie serving Glasgow and the west of Scotland — one of the largest bioresources investments in the UK — using advanced thermal hydrolysis and digestion.",
    provides: ["New sludge treatment centre for west-central Scotland", "Renewable energy recovery from sewage sludge", "Replacement of ageing treatment assets"],
    involved: [
      { name: "Scottish Water", role: "Client" },
      { name: "m2 JV (incl. Stantec)", role: "Design support" },
      { name: "Cambi", role: "Thermal hydrolysis technology provider" }
    ],
    point: [55.832, -4.115],
    refs: [
      { title: "Scottish Water — Daldowie Bioresources investment project", url: "https://www.scottishwater.co.uk/In-Your-Area/Investments-in-Your-Area/211124-Daldowie-Bioresources", kind: "official" },
      { title: "Find a Tender — West Central Bio-Resource notice", url: "https://www.find-tender.service.gov.uk/Notice/031884-2024", kind: "gov" },
      { title: "Stantec — West Central Bioresource, Daldowie", url: "https://www.stantec.com/uk/projects/w/west-central-bioresource-daldowie-bioresource-treatment-centre.html", kind: "other" }
    ]
  },
  {
    id: "sw-peterhead-ellon",
    name: "Peterhead to Ellon trunk main",
    type: "water", status: "ongoing", region: "Scotland — Aberdeenshire",
    programme: "Scottish Water",
    start: 2023, end: 2026,
    dates: "Work started September 2023. Contractor target for water into supply was June 2026 — check the source for confirmation of completion.",
    cost: "c. £38m (originally announced as £40m)",
    summary: "Replacement of almost 23 km of 1970s trunk water main between Peterhead and Ellon with a larger polyethylene pipe to improve resilience and cut bursts.",
    provides: ["c. 23 km of new 560 mm PE trunk main (replacing 300 mm PVC from 1973)", "More resilient supply for Peterhead and surrounding communities"],
    involved: [
      { name: "Scottish Water", role: "Client" },
      { name: "Caledonia Water Alliance", role: "Delivery partner" },
      { name: "AG Wilson", role: "Contractor" }
    ],
    point: [57.43, -1.95],
    paths: [[[57.50, -1.80], [57.47, -1.88], [57.43, -1.95], [57.40, -2.02], [57.366, -2.08]]],
    refs: [
      { title: "Scottish Water — Peterhead to Ellon water main upgrade", url: "https://www.scottishwater.co.uk/In-Your-Area/Investments-in-Your-Area/310823-Peterhead-to-Ellon-trunk-main", kind: "official" },
      { title: "Scottish Water — £40m upgrade gets underway (2023)", url: "https://www.scottishwater.co.uk/About-Us/News-and-Views/2023/09/050923-Peterhead-Ellon", kind: "official" }
    ]
  },
  {
    id: "sw-seafield",
    name: "Seafield Waste Water Treatment Works improvements",
    type: "water", status: "ongoing", region: "Scotland — Edinburgh",
    programme: "Scottish Water",
    start: 2020, end: 2026, approx: true,
    dates: "Investment committed January 2020; odour and sludge-storage works through 2025–26. A comprehensive redesign of the site is planned post-2030.",
    cost: "£10m+ (current phase)",
    summary: "Improvements at Scotland's largest waste water treatment works, serving Edinburgh, to increase sludge storage, improve resilience and reduce odour affecting Leith and Portobello.",
    provides: ["Additional sludge storage and faster sludge processing", "Reduced odour for surrounding communities", "Treats c. 265 million litres of waste water a day"],
    involved: [
      { name: "Scottish Water", role: "Owner / client" },
      { name: "Veolia", role: "Operator (PFI)" }
    ],
    point: [55.965, -3.143],
    refs: [
      { title: "Scottish Water — Seafield WwTW", url: "https://www.scottishwater.co.uk/seafield", kind: "official" },
      { title: "Scottish Water — Seafield investment leaflet", url: "https://www.scottishwater.co.uk/-/media/ScottishWater/Document-Hub/In-Your-Area/Investments/Seafield/121022SeafieldLeaflet.pdf", kind: "official" }
    ]
  },
  {
    id: "sw-ceramic-membrane-turriff",
    name: "Ceramic Membrane Programme — Turriff WTW",
    type: "water", status: "ongoing", region: "Scotland — Aberdeenshire (programme Scotland-wide)",
    programme: "Scottish Water",
    start: 2025, end: 2033, approx: true,
    dates: "Framework procured 2024–25 (period 2025–2033); Turriff Ceramic Membrane Water Treatment Works is Phase 1.",
    cost: "Framework up to £800m",
    summary: "National programme to build ceramic membrane water treatment plants, starting at Turriff, following Scottish Water's first ceramic membrane works at Bonnycraig (Peebles) in 2022.",
    provides: ["New ceramic membrane water treatment works at Turriff", "Further membrane plants across Scotland under the framework"],
    involved: [
      { name: "Scottish Water", role: "Client" },
      { name: "Ross-Shire Engineering (RSE)", role: "Framework contractor (design & build)" }
    ],
    point: [57.54, -2.46],
    refs: [
      { title: "Smart Water Magazine — £800m ceramic membrane framework awarded to RSE", url: "https://smartwatermagazine.com/news/smart-water-magazine/scottish-water-awards-ps800-million-ceramic-membrane-framework-ross-shire", kind: "other" },
      { title: "Find a Tender — Ceramic Membrane Programme notice", url: "https://www.find-tender.service.gov.uk/Notice/035491-2024", kind: "gov" },
      { title: "RSE — Turriff WTW update", url: "https://www.rsewater.com/news/new-mcc-and-modular-building-arrives-at-turriff-wtw/", kind: "other" }
    ]
  },
  {
    id: "sw-dundee-drought",
    name: "Dundee Emergency Drought Mitigation Programme",
    type: "water", status: "ongoing", region: "Scotland — Angus & Dundee",
    programme: "Scottish Water",
    start: 2025, end: 2026, approx: true,
    dates: "Launched after very low reservoir levels in 2025 (Backwater/Lintrathen c. 40% below average in Oct 2025). Completion date not published.",
    cost: "See sources",
    summary: "Package of projects to reduce drought risk for raw water from the Backwater and Lintrathen reservoirs, which supply around 300,000 customers in Dundee and Angus.",
    provides: [
      "1.8 km, 400 mm pipeline and intake from the River Isla to Lintrathen Loch (subject to SEPA authorisation)",
      "Revival of Borrowfield borehole to supply Montrose and reduce reliance on Lintrathen"
    ],
    involved: [
      { name: "Scottish Water", role: "Client" },
      { name: "SEPA", role: "Abstraction authorisation" }
    ],
    point: [56.68, -3.18],
    refs: [
      { title: "Water Projects Online — Dundee Emergency Drought Mitigation Programme", url: "https://waterprojectsonline.com/?p=32650", kind: "other" },
      { title: "Scottish Water — Customers in Tayside urged to save water (Oct 2025)", url: "https://www.scottishwater.co.uk/About-Us/News-and-Views/2025/10/161025-Customers-in-Tayside-urged-to-save-water", kind: "official" }
    ]
  },
  {
    id: "sw-shieldhall-tunnel",
    name: "Shieldhall Tunnel",
    type: "water", status: "completed", region: "Scotland — Glasgow",
    programme: "Scottish Water",
    start: 2014, end: 2018,
    dates: "Work began mid-2014; tunnelling completed October 2017; handed over and operational July 2018.",
    cost: "c. £100m",
    summary: "Scotland's largest waste water tunnel: 3.1 miles (5 km) long and 4.7 m in diameter beneath south Glasgow, storing storm and waste water to reduce flooding and overflow spills into the River Clyde.",
    provides: ["c. 90,000 m³ of storm/waste water storage", "Fewer combined sewer overflow discharges to the Clyde", "Reduced sewer flooding in south Glasgow"],
    involved: [
      { name: "Scottish Water", role: "Client" },
      { name: "VINCI Construction Grands Projets & Costain", role: "Design & build JV" }
    ],
    point: [55.84, -4.30],
    paths: [[[55.857, -4.360], [55.845, -4.320], [55.838, -4.290], [55.830, -4.270]]],
    refs: [
      { title: "VINCI — handover of Shieldhall Tunnel, Glasgow", url: "https://www.vinci.com/en/newsroom/news/handover-shieldhall-tunnel-glasgow", kind: "other" },
      { title: "ICE — Shieldhall Tunnel", url: "https://www.ice.org.uk/what-is-civil-engineering/infrastructure-projects/shieldhall-tunnel", kind: "other" }
    ]
  },
  {
    id: "sw-glasgow-smart-canal",
    name: "Glasgow Smart Canal (North Glasgow Integrated Water Management)",
    type: "flood", status: "completed", region: "Scotland — Glasgow",
    programme: "Scottish Water",
    start: 2018, end: 2020, approx: true,
    dates: "Completed January 2020; first connection to new housing (Sighthill) 2021.",
    cost: "c. £17m",
    summary: "Europe's first 'smart canal': sensors and weather forecasting lower the Forth & Clyde Canal by up to 10 cm before heavy rain, creating surface-water storage that unlocks development land in north Glasgow.",
    provides: ["Surface-water drainage capacity for 110 ha of north Glasgow", "Enables 3,000+ new homes", "Reduced flood risk"],
    involved: [
      { name: "Metropolitan Glasgow Strategic Drainage Partnership", role: "Partnership" },
      { name: "Scottish Water", role: "Partner — vests & maintains connected pipes / SUDS" },
      { name: "Glasgow City Council", role: "Partner" },
      { name: "Scottish Canals", role: "Partner — canal owner" }
    ],
    point: [55.875, -4.26],
    refs: [
      { title: "Glasgow City Council — Metropolitan Glasgow Strategic Drainage Partnership", url: "https://www.glasgow.gov.uk/article/2554/Metropolitan-Glasgow-Strategic-Drainage-Partnership", kind: "gov" },
      { title: "Glasgow City Council — Glasgow's Smart Canal is a first for Europe", url: "https://www.glasgow.gov.uk/article/3649/Glasgow-s-Smart-Canal-is-a-first-for-Europe", kind: "gov" }
    ]
  }

];

/* Cross-programme sources shown in the "About the data" panel */
/*
 * Organisation groups for the organisation filter. Each "involved" entry is
 * matched against these patterns so that e.g. "National Grid Electricity
 * Transmission" and "National Grid Ventures" both count as "National Grid".
 * An entry can match several groups (e.g. a JV naming several firms).
 * Entries that match no group are listed under their own name.
 */
window.ORG_GROUPS = [
  { name: "National Grid",            match: /national grid/i },
  { name: "Scottish Water",           match: /scottish water/i },
  { name: "Network Rail",             match: /network rail|ewr alliance/i },
  { name: "Transport for London",     match: /transport for london|\btfl\b|crossrail ltd/i },
  { name: "Department for Transport", match: /department for transport/i },
  { name: "DESNZ",                    match: /desnz/i },
  { name: "National Highways",        match: /national highways|highways england/i },
  { name: "Environment Agency",       match: /environment agency/i },
  { name: "Transport Scotland",       match: /transport scotland/i },
  { name: "Planning Inspectorate",    match: /planning inspectorate/i },
  { name: "Ofgem",                    match: /ofgem/i },
  { name: "HS2 Ltd",                  match: /hs2 ltd/i },
  { name: "EDF",                      match: /\bedf\b/i },
  { name: "SSE / SSEN",               match: /\bsse\b|ssen/i },
  { name: "SP Energy Networks / ScottishPower", match: /sp energy|scottishpower/i },
  { name: "Ørsted",                   match: /ørsted/i },
  { name: "Equinor",                  match: /equinor/i },
  { name: "bp",                       match: /^bp$/i },
  { name: "Balfour Beatty",           match: /balfour beatty/i },
  { name: "Costain",                  match: /costain/i },
  { name: "Skanska",                  match: /skanska/i },
  { name: "VINCI",                    match: /vinci/i },
  { name: "Laing O'Rourke",           match: /laing o'rourke/i },
  { name: "Ferrovial",                match: /ferrovial/i },
  { name: "BAM",                      match: /\bbam\b/i },
  { name: "Bouygues",                 match: /bouygues/i },
  { name: "Murphy",                   match: /murphy/i },
  { name: "Siemens",                  match: /siemens/i },
  { name: "Hitachi",                  match: /hitachi/i },
  { name: "GE Vernova",               match: /ge vernova/i },
  { name: "Prysmian",                 match: /prysmian/i },
  { name: "Stantec",                  match: /stantec/i },
  { name: "Atkins",                   match: /atkins/i },
  { name: "Carillion",                match: /carillion/i },
  { name: "NISTA",                    match: /\bnista\b/i },
  { name: "Ofwat",                    match: /ofwat/i },
  { name: "Great British Energy",     match: /great british energy/i },
  { name: "Kier",                     match: /\bkier\b/i },
  { name: "Morgan Sindall",           match: /morgan sindall/i },
  { name: "Galliford Try",            match: /galliford/i },
  { name: "Mace",                     match: /\bmace\b/i },
  { name: "Amey",                     match: /\bamey\b/i },
  { name: "Sir Robert McAlpine",      match: /mcalpine/i },
  { name: "Arup",                     match: /\barup\b/i },
  { name: "AECOM",                    match: /aecom/i },
  { name: "Jacobs",                   match: /jacobs/i },
  { name: "Mott MacDonald",           match: /mott macdonald/i },
  { name: "WSP",                      match: /\bwsp\b/i },
  { name: "Thames Water",             match: /thames water/i },
  { name: "Anglian Water",            match: /anglian water/i },
  { name: "M Group",                  match: /\bm group\b|morrison (water|energy|utility)/i },
  { name: "Farrans",                  match: /farrans/i },
  { name: "Ross-Shire Engineering (RSE)", match: /ross-shire|\brse\b/i },
  { name: "WGM Engineering",          match: /\bwgm\b/i },
  { name: "OTW (Omexom / Taylor Woodrow)", match: /omexom|taylor woodrow|\botw\b/i }
];

window.GENERAL_SOURCES = [
  { title: "National Grid — The Great Grid Upgrade (programme overview)", url: "https://www.nationalgrid.com/the-great-grid-upgrade", kind: "official" },
  { title: "Scottish Water — Investments in your area", url: "https://www.scottishwater.co.uk/In-Your-Area/Investments-in-Your-Area", kind: "official" },
  { title: "NISTA — Government Major Projects Portfolio data", url: "https://www.gov.uk/government/collections/major-projects-data", kind: "gov" },
  { title: "National Infrastructure and Service Transformation Authority (NISTA)", url: "https://www.gov.uk/government/organisations/national-infrastructure-and-service-transformation-authority", kind: "gov" }
];
