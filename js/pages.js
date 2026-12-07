/*
 * Tab routing + renderers for the non-map pages (Alliances, Organisations,
 * Strategy & policy). Content lives in data/alliances.js, data/organisations.js
 * and data/strategies.js. These pages are OUTLINE drafts: anything tagged
 * "TO RESEARCH", "TBC" or `verify: true` is a placeholder.
 */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TYPES = window.INFRA_TYPES, P = window.PROJECTS;
  const byId = Object.fromEntries(P.map(p => [p.id, p]));

  /* Highlight placeholders: "TO RESEARCH", "TO VERIFY", "TBC", "(verify)" */
  const mark = s => esc(s)
    .replace(/\b(TO RESEARCH|TO VERIFY)\b/g, '<span class="todo">$1</span>')
    .replace(/^TBC\b/, '<span class="todo">TBC</span>')
    .replace(/\((verify[^)]*)\)/gi, '<span class="todo">$1</span>');
  const verifyTag = v => v ? ' <span class="todo">verify</span>' : "";
  const links = refs => (refs && refs.length)
    ? `<div class="links">${refs.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>`).join("")}</div>`
    : `<div class="links"><span class="todo">sources to add</span></div>`;
  const draft = (what) => `<div class="draft">⚠️ <div><b>Partly verified.</b> ${what} Items tagged <span class="todo">to research</span> / <span class="todo">verify</span> / <span class="todo">TBC</span> are placeholders still to be researched and sourced.</div></div>`;
  const sectorDots = arr => (arr || []).map(k => TYPES[k] ? `<span title="${esc(TYPES[k].label)}"><span class="sector-dot" style="background:${TYPES[k].color}"></span>${esc(TYPES[k].label)}</span>` : "").join(" &nbsp;");

  /* projects in the dashboard linked to an org group */
  const projectsFor = group => group ? P.filter(p => p._orgs && p._orgs.has(group)) : [];

  /* ───────────────────────── Alliances ───────────────────────── */
  function renderAlliances() {
    const A = window.ALLIANCES, p13 = A.project13;
    return `<div class="pg">
      ${draft("Pillar names, roles, adopters and example members were checked against published sources in December 2026. The one-line pillar descriptions are still paraphrases, because the Project 13 site blocks automated access.")}

      <h2>What is Project 13?${verifyTag(p13.verify)}</h2>
      <p>${esc(p13.summary)}</p>
      <div class="grid" style="margin-top:12px">${p13.keyIdeas.map(t => `<div class="card">${esc(t)}</div>`).join("")}</div>
      ${links(A.intro.sources)}

      <h2>The five pillars</h2>
      <div class="grid">${p13.pillars.map((x, i) => `<div class="card"><div class="k">Pillar ${i + 1}</div><h3>${esc(x.name)}${verifyTag(x.verify)}</h3><div class="muted">${esc(x.text)}</div></div>`).join("")}</div>

      <h2>Roles in an enterprise${verifyTag(p13.rolesVerify)}</h2>
      <table class="tbl"><thead><tr><th style="width:180px">Role</th><th>Purpose</th></tr></thead>
        <tbody>${p13.roles.map(r => `<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.text)}</td></tr>`).join("")}</tbody></table>

      <h2>Transactional vs alliance vs enterprise</h2>
      <table class="tbl"><thead><tr><th style="width:160px"></th>${A.models.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${A.models.rows.map(r => `<tr><td><b>${esc(r.label)}</b></td>${r.cells.map(c => `<td>${mark(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="muted" style="font-size:12px;margin-top:6px">${mark(A.models.note)}</p>

      <h2>Enterprises & alliances in UK infrastructure</h2>
      <div class="grid">${A.examples.map(x => {
        const t = TYPES[x.sector];
        const projs = x.projects.filter(id => byId[id]);
        return `<div class="card">
          <div class="k">${t ? `<span class="sector-dot" style="background:${t.color}"></span>${esc(t.label)}` : ""}</div>
          <h3>${esc(x.name)}</h3>
          <div class="muted" style="margin-bottom:6px">${esc(x.summary)}</div>
          <div><span class="muted">Owner:</span> ${mark(x.owner)}</div>
          <div><span class="muted">Members:</span> ${mark(x.members)}</div>
          <div><span class="muted">Project 13:</span> ${mark(x.p13)}</div>
          ${(projs.length || x.client) ? `<div class="actions">${x.client ? `<button class="btn" data-view-link="${x.client}">Full client page →</button>` : ""}${projs.map(id => `<button class="btn" data-project="${id}">📍 ${esc(byId[id].name)}</button>`).join("")}</div>` : ""}
          ${links(x.refs)}
        </div>`;
      }).join("")}</div>

      <h2>Benefits & challenges</h2>
      <div class="grid" style="grid-template-columns:1fr 1fr">
        <div class="card"><div class="k">Benefits</div><ul>${A.benefits.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div class="card"><div class="k">Challenges</div><ul>${A.challenges.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      </div>

      <h2>Research backlog for this page</h2>
      <ul>${A.todo.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>`;
  }

  /* ───────────────────────── Organisations ───────────────────────── */
  const orgState = { cat: "all", q: "", view: "diagram", sector: "all", pinned: null };

  /* Diagram lanes, top → bottom */
  const LANES = [
    { label: "Government & policy",        sub: "Set strategy & fund",      cats: ["gov"] },
    { label: "Regulators & consenting",    sub: "Regulate & approve",       cats: ["regulator"] },
    { label: "Clients",                    sub: "Public bodies & asset owners", cats: ["delivery", "owner"] },
    { label: "Tier 1 contractors",         sub: "Build",                    cats: ["contractor"] },
    { label: "Consultancies",              sub: "Design & manage",          cats: ["consultant"] }
  ];
  const EDGE = {
    sponsors:  { label: "Sponsors / owns",            color: "#9c9c9c", dash: null },
    regulates: { label: "Regulates",                  color: "#9887ef", dash: "5 4" },
    consents:  { label: "Examines planning consents", color: "#9887ef", dash: "1 4" },
    shared:    { label: "Shared projects on the map (thicker = more)", color: "#338ced", dash: null }
  };
  const SECTOR_ORDER = ["rail", "road", "water", "flood", "energy", "ccus", "aviation", "health"];
  const sectorRank = o => { const i = SECTOR_ORDER.indexOf((o.sectors || [])[0]); return i < 0 ? 99 : i; };

  /* Build nodes + edges for the current sector filter */
  function orgGraph() {
    const sec = orgState.sector;
    const ORGS = window.ORGANISATIONS;
    const inSector = o => sec === "all" || !(o.sectors || []).length || o.sectors.includes(sec) ||
      projectsFor(o.group).some(p => p.type === sec);
    const nodes = ORGS.filter(inSector).map(o => ({ o, id: o.name, label: o.short || o.name,
      lane: LANES.findIndex(l => l.cats.includes(o.category)),
      projs: projectsFor(o.group).filter(p => sec === "all" || p.type === sec) }));
    const byName = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = [];
    (window.ORG_RELATIONS || []).forEach(r => {
      if (byName[r.from] && byName[r.to]) edges.push({ a: byName[r.from], b: byName[r.to], type: r.type, w: 1.4 });
    });
    // derived: clients ↔ suppliers sharing dashboard projects
    const clients = nodes.filter(n => n.lane === 2), suppliers = nodes.filter(n => n.lane >= 3);
    clients.forEach(c => suppliers.forEach(s => {
      const shared = c.projs.filter(p => s.projs.includes(p));
      if (shared.length) edges.push({ a: c, b: s, type: "shared", shared, w: 0.8 + shared.length * 0.9 });
    }));
    return { nodes, edges };
  }

  function renderOrgDiagramShell() {
    const avail = SECTOR_ORDER.filter(k => TYPES[k]);
    return `
      <div class="pillbar" id="org-sectors">
        <span class="muted" style="align-self:center;font-size:12px;margin-right:4px">Sector:</span>
        <button data-sector="all" aria-pressed="${orgState.sector === "all"}">All</button>
        ${avail.map(k => `<button data-sector="${k}" aria-pressed="${orgState.sector === k}"><span class="sector-dot" style="background:${TYPES[k].color}"></span>${esc(TYPES[k].label)}</button>`).join("")}
      </div>
      <div class="diag-legend">
        ${Object.values(EDGE).map(e => `<span><svg width="30" height="10"><line x1="0" y1="5" x2="30" y2="5" stroke="${e.color}" stroke-width="2" ${e.dash ? `stroke-dasharray="${e.dash}"` : ""}/></svg>${esc(e.label)}</span>`).join("")}
        <span><span class="lg-node"></span>Public body</span>
        <span><span class="lg-node priv"></span>Private / regulated company</span>
        <span class="muted">Hover to trace links · click to pin details</span>
      </div>
      <div class="diag-wrap"><div id="orgdiag"></div><aside id="orgdetail" class="diag-detail"></aside></div>`;
  }

  /* measure text for pill widths */
  const ctx = document.createElement("canvas").getContext("2d");
  const textW = t => { ctx.font = "600 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, sans-serif"; return ctx.measureText(t).width; };

  function drawOrgDiagram() {
    const host = $("#orgdiag"); if (!host) return;
    const { nodes, edges } = orgGraph();
    const W = Math.max(640, host.clientWidth), X0 = 12, X1 = W - 12;
    const PILL_H = 26, ROW_GAP = 10, COL_GAP = 8, LANE_TOP = 34, LANE_BOT = 16;
    let y = 0; const laneBoxes = [];
    // neighbours in lanes above, for barycentre ordering (reduces crossings)
    const above = n => edges.filter(e => (e.a === n && e.b.lane < n.lane) || (e.b === n && e.a.lane < n.lane)).map(e => e.a === n ? e.b : e.a);
    LANES.forEach((lane, li) => {
      const ns = nodes.filter(n => n.lane === li);
      ns.forEach(n => { const up = above(n).filter(m => m.cx != null);
        n.key = up.length ? up.reduce((s, m) => s + m.cx, 0) / up.length : null; });
      const fallback = X0 + (X1 - X0) / 2;
      ns.sort((a, b) => li === 0
        ? sectorRank(a.o) - sectorRank(b.o) || a.label.localeCompare(b.label)
        : (a.key ?? fallback) - (b.key ?? fallback) || sectorRank(a.o) - sectorRank(b.o));
      // wrap into rows
      const rows = [[]]; let rowW = 0;
      ns.forEach(n => {
        n.w = Math.ceil(textW(n.label)) + 28;
        if (rowW + n.w > X1 - X0 && rows[rows.length - 1].length) { rows.push([]); rowW = 0; }
        rows[rows.length - 1].push(n); rowW += n.w + COL_GAP;
      });
      const top = y; y += LANE_TOP;
      rows.forEach(r => {
        const total = r.reduce((s, n) => s + n.w, 0) + COL_GAP * (r.length - 1);
        let x = X0 + (X1 - X0 - total) / 2;
        r.forEach(n => { n.x = x; n.y = y; n.cx = x + n.w / 2; x += n.w + COL_GAP; });
        y += PILL_H + ROW_GAP;
      });
      y += LANE_BOT - ROW_GAP;
      if (!ns.length) y += 10;
      laneBoxes.push({ top, h: y - top, lane });
    });
    const H = y;

    const edgePath = e => {
      if (e.a.lane === e.b.lane) {               // same lane: small arc above both pills
        const ax = e.a.cx, bx = e.b.cx, y0 = Math.min(e.a.y, e.b.y), lift = 14 + Math.abs(bx - ax) * 0.08;
        return `M${ax},${e.a.y} C${ax},${y0 - lift} ${bx},${y0 - lift} ${bx},${e.b.y}`;
      }
      let [a, b] = e.a.lane <= e.b.lane ? [e.a, e.b] : [e.b, e.a];
      const ax = a.cx, ay = a.y + PILL_H, bx = b.cx, by = b.y, dy = Math.max(30, (by - ay) * 0.5);
      return `M${ax},${ay} C${ax},${ay + dy} ${bx},${by - dy} ${bx},${by}`;
    };
    const sectorColor = n => TYPES[(n.o.sectors || [])[0]]?.color || "#6f7076";

    host.innerHTML = `<svg class="diag" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram of organisations from government to contractors and the links between them">
      ${laneBoxes.map((b, i) => `<rect x="0" y="${b.top}" width="${W}" height="${b.h}" class="lane ${i % 2 ? "odd" : ""}"/>`).join("")}
      <g class="edges">${edges.map((e, i) => `<path d="${edgePath(e)}" data-e="${i}" class="edge ${e.type}" stroke="${EDGE[e.type].color}" stroke-width="${e.w}" ${EDGE[e.type].dash ? `stroke-dasharray="${EDGE[e.type].dash}"` : ""} fill="none"/>`).join("")}</g>
      <g class="nodes">${nodes.map((n, i) => `<g class="node ${n.o.category === "owner" || n.lane >= 3 ? "priv" : ""}" data-n="${i}" tabindex="0" role="button" aria-label="${esc(n.o.name)}">
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${PILL_H}" rx="13"/>
        <circle cx="${n.x + 12}" cy="${n.y + PILL_H / 2}" r="4" fill="${sectorColor(n)}"/>
        <text x="${n.x + 21}" y="${n.y + PILL_H / 2 + 4}">${esc(n.label)}</text></g>`).join("")}</g>
      <g class="lane-labels">${laneBoxes.map(b => `<text x="14" y="${b.top + 20}" class="lane-t">${esc(b.lane.label.toUpperCase())}<tspan class="lane-s" dx="8">${esc(b.lane.sub)}</tspan></text>`).join("")}</g>
    </svg>`;

    const svg = host.querySelector("svg");
    const neighbours = i => {
      const n = nodes[i], es = new Set(), ns = new Set([i]);
      edges.forEach((e, k) => { if (e.a === n || e.b === n) { es.add(k); ns.add(nodes.indexOf(e.a === n ? e.b : e.a)); } });
      return { es, ns };
    };
    const highlight = i => {
      if (i == null) { svg.classList.remove("focus"); svg.querySelectorAll(".on").forEach(el => el.classList.remove("on")); return; }
      const { es, ns } = neighbours(i);
      svg.classList.add("focus");
      svg.querySelectorAll(".edge").forEach(el => el.classList.toggle("on", es.has(+el.dataset.e)));
      svg.querySelectorAll(".node").forEach(el => el.classList.toggle("on", ns.has(+el.dataset.n)));
    };
    const detail = i => {
      const box = $("#orgdetail");
      if (i == null) {
        box.innerHTML = `<div class="muted" style="font-size:12px">
          <b style="color:var(--text-primary)">${nodes.length}</b> organisations · <b style="color:var(--text-primary)">${edges.length}</b> links shown.<br><br>
          Click an organisation to see who it's linked to and its projects on the map.<br><br>
          Links between clients and suppliers come from shared projects on the map, so they only appear where those projects have been added.</div>`;
        return;
      }
      const n = nodes[i], o = n.o;
      const rel = (type, dir) => edges.filter(e => e.type === type && (dir === "out" ? e.a === n : e.b === n)).map(e => dir === "out" ? e.b : e.a);
      const group = (title, list) => list.length ? `<div class="k" style="margin-top:10px">${title}</div><div>${list.map(m => esc(m.label)).join(", ")}</div>` : "";
      const sharedEs = edges.filter(e => e.type === "shared" && (e.a === n || e.b === n));
      box.innerHTML = `<button class="back" id="diag-unpin" style="float:right">✕</button>
        <div class="k">${esc(window.ORG_CATEGORIES[o.category].label)}</div>
        <h3 style="margin:2px 0 6px">${esc(o.name)}</h3>
        <div class="muted" style="font-size:12px">${mark(o.role)}</div>
        <div style="margin-top:8px;font-size:12px">${sectorDots(o.sectors) || '<span class="muted">Cross-sector</span>'}</div>
        <div style="margin-top:8px;font-size:12px"><span class="muted">Size:</span> ${mark(o.size)} &nbsp; <span class="muted">Pipeline:</span> ${mark(o.pipeline)}${o.src ? ` <a href="${esc(o.src.url)}" target="_blank" rel="noopener" title="${esc(o.src.title)}" style="font-size:11px">source ↗</a>` : ""}</div>
        ${group("Sponsored / owned by", rel("sponsors", "in"))}
        ${group("Sponsors / owns", rel("sponsors", "out"))}
        ${group("Regulated by", [...rel("regulates", "in"), ...rel("consents", "in")])}
        ${group("Regulates / consents", [...rel("regulates", "out"), ...rel("consents", "out")])}
        ${sharedEs.length ? `<div class="k" style="margin-top:10px">Works with (shared projects)</div>
          <ul class="shared">${sharedEs.sort((x, y) => y.shared.length - x.shared.length).map(e => {
            const m = e.a === n ? e.b : e.a;
            return `<li><b>${esc(m.label)}</b> <span class="muted">— ${e.shared.map(p => esc(p.name)).join("; ")}</span></li>`; }).join("")}</ul>` : ""}
        <div class="actions" style="margin-top:12px">
          ${n.projs.length ? `<button class="btn" data-org="${esc(o.group)}">📍 ${n.projs.length} project${n.projs.length > 1 ? "s" : ""} on map</button>` : ""}
          <a class="btn" href="${esc(o.url)}" target="_blank" rel="noopener">Website ↗</a>
        </div>`;
    };

    svg.addEventListener("mouseover", e => { const g = e.target.closest(".node"); if (g) highlight(+g.dataset.n); });
    svg.addEventListener("mouseout", e => { if (e.target.closest(".node") && !e.relatedTarget?.closest?.(".node")) highlight(orgState.pinnedIdx ?? null); });
    const pin = i => {
      orgState.pinned = i == null ? null : nodes[i].id; orgState.pinnedIdx = i;
      svg.querySelectorAll(".node").forEach(el => el.classList.toggle("pinned", +el.dataset.n === i));
      highlight(i); detail(i);
    };
    svg.addEventListener("click", e => { const g = e.target.closest(".node"); pin(g ? +g.dataset.n : null); });
    svg.addEventListener("keydown", e => { const g = e.target.closest(".node"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pin(+g.dataset.n); } });
    $("#orgdetail").onclick = e => { if (e.target.closest("#diag-unpin")) pin(null); };
    const keep = nodes.findIndex(n => n.id === orgState.pinned);
    pin(keep >= 0 ? keep : null);
  }

  function renderOrgList() {
    const CATS = window.ORG_CATEGORIES, ORGS = window.ORGANISATIONS;
    const list = ORGS.filter(o => (orgState.cat === "all" || o.category === orgState.cat) &&
      (!orgState.q || (o.name + " " + o.role).toLowerCase().includes(orgState.q)));
    const sections = Object.entries(CATS).filter(([k]) => orgState.cat === "all" || orgState.cat === k);
    return `
      <div class="pillbar" id="org-cats">
        <button data-cat="all" aria-pressed="${orgState.cat === "all"}">All (${ORGS.length})</button>
        ${Object.entries(CATS).map(([k, c]) => `<button data-cat="${k}" aria-pressed="${orgState.cat === k}">${esc(c.label)} (${ORGS.filter(o => o.category === k).length})</button>`).join("")}
      </div>
      <input type="search" id="orgpage-q" placeholder="Search organisations…" value="${esc(orgState.q)}" style="max-width:360px;width:100%;padding:8px 10px;background:var(--surface-2);border:1px solid var(--border);border-radius:6px;color:var(--text-primary)">
      ${sections.map(([k, c]) => {
        const rows = list.filter(o => o.category === k);
        if (!rows.length) return "";
        return `<h2>${esc(c.label)} <span class="muted" style="font-weight:400;font-size:13px">— ${esc(c.desc)}</span></h2>
        <table class="tbl"><thead><tr>
          <th style="width:220px">Organisation</th><th>Role / what they do</th><th style="width:150px">Sectors</th>
          <th style="width:110px">Size / value</th><th style="width:180px">Pipeline</th><th style="width:200px">In this dashboard</th></tr></thead>
          <tbody>${rows.map(o => {
            const projs = projectsFor(o.group);
            return `<tr>
              <td><b>${esc(o.name)}</b><br><a href="${esc(o.url)}" target="_blank" rel="noopener" style="font-size:12px">Website ↗</a></td>
              <td>${mark(o.role)}</td>
              <td style="font-size:12px">${sectorDots(o.sectors) || '<span class="muted">Cross-sector</span>'}</td>
              <td>${mark(o.size)}</td>
              <td>${mark(o.pipeline)}${o.src ? ` <a href="${esc(o.src.url)}" target="_blank" rel="noopener" title="${esc(o.src.title)}" style="font-size:11px">source ↗</a>` : ""}</td>
              <td>${projs.length
                ? `<button class="btn" data-org="${esc(o.group)}">📍 ${projs.length} project${projs.length > 1 ? "s" : ""} on map</button>
                   <div class="muted" style="font-size:11px;margin-top:4px">${projs.slice(0, 4).map(p => esc(p.name)).join("; ")}${projs.length > 4 ? "…" : ""}</div>`
                : '<span class="muted">—</span>'}</td>
            </tr>`;
          }).join("")}</tbody></table>`;
      }).join("") || '<p class="muted">No organisations match.</p>'}`;
  }

  function renderOrgs() {
    return `<div class="pg ${orgState.view === "diagram" ? "wide" : ""}">
      ${draft("Size and pipeline figures were added in December 2026 where a source was found (see the source links); the rest are still TBC.")}
      <div class="seg" id="org-view" role="tablist" aria-label="Organisation view">
        <button data-oview="diagram" aria-pressed="${orgState.view === "diagram"}">◇ Diagram</button>
        <button data-oview="list" aria-pressed="${orgState.view === "list"}">☰ List</button>
      </div>
      ${orgState.view === "diagram" ? renderOrgDiagramShell() : renderOrgList()}
      <h2>Research backlog for this page</h2>
      <ul>
        <li>Capture revenue / budget, order book and headcount for each organisation from latest annual reports (cite each figure).</li>
        <li>Add each contractor's key frameworks and live contracts (e.g. AMP8 water frameworks, HS2, Great Grid Partnership) — these would add contract links to the diagram beyond shared map projects.</li>
        <li>Add remaining water companies, DNOs, airport owners, and devolved bodies individually.</li>
        <li>Consider charts: order book by contractor; public capital budget by department.</li>
      </ul>
    </div>`;
  }

  /* ───────────────────────── Strategy & policy ───────────────────────── */
  const stratState = { theme: "all" };
  function renderStrategy() {
    const TH = window.STRATEGY_THEMES, S = window.STRATEGIES;
    const themes = Object.entries(TH).filter(([k]) => stratState.theme === "all" || stratState.theme === k);
    return `<div class="pg">
      ${draft("Dates, status and headline figures were checked against sources in December 2026. Fast-moving items (Thames Water, the Railways Bill, water reform) will date quickly.")}
      <div class="pillbar" id="strat-themes">
        <button data-theme="all" aria-pressed="${stratState.theme === "all"}">All (${S.length})</button>
        ${Object.entries(TH).map(([k, t]) => `<button data-theme="${k}" aria-pressed="${stratState.theme === k}"><span class="sector-dot" style="background:${t.color}"></span>${esc(t.label)} (${S.filter(s => s.theme === k).length})</button>`).join("")}
      </div>

      <h2>On the horizon</h2>
      <ul class="horizon">${window.HORIZON.filter(h => stratState.theme === "all" || h.theme === stratState.theme)
        .map(h => `<li style="--c:${TH[h.theme].color}"><span class="when">${mark(h.when)}</span>${esc(h.what)}</li>`).join("") || '<li class="muted">Nothing listed for this theme yet.</li>'}</ul>
      <p class="muted" style="font-size:12px">Horizon items are indicative and still to be dated and sourced.</p>

      ${themes.map(([k, t]) => {
        const items = S.filter(s => s.theme === k);
        if (!items.length) return "";
        return `<h2><span class="sector-dot" style="background:${t.color}"></span> ${esc(t.label)}</h2>
        <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${items.map(s => `
          <div class="card theme-bar" style="--c:${t.color}">
            <div class="k"><span class="pill-kind">${esc(s.kind)}</span> &nbsp;${esc(s.date)}${verifyTag(s.verify)}</div>
            <h3>${esc(s.title)}</h3>
            <div class="muted" style="font-size:12px;margin-bottom:6px">Status: ${mark(s.status)}</div>
            <div>${esc(s.summary)}</div>
            <div style="margin-top:8px"><span class="k" style="display:inline">Industry impact:</span> ${mark(s.impact)}</div>
            ${links(s.refs)}
          </div>`).join("")}</div>`;
      }).join("")}

      <h2>Research backlog for this page</h2>
      <ul>
        <li>Summarise each document's key commitments and figures with page-level citations.</li>
        <li>Confirm statuses (Royal Assent / commencement dates, determinations, appeals).</li>
        <li>Add devolved strategies (Infrastructure Investment Plan for Scotland, Wales, NI) and sector plans (e.g. NESO SSEP, Network Rail CP7/CP8).</li>
        <li>Turn the horizon list into a dated timeline linked to sources.</li>
      </ul>
    </div>`;
  }

  /* ───────────────────────── Client focus pages ───────────────────────── */
  const STATUS_LABEL = { ongoing: "Ongoing", planned: "Planned", completed: "Completed", cancelled: "Cancelled" };
  let miniMap = null;

  function renderClient(key) {
    const C = window.CLIENTS[key], E = C.enterprise;
    const cite = c => (c && c.length) ? `<sup class="cite">${c.map(n => { const r = C.refs[n - 1]; return r ? `<a href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.title)}">[${n}]</a>` : ""; }).join("")}</sup>` : "";
    const line = it => `${mark(it.text)}${verifyTag(it.verify)} ${cite(it.c)}`;
    const projs = projectsFor(C.orgGroup).sort((a, b) => (a.start ?? 9999) - (b.start ?? 9999));
    const count = s => projs.filter(p => p.status === s).length;

    const diagram = `<div class="oc">${C.diagram.map((t, i) => `
      ${i ? `<div class="oc-link"><span>${esc(C.diagram[i - 1].link || "")}</span></div>` : ""}
      <div class="oc-tier">
        <div class="oc-label">${esc(t.label)}</div>
        ${t.nodes ? `<div class="oc-row">${t.nodes.map(n => `<span class="oc-node ${n.client ? "client" : ""} ${n.pub ? "pub" : ""}" ${n.client ? `style="--c:${C.color}"` : ""}>${esc(n.name)}${n.note ? `<small>${esc(n.note)}</small>` : ""}</span>`).join("")}</div>` : ""}
        ${t.groups ? `<div class="oc-groups">${t.groups.map(g => `<div class="oc-group"><div class="oc-gt">${esc(g.title)}</div><div class="oc-row">${g.nodes.map(n => `<span class="oc-node">${esc(n.name)}</span>`).join("")}</div></div>`).join("")}</div>` : ""}
      </div>`).join("")}
      <div class="oc-key"><span class="oc-node pub">Public body</span><span class="oc-node">Company / partner</span></div></div>`;

    return `<div class="pg wide">
      <div class="facts-row">${C.facts.map(f => `<div class="card fact-card"><div class="k">${esc(f.label)}</div><div class="fv">${esc(f.value)} ${cite(f.c)}</div>${f.note ? `<div class="muted fn">${esc(f.note)}</div>` : ""}</div>`).join("")}</div>

      <div class="cl-grid">
        <section>
          <h2>Overview</h2>
          ${C.about.map(a => `<p>${line(a)}</p>`).join("")}
          <h2>${esc(C.programme.title)}</h2>
          <ul class="tight">${C.programme.items.map(it => `<li>${line(it)}</li>`).join("")}</ul>
        </section>
        <section>
          <h2>Projects on the map <span class="muted" style="font-weight:400;font-size:12px">— ${projs.length} · ${count("ongoing")} ongoing · ${count("planned")} planned · ${count("completed")} completed</span></h2>
          <div id="minimap" class="minimap" aria-label="Map of ${esc(C.name)} projects"></div>
          <div class="actions" style="margin:8px 0"><button class="btn" data-org="${esc(C.orgGroup)}">📍 Open all ${projs.length} on the main map</button></div>
        </section>
      </div>

      <h2>${esc(E.name)} <span class="pill-kind" style="margin-left:6px">${esc(E.model)}</span></h2>
      <div class="cl-grid">
        <section>
          <p>${mark(E.summary)} ${cite(E.c)}</p>
          <div class="lots">${E.lots.map(l => `<div class="card"><div class="k">${esc(l.role)}</div><div class="chips">${l.members.map(m => `<span class="chip2">${esc(m.name)}</span>`).join("")}</div></div>`).join("")}</div>
          <h3 style="margin-top:16px">How it works</h3>
          <ul class="tight">${E.features.map(it => `<li>${line(it)}</li>`).join("")}</ul>
          ${E.pilot ? `<p class="callout">${line(E.pilot)}</p>` : ""}
          <h3 style="margin-top:16px">Timeline</h3>
          <ul class="horizon">${E.timeline.map(t => `<li style="--c:${C.color}"><span class="when">${esc(t.date)}</span>${esc(t.text)} ${cite(t.c)}</li>`).join("")}</ul>
        </section>
        <section>
          <h3>Who's who</h3>
          ${diagram}
        </section>
      </div>

      ${E.projects ? `<h2>${esc(E.projects.title)} ${cite(E.projects.c)}</h2>
        <table class="tbl"><thead><tr><th>Project</th><th style="width:140px">Status</th><th style="width:170px">Timeframe</th><th style="width:150px"></th></tr></thead><tbody>
        ${E.projects.rows.map(r => { const p = byId[r.id]; return `<tr><td><b>${mark(r.name)}</b></td>
          <td>${p ? esc(STATUS_LABEL[p.status]) : '<span class="muted">Not yet on map</span>'}</td>
          <td>${p ? `${p.start ?? "TBC"}–${p.end ?? "TBC"}` : '<span class="todo">TBC</span>'}</td>
          <td>${p ? `<button class="btn" data-project="${p.id}">📍 View on map</button>` : ""}</td></tr>`; }).join("")}
        </tbody></table><p class="muted" style="font-size:12px;margin-top:6px">${esc(E.projects.note)}</p>` : ""}

      <h2>All ${esc(C.name)} projects in this dashboard</h2>
      <table class="tbl"><thead><tr><th>Project</th><th style="width:110px">Status</th><th style="width:120px">Timeframe</th><th>Cost</th><th style="width:170px">Programme</th><th style="width:60px"></th></tr></thead><tbody>
        ${projs.map(p => `<tr><td><b>${esc(p.name)}</b><div class="muted" style="font-size:12px">${esc(p.region)}</div></td>
          <td>${esc(STATUS_LABEL[p.status])}</td><td>${p.start ?? "TBC"}–${p.end ?? "TBC"}</td>
          <td style="font-size:12px">${esc(p.cost)}</td><td style="font-size:12px">${esc(p.programme || "—")}</td>
          <td><button class="btn" data-project="${p.id}" title="View on map">📍</button></td></tr>`).join("")}
      </tbody></table>

      <h2>Other delivery frameworks</h2>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${C.frameworks.map(f => `<div class="card"><h3>${esc(f.name)}${verifyTag(f.verify)}</h3>
        <div class="muted" style="margin-bottom:6px">${esc(f.text)} ${cite(f.c)}</div><div><span class="muted">Partners:</span> ${mark(f.partners)}</div></div>`).join("")}</div>

      <div class="cl-grid" style="margin-top:8px">
        <section><h2>Sources</h2>
          <ul class="refs">${C.refs.map((r, i) => `<li><span class="num">[${i + 1}]</span><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a><span class="kind">${esc(r.kind)}</span></li>`).join("")}</ul></section>
        <section><h2>Still to research</h2><ul class="tight">${C.todo.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="actions" style="margin-top:10px"><button class="btn" data-view-link="enterprise">Enterprise models explained →</button><button class="btn" data-view-link="orgs">Organisation diagram →</button></div></section>
      </div>
    </div>`;
  }

  function drawMiniMap(key) {
    const C = window.CLIENTS[key], el = $("#minimap");
    if (miniMap) { miniMap.remove(); miniMap = null; }
    if (!el || !window.L) return;
    const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
    miniMap = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false, minZoom: 4, maxZoom: 13 });
    L.tileLayer(ESRI + "World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, attribution: "Basemap © Esri" }).addTo(miniMap);
    const all = L.featureGroup().addTo(miniMap);
    projectsFor(C.orgGroup).forEach(p => {
      const t = TYPES[p.type], dashed = p.status === "planned" || p.status === "cancelled";
      const g = L.featureGroup().addTo(all);
      (p.paths || []).forEach(path => L.polyline(path, { color: t.color, weight: 3, opacity: p.status === "completed" ? .45 : .9, dashArray: dashed ? "6 7" : null }).addTo(g));
      L.marker(p.point, { title: p.name, icon: L.divIcon({ className: "", iconSize: [20, 20], iconAnchor: [10, 10],
        html: `<div class="mk mini ${p.status}" style="--c:${t.color}">${t.short}</div>` }) }).addTo(g);
      g.bindTooltip(`<b>${esc(p.name)}</b><div class="meta">${esc(STATUS_LABEL[p.status])} · ${p.start ?? "TBC"}–${p.end ?? "TBC"} · click to open</div>`, { className: "tt", direction: "top", offset: [0, -10] });
      g.on("click", () => { show("map"); setTimeout(() => window.Dashboard.showProject(p.id), 60); });
    });
    const b = all.getBounds();
    miniMap.fitBounds(b.isValid() ? b.pad(0.08) : C.mapBounds);
  }

  /* ───────────────────────── Router ───────────────────────── */
  const VIEWS = { enterprise: renderAlliances, orgs: renderOrgs, strategy: renderStrategy,
                  sw: () => renderClient("sw"), ng: () => renderClient("ng") };
  const ALIAS = { alliances: "enterprise" };
  /* header title + subtitle per tab */
  const META = {
    map:       ["Projects map", "Past, ongoing and upcoming major public infrastructure · every fact linked to a source"],
    enterprise: [window.ALLIANCES.intro.title, window.ALLIANCES.intro.lede],
    sw:        [window.CLIENTS.sw.title, window.CLIENTS.sw.sub],
    ng:        [window.CLIENTS.ng.title, window.CLIENTS.ng.sub],
    orgs:      ["Key organisations", "Who sets policy, regulates, owns and builds UK infrastructure — and which mapped projects each is involved in"],
    strategy:  ["Strategy, policy & regulation", "Strategies, legislation and regulatory settlements shaping what gets built next"]
  };
  const app = $(".app"), page = $("#page");

  function show(view) {
    view = ALIAS[view] || view;
    if (!VIEWS[view] && view !== "map") view = "map";
    if (miniMap) { miniMap.remove(); miniMap = null; }
    document.querySelectorAll(".tabs [data-view]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.view === view)));
    const [t, sub] = META[view];
    $("#page-title").textContent = t; $("#page-sub").textContent = sub; $("#page-sub").title = sub;
    document.title = `${t} · UK Infrastructure`;
    if (view === "map") {
      app.classList.remove("page-mode"); page.hidden = true;
      setTimeout(() => window.Dashboard && window.Dashboard.refresh(), 30);
    } else {
      app.classList.add("page-mode"); page.hidden = false;
      page.innerHTML = VIEWS[view](); page.scrollTop = 0; after(view);
    }
    if (location.hash.slice(1) !== view) history.replaceState(null, "", "#" + view);
  }
  function rerender(view) { const top = page.scrollTop; page.innerHTML = VIEWS[view](); page.scrollTop = top; after(view); }
  function after(view) {
    if (view === "orgs" && orgState.view === "diagram") drawOrgDiagram();
    if (view === "sw" || view === "ng") drawMiniMap(view);
  }
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (!page.hidden && $("#orgdiag")) drawOrgDiagram(); }, 150); });

  document.querySelector(".tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-view]"); if (b) show(b.dataset.view);
  });
  page.addEventListener("click", e => {
    const org = e.target.closest("[data-org]");
    if (org) { show("map"); setTimeout(() => window.Dashboard.showOrg(org.dataset.org), 60); return; }
    const vl = e.target.closest("[data-view-link]");
    if (vl) { show(vl.dataset.viewLink); return; }
    const pr = e.target.closest("[data-project]");
    if (pr) { show("map"); setTimeout(() => window.Dashboard.showProject(pr.dataset.project), 60); return; }
    const cat = e.target.closest("#org-cats [data-cat]");
    if (cat) { orgState.cat = cat.dataset.cat; rerender("orgs"); return; }
    const ov = e.target.closest("#org-view [data-oview]");
    if (ov) { orgState.view = ov.dataset.oview; rerender("orgs"); return; }
    const sec = e.target.closest("#org-sectors [data-sector]");
    if (sec) { orgState.sector = sec.dataset.sector; rerender("orgs"); return; }
    const th = e.target.closest("#strat-themes [data-theme]");
    if (th) { stratState.theme = th.dataset.theme; rerender("strategy"); }
  });
  page.addEventListener("input", e => {
    if (e.target.id === "orgpage-q") {
      orgState.q = e.target.value.trim().toLowerCase();
      rerender("orgs");
      const q = $("#orgpage-q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length);
    }
  });
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || "map");
})();
