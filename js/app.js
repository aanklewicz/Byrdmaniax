/* Byrdmaniax — catalogue views and hash-based navigation. */
(function () {
  "use strict";
  const B = window.BYRDS || { people: {}, groups: {}, albums: [] };
  const main = document.getElementById("main");
  const tip = document.getElementById("tooltip");

  // ---------- Palette ----------
  const MEMBER_COLOURS = {
    "mcguinn": "#c0462b", "gene-clark": "#3d6c9e", "crosby": "#6b3a5b", "hillman": "#2c6e6a",
    "michael-clarke": "#d9a23a", "kevin-kelley": "#8a6d3b", "gram-parsons": "#b5306b",
    "clarence-white": "#4f7d39", "gene-parsons": "#9c5a2c", "john-york": "#5b5f97", "skip-battin": "#2f8a8a",
  };
  const COVER_PALETTES = [
    ["#c0462b", "#f4ecdc", "#1d1a16"], ["#2c6e6a", "#f2d08a", "#10302e"], ["#d9a23a", "#1d1a16", "#7a2d1c"],
    ["#6b3a5b", "#f3c9a0", "#2a1424"], ["#3d6c9e", "#f4ecdc", "#13253a"], ["#1d1a16", "#e9b44c", "#c0462b"],
    ["#6f7a35", "#f4ecdc", "#2c3212"], ["#e5d2b0", "#7a2d1c", "#2c6e6a"], ["#9c5a2c", "#f6dfb5", "#3a1e0c"],
    ["#b5306b", "#f7d9c4", "#3b0f24"], ["#204a3e", "#e2c27a", "#c0462b"], ["#f0e2c4", "#3d6c9e", "#c0462b"],
  ];

  // ---------- Helpers ----------
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  function fracYear(a) {
    const r = norm((a.released || "").split("(")[0]);
    const m = MONTHS.findIndex((mo) => r.includes(mo));
    const d = (r.match(/\b(\d{1,2})\b/) || [])[1];
    return a.year + (m >= 0 ? (m + (d ? (+d - 1) / 31 : 0.5)) / 12 : 0.5);
  }
  const parseLen = (s) => { if (!s) return 0; const p = String(s).split(":").map(Number); return p.some(isNaN) ? 0 : p.reduce((acc, v) => acc * 60 + v, 0); };
  const fmtLen = (sec) => { const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); };
  const initials = (name) => name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
  const plural = (n, w, p) => n + " " + (n === 1 ? w : (p || w + "s"));
  const paragraphs = (x) => (Array.isArray(x) ? x : x ? [x] : []).map((p) => `<p>${esc(p)}</p>`).join("");

  const MEDIA = B.media || {};
  function listenLinks(a) {
    const m = MEDIA[a.id] || {};
    const q = encodeURIComponent(groupName(a.group).replace(/^The /, "") + " " + a.title);
    const apple = m.apple ? { href: m.apple, label: "Apple Music" } : { href: "https://music.apple.com/ca/search?term=" + q, label: "Search Apple Music" };
    const discogs = m.discogs ? { href: m.discogs, label: "Discogs" } : { href: "https://www.discogs.com/search/?type=master&q=" + q, label: "Search Discogs" };
    return `<div class="listen">${[apple, discogs].map((l) => `<a class="btn ghost" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}</div>`;
  }

  // ---------- Data prep ----------
  const people = Object.values(B.people).sort((a, b) => a.order - b.order);
  const albums = B.albums.filter((a) => a && a.id && a.title).map((a) => {
    a.tracks = a.tracks || [];
    a.personnel = a.personnel || [];
    a.fy = fracYear(a);
    if (!B.groups[a.group]) B.groups[a.group] = { name: a.group, type: "band" };
    return a;
  }).sort((a, b) => a.fy - b.fy || a.title.localeCompare(b.title));
  const albumById = Object.assign(Object.create(null), Object.fromEntries(albums.map((a) => [a.id, a])));
  const groupName = (g) => (B.groups[g] && B.groups[g].name) || g;
  const byrdsIn = (a, includeGuests) => {
    const seen = new Map();
    a.personnel.forEach((p) => {
      if (!p.member || !B.people[p.member]) return;
      if (!includeGuests && p.guest) return;
      if (!seen.has(p.member) || !p.guest) seen.set(p.member, !!p.guest);
    });
    return [...seen.entries()].map(([id, guest]) => ({ id, guest })).sort((x, y) => B.people[x.id].order - B.people[y.id].order);
  };
  albums.forEach((a) => { a.byrds = byrdsIn(a, true); a.core = a.byrds.filter((b) => !b.guest).map((b) => b.id); });
  const albumsFor = (pid) => albums.filter((a) => a.core.includes(pid));
  const guestFor = (pid) => albums.filter((a) => !a.core.includes(pid) && a.byrds.some((b) => b.id === pid));
  const groupAlbums = (g) => albums.filter((a) => a.group === g);
  const groupsUsed = [...new Set(albums.map((a) => a.group))];
  // Distinct colour per act: golden-angle hues in order of first album; The Byrds keep rust.
  const ACT_COLOURS = {};
  groupsUsed.slice().sort((x, y) => albums.find((a) => a.group === x).fy - albums.find((a) => a.group === y).fy)
    .filter((g) => g !== "byrds")
    .forEach((g, i) => { ACT_COLOURS[g] = `hsl(${Math.round((200 + i * 137.508) % 360)} ${i % 2 ? 48 : 62}% ${i % 3 === 1 ? 36 : 46}%)`; });
  ACT_COLOURS.byrds = "#c0462b";
  const groupColour = (g) => ACT_COLOURS[g] || "#7a6f61";
  const groupByrds = (g) => {
    const ids = new Set(); groupAlbums(g).forEach((a) => a.core.forEach((i) => ids.add(i)));
    return [...ids].sort((x, y) => B.people[x].order - B.people[y].order);
  };
  const totalTracks = albums.reduce((n, a) => n + a.tracks.length, 0);

  // ---------- Small components ----------
  function cover(a, big) {
    const h = hash(a.id + a.title);
    const pal = COVER_PALETTES[(hash(a.group) + (h % 3)) % COVER_PALETTES.length];
    const [bg, fg, ac] = pal;
    const v = h % 6;
    const ang = (h >> 4) % 360;
    let art;
    switch (v) {
      case 0: art = `repeating-radial-gradient(circle at ${20 + (h % 60)}% ${30 + (h % 40)}%, ${ac} 0 6%, ${bg} 6% 12%)`; break;
      case 1: art = `repeating-conic-gradient(from ${ang}deg at 50% 40%, ${ac} 0 8deg, ${bg} 8deg 16deg)`; break;
      case 2: art = `linear-gradient(${ang}deg, ${bg} 0 45%, ${ac} 45% 62%, ${bg} 62%)`; break;
      case 3: art = `radial-gradient(circle at 70% 30%, ${ac} 0 22%, transparent 22.5%), radial-gradient(circle at 30% 45%, ${fg}22 0 30%, transparent 30.5%), ${bg}`; break;
      case 4: art = `repeating-linear-gradient(${ang}deg, ${bg} 0 14px, ${ac} 14px 18px)`; break;
      default: art = `conic-gradient(from ${ang}deg at 50% 50%, ${bg}, ${ac}, ${bg}, ${ac}, ${bg})`;
    }
    const img = MEDIA[a.id] && MEDIA[a.id].cover;
    if (img) return `<div class="cover has-img${big ? " big" : ""}" style="--bg:${bg};--fg:${fg}">
      <div class="art" style="background:${art}"></div>
      <img src="${esc(img)}" alt="${esc(a.title)} album cover" loading="lazy" decoding="async" onerror="this.parentNode.classList.remove('has-img');this.remove()">
      <div class="ca">${esc(groupName(a.group))}</div>
      <div class="ct" style="text-shadow:0 1px 0 ${bg}">${esc(a.title)}</div>
    </div>`;
    return `<div class="cover${big ? " big" : ""}" style="--bg:${bg};--fg:${fg}" role="img" aria-label="${esc(a.title)} cover art (illustration)">
      <div class="art" style="background:${art}"></div>
      <div class="ca">${esc(groupName(a.group))}</div>
      <div class="ct" style="text-shadow:0 1px 0 ${bg}">${esc(a.title)}</div>
    </div>`;
  }
  function albumCard(a, sub) {
    return `<a class="album-card" href="#/album/${esc(a.id)}">${cover(a)}
      <div class="t">${esc(a.title)}</div>
      <div class="m">${esc(sub != null ? sub : groupName(a.group) + " · " + a.year)}</div></a>`;
  }
  const memberDot = (id) => `<span class="dot" style="--c:${MEMBER_COLOURS[id]}"></span>`;
  const memberChip = (id, extra) => `<a class="chip" href="#/member/${id}">${memberDot(id)}${esc(B.people[id].name)}${extra ? ` <span class="muted">${esc(extra)}</span>` : ""}</a>`;
  function memberCard(p) {
    const n = albumsFor(p.id).length;
    return `<a class="member-card" href="#/member/${p.id}" style="--c:${MEMBER_COLOURS[p.id]}">
      <div class="monogram">${esc(initials(p.name))}</div>
      <h3>${esc(p.name)}</h3>
      <div class="years">In The Byrds ${esc(p.byrdsYears)}</div>
      ${p.instruments ? `<div class="small muted">${esc(p.instruments)}</div>` : ""}
      <div class="count">${plural(n, "studio album")}</div></a>`;
  }

  // Tooltip
  function showTip(evt, html) {
    tip.innerHTML = html; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    let x = evt.clientX + 14, y = evt.clientY + 14;
    if (x + r.width > innerWidth - 8) x = evt.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = evt.clientY - r.height - 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  const hideTip = () => { tip.hidden = true; };

  // ---------- Views ----------
  function viewHome() {
    const byrdsAlbums = groupAlbums("byrds");
    return `
    <section class="hero">
      <div>
        <span class="kicker">The Byrds &amp; family · 1964 onward</span>
        <h1>Byrdmaniax</h1>
        <p class="lede">Studio albums by eleven Byrds, from the band's first records in the 1960s to their later bands and solo projects. Browse by member, band, or year.</p>
        <div class="stats">
          <div class="stat"><b>${people.length}</b><span>Byrds</span></div>
          <div class="stat"><b>${albums.length}</b><span>Studio albums</span></div>
          <div class="stat"><b>${totalTracks.toLocaleString("en-CA")}</b><span>Songs</span></div>
          <div class="stat"><b>${groupsUsed.length}</b><span>Acts</span></div>
        </div>
        <p class="small muted"><a href="https://github.com/aanklewicz/Byrdmaniax">View the source on GitHub</a>. Pull requests are welcome.</p>
      </div>
      <button class="hero-art" id="hero-disc" aria-label="Spin the record" style="border:0;background:none;padding:0;cursor:pointer"><div class="ring"></div><div class="label"></div></button>
    </section>

    <div class="section-head"><h2>The Byrds' studio albums</h2><a href="#/act/byrds">Band page →</a></div>
    ${byrdsAlbums.length ? `<div class="shelf">${byrdsAlbums.map((a) => albumCard(a, String(a.year))).join("")}</div>` : `<div class="empty">Byrds album data hasn't loaded yet.</div>`}

    <div class="section-head"><h2>Who flew when</h2><a href="#/timeline">Full career timeline →</a></div>
    <p class="muted small">Select a bar to see the line-up or a name to read the bio. Dots along the bottom link to the albums.</p>
    ${lineupChart()}
    <div class="lineup-detail" id="lineup-detail" aria-live="polite"></div>

    <div class="section-head"><h2>Drop the needle</h2></div>
    <div id="spin"></div>

    <div class="section-head"><h2>The Byrds</h2><a href="#/members">All members →</a></div>
    <div class="member-grid">${people.map(memberCard).join("")}</div>`;
  }

  function lineupChart() {
    const x0 = 1964.5, x1 = 1973.4, W = 1000, L = 150, R = 16, rowH = 30, top = 10;
    const rows = people;
    const H = top + rows.length * rowH + 50;
    const sx = (y) => L + ((y - x0) / (x1 - x0)) * (W - L - R);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Timeline of Byrds line-ups, 1964 to 1973">`;
    s += `<g class="axis">`;
    for (let y = 1965; y <= 1973; y++) s += `<line x1="${sx(y)}" x2="${sx(y)}" y1="${top}" y2="${top + rows.length * rowH}"/><text x="${sx(y)}" y="${top + rows.length * rowH + 16}" text-anchor="middle">${y}</text>`;
    s += `</g>`;
    rows.forEach((p, i) => {
      const y = top + i * rowH;
      s += `<a href="#/member/${p.id}"><text class="row-label" x="${L - 12}" y="${y + rowH / 2 + 4}" text-anchor="end">${esc(p.name)}</text></a>`;
      B.lineups.forEach((lu, li) => {
        if (!lu.members.includes(p.id)) return;
        const reunion = /reunion/i.test(lu.label);
        s += `<rect class="bar" role="button" tabindex="0" aria-label="${esc(p.name + " — " + lu.label)}" aria-controls="lineup-detail" data-lu="${li}" x="${sx(lu.from)}" y="${y + (reunion ? 17 : 6)}" width="${Math.max(3, sx(lu.to) - sx(lu.from) - 1)}" height="${reunion ? 7 : 14}" rx="3" fill="${MEMBER_COLOURS[p.id]}" ${reunion ? 'opacity=".7"' : ""}/>`;
      });
    });
    const yb = top + rows.length * rowH + 30;
    groupAlbums("byrds").forEach((a) => {
      s += `<a class="album-tick" href="#/album/${a.id}" data-album="${a.id}" aria-label="${esc(a.title + " (" + a.year + ")")}"><circle cx="${sx(a.fy)}" cy="${yb}" r="6" fill="var(--ink)"/></a>`;
    });
    s += `</svg>`;
    return `<div class="chart-wrap" id="lineup-chart">${s}</div>`;
  }

  function wireLineup() {
    const wrap = document.getElementById("lineup-chart"); if (!wrap) return;
    const detail = document.getElementById("lineup-detail");
    const selectLineup = (index) => {
      wrap.classList.toggle("dim", index !== undefined);
      wrap.querySelectorAll(".bar").forEach((bar) => bar.classList.toggle("hot", bar.dataset.lu === index));
      if (index === undefined) return;
      const lu = B.lineups[index];
      detail.innerHTML = `<b>${esc(lu.label)}</b> — ${lu.members.map((m) => esc(B.people[m].name)).join(", ")}${lu.note ? `. <span class="muted">${esc(lu.note)}</span>` : ""}`;
    };
    wrap.addEventListener("mouseover", (e) => {
      const bar = e.target.closest(".bar");
      const tick = e.target.closest(".album-tick");
      if (bar) {
        selectLineup(bar.dataset.lu);
      } else if (tick) {
        const a = albumById[tick.dataset.album];
        showTip(e, `<b>${esc(a.title)}</b><br>${esc(a.released || a.year)}`);
      }
    });
    wrap.addEventListener("mousemove", (e) => { if (e.target.closest(".album-tick")) { const a = albumById[e.target.closest(".album-tick").dataset.album]; showTip(e, `<b>${esc(a.title)}</b><br>${esc(a.released || a.year)}`); } });
    wrap.addEventListener("mouseout", (e) => {
      if (e.target.closest(".bar")) selectLineup(undefined);
      hideTip();
    });
    wrap.addEventListener("click", (e) => {
      const bar = e.target.closest(".bar");
      if (bar) selectLineup(bar.dataset.lu);
    });
    wrap.addEventListener("keydown", (e) => {
      const bar = e.target.closest(".bar");
      if (bar && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        selectLineup(bar.dataset.lu);
      }
    });
  }

  function spin() {
    const host = document.getElementById("spin"); if (!host) return;
    const pool = albums.filter((a) => a.tracks.length);
    if (!pool.length) { host.innerHTML = `<div class="empty">No tracks loaded yet.</div>`; return; }
    const a = pool[Math.floor(Math.random() * pool.length)];
    const t = a.tracks[Math.floor(Math.random() * a.tracks.length)];
    host.innerHTML = `<div class="spin-card">
      <a href="#/album/${a.id}">${cover(a)}</a>
      <div>
        <span class="kicker">${t.side ? "Side " + esc(t.side) + ", track " + esc(t.n) : "Track " + esc(t.n)}</span>
        <div class="q">“${esc(t.title)}”</div>
        <div class="small muted" style="margin:4px 0 12px">${t.writers ? esc(t.writers) + " · " : ""}from <a href="#/album/${a.id}">${esc(a.title)}</a> (${esc(groupName(a.group))}, ${a.year})${t.lead ? " · lead: " + esc(t.lead) : ""}</div>
        <button class="btn ghost" id="spin-again" type="button">↻ Spin another</button>
      </div></div>`;
    document.getElementById("spin-again").onclick = spin;
  }

  function viewMembers() {
    return `<span class="kicker">The flock</span><h1>The Byrds</h1>
      <p class="lede">Eleven musicians from the Byrds' 1964–1973 line-ups, including Gram Parsons, who toured with the band and helped shape <em>Sweetheart of the Rodeo</em>.</p>
      <div class="member-grid" style="margin-top:28px">${people.map(memberCard).join("")}</div>`;
  }

  function viewMember(id) {
    const p = Object.hasOwn(B.people, id) ? B.people[id] : null;
    if (!p) return notFound();
    const own = albumsFor(id);
    const guest = guestFor(id);
    const groups = [...new Set(own.map((a) => a.group))];
    // keep Byrds first, then chronological by first album
    groups.sort((g1, g2) => (g1 === "byrds" ? -1 : g2 === "byrds" ? 1 : groupAlbums(g1)[0].fy - groupAlbums(g2)[0].fy));
    const disco = groups.map((g) => {
      const list = own.filter((a) => a.group === g);
      return `<div class="disco-group">
        <h3><span class="dot" style="--c:${groupColour(g)}"></span><a href="#/act/${esc(g)}">${esc(groupName(g))}</a> <span class="muted small">${plural(list.length, "album")}</span></h3>
        <table class="disco-table"><tbody>${list.map((a) => {
          const others = a.core.filter((m) => m !== id);
          return `<tr><td>${a.year}</td><td><a href="#/album/${a.id}">${esc(a.title)}</a>${a.archival ? ` <span class="tag">Archival</span>` : ""}${others.length ? `<span class="with">with ${others.map((m) => esc(B.people[m].name)).join(", ")}</span>` : ""}</td><td class="lbl">${esc(a.label || "")}</td></tr>`;
        }).join("")}</tbody></table></div>`;
    }).join("");
    const firstYear = own.length ? own[0].year : null, lastYear = own.length ? own[own.length - 1].year : null;
    const idx = people.indexOf(p), prev = people[(idx - 1 + people.length) % people.length], next = people[(idx + 1) % people.length];
    return `<div class="crumbs"><a href="#/members">Byrds</a> / <span>${esc(p.name)}</span></div>
      <div class="person-head" style="--c:${MEMBER_COLOURS[id]}">
        <div class="monogram big">${esc(initials(p.name))}</div>
        <div>
          <span class="kicker">In The Byrds ${esc(p.byrdsYears)}</span>
          <h1>${esc(p.name)}</h1>
          ${p.summary ? `<p class="lede" style="margin:0">${esc(p.summary)}</p>` : ""}
        </div>
      </div>
      <div class="person-layout">
        <div>
          <div class="prose" style="margin-top:24px">${paragraphs(p.bio) || `<p class="muted">Biography not loaded yet.</p>`}</div>
          <div class="section-head"><h2>Studio albums</h2><span class="muted small">${plural(own.length, "album")}${firstYear ? ` · ${firstYear}–${lastYear}` : ""}</span></div>
          ${disco || `<div class="empty">No albums loaded yet.</div>`}
          ${guest.length ? `<div class="section-head"><h2>Guest appearances</h2><span class="muted small">on albums in this catalogue</span></div>
            <table class="disco-table"><tbody>${guest.map((a) => `<tr><td>${a.year}</td><td><a href="#/album/${a.id}">${esc(a.title)}</a><span class="with">${esc(groupName(a.group))} — ${esc((a.personnel.find((x) => x.member === id) || {}).roles || "")}</span></td></tr>`).join("")}</tbody></table>` : ""}
        </div>
        <aside>
          <div class="aside-box">
            <h3>Facts</h3>
            <dl class="facts" style="margin:0">
              ${p.fullName ? `<dt>Born as</dt><dd>${esc(p.fullName)}</dd>` : ""}
              ${p.born ? `<dt>Born</dt><dd>${esc(p.born)}</dd>` : ""}
              ${p.died ? `<dt>Died</dt><dd>${esc(p.died)}</dd>` : ""}
              ${p.instruments ? `<dt>Plays</dt><dd>${esc(p.instruments)}</dd>` : ""}
              <dt>Byrd</dt><dd>${esc(p.byrdsYears)}</dd>
            </dl>
          </div>
          ${(p.bands || []).length ? `<div class="aside-box"><h3>Bands &amp; projects</h3><ul class="band-list">${p.bands.map((b) => `<li><span>${b.group && B.groups[b.group] ? `<a href="#/act/${esc(b.group)}">${esc(b.name)}</a>` : esc(b.name)}</span><span class="y">${esc(b.years || "")}</span></li>`).join("")}</ul></div>` : ""}
          ${own.length ? `<div class="aside-box"><h3>Albums per decade</h3>${decadeBars(own)}</div>` : ""}
        </aside>
      </div>
      <nav class="pager" aria-label="More Byrds"><a href="#/member/${prev.id}"><span>← Previous Byrd</span>${esc(prev.name)}</a><a class="next" href="#/member/${next.id}"><span>Next Byrd →</span>${esc(next.name)}</a></nav>`;
  }

  function decadeBars(list) {
    const counts = {}; list.forEach((a) => { const d = Math.floor(a.year / 10) * 10; counts[d] = (counts[d] || 0) + 1; });
    const max = Math.max(...Object.values(counts));
    return Object.keys(counts).sort().map((d) => `<div style="display:grid;grid-template-columns:3.2em 1fr 1.5em;gap:8px;align-items:center;font:13px var(--sans);margin:4px 0">
      <span class="muted">${d}s</span><span style="height:10px;border-radius:5px;background:var(--rust);width:${(counts[d] / max) * 100}%"></span><span>${counts[d]}</span></div>`).join("");
  }

  function viewAlbum(id) {
    const a = albumById[id];
    if (!a) return notFound();
    const sides = [];
    a.tracks.forEach((t) => { const k = t.side || ""; let s = sides.find((x) => x.k === k); if (!s) sides.push(s = { k, list: [] }); s.list.push(t); });
    const durations = a.tracks.map((t) => parseLen(t.length));
    const total = durations.every((seconds) => seconds > 0) ? durations.reduce((sum, seconds) => sum + seconds, 0) : 0;
    const tracks = sides.map((s) => `${s.k ? `<div class="side-label">Side ${esc(s.k)}</div>` : ""}<ol class="tracklist">${s.list.map((t) => `<li class="track">
        <span class="n">${esc(t.n)}</span>
        <span><span class="tt">${esc(t.title)}</span>${t.writers ? `<span class="tw">${esc(t.writers)}</span>` : ""}${t.lead ? `<span class="lead">Lead vocal: ${esc(t.lead)}</span>` : ""}</span>
        <span class="tl">${esc(t.length || "")}</span></li>`).join("")}</ol>`).join("");

    const PROD = /produc|engineer|mix|master|art direct|design|photograph|liner|remaster|compil|supervis|cover|sleeve/i;
    const PLAY = /vocal|guitar|bass|drum|keyboard|piano|banjo|mandolin|fiddle|violin|steel|dobro|organ|harmonica|percussion|sax|horn|trumpet|string|cello|viola|flute|harp|clavinet|synth|moog|accordion|autoharp|tambourine|conga|vibes|marimba|clarinet|trombone|oboe|harmon|choir|whistl|handclap|celest|harpsichord|mellotron|ukulele|sitar|tabla|lap|arrang|orchestr|conduct/i;
    const band = [], musicians = [], prod = [];
    a.personnel.forEach((p) => {
      const isProd = PROD.test(p.roles || "") && !PLAY.test(p.roles || "");
      if (isProd) prod.push(p); else if (!p.guest) band.push(p); else musicians.push(p);
    });
    const li = (p) => {
      const byrd = p.member && B.people[p.member];
      const nm = byrd ? `<a href="#/member/${p.member}">${esc(p.name)}</a>` : `<span class="nm">${esc(p.name)}</span>`;
      return `<li class="${byrd ? "byrd" : ""}" ${byrd ? `style="--c:${MEMBER_COLOURS[p.member]}"` : ""}>${nm}${p.roles ? `<span class="r">${esc(p.roles)}</span>` : ""}</li>`;
    };
    const siblings = groupAlbums(a.group);
    const i = siblings.indexOf(a), prev = siblings[i - 1], next = siblings[i + 1];
    const chart = a.chart ? Object.entries(a.chart).filter(([, v]) => v).map(([k, v]) => `${esc(k)} #${esc(String(v).replace(/^#/, ""))}`).join(" · ") : "";
    return `<div class="crumbs"><a href="#/albums">Albums</a> / <a href="#/act/${esc(a.group)}">${esc(groupName(a.group))}</a> / <span>${esc(a.title)}</span></div>
      <div class="album-head">
        ${cover(a, true)}
        <div>
          <span class="kicker">${esc(groupName(a.group))} · ${a.year}${a.archival ? " · archival release" : ""}</span>
          <h1>${esc(a.title)}</h1>
          ${a.byrds.length ? `<div class="byrds-on chips">${a.byrds.map((b) => memberChip(b.id, b.guest ? "guest" : "")).join("")}</div>` : ""}
          <dl class="facts">
            ${a.released ? `<dt>Released</dt><dd>${esc(a.released)}</dd>` : ""}
            ${a.recorded ? `<dt>Recorded</dt><dd>${esc(a.recorded)}</dd>` : ""}
            ${a.studio ? `<dt>Studio</dt><dd>${esc(a.studio)}</dd>` : ""}
            ${a.label ? `<dt>Label</dt><dd>${esc(a.label)}</dd>` : ""}
            ${a.producer ? `<dt>Producer</dt><dd>${esc(a.producer)}</dd>` : ""}
            ${a.length || total ? `<dt>Length</dt><dd>${esc(a.length || fmtLen(total))}</dd>` : ""}
            ${chart ? `<dt>Chart peak</dt><dd>${chart}</dd>` : ""}
          </dl>
          ${listenLinks(a)}
        </div>
      </div>
      <div class="prose" style="margin-top:28px">${paragraphs(a.summary)}</div>
      ${a.notes ? `<div class="notes"><span class="kicker">Liner note</span>${esc(a.notes)}</div>` : ""}
      <div class="columns">
        <section><div class="section-head"><h2>Tracklist</h2><span class="muted small">${plural(a.tracks.length, "track")}</span></div>${tracks || `<div class="empty">No tracklist.</div>`}${total ? `<div class="total">Total ${fmtLen(total)}</div>` : ""}</section>
        <section class="personnel"><div class="section-head"><h2>Personnel</h2></div>
          ${band.length ? `<h3>${a.group.endsWith("-solo") ? "Artist" : "Band"}</h3><ul>${band.map(li).join("")}</ul>` : ""}
          ${musicians.length ? `<h3>Additional musicians</h3><ul>${musicians.map(li).join("")}</ul>` : ""}
          ${prod.length ? `<h3>Production</h3><ul>${prod.map(li).join("")}</ul>` : ""}
        </section>
      </div>
      <nav class="pager" aria-label="More by ${esc(groupName(a.group))}">
        ${prev ? `<a href="#/album/${prev.id}"><span>← ${prev.year}</span>${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/album/${next.id}"><span>${next.year} →</span>${esc(next.title)}</a>` : ""}
      </nav>`;
  }

  // Albums browser with filters (state lives in the hash query)
  function viewAlbums(q) {
    const sel = (q.get("byrds") || "").split(",").filter((x) => Object.hasOwn(B.people, x));
    const act = q.get("act") || "";
    const dec = q.get("decade") || "";
    const text = q.get("q") || "";
    const sort = q.get("sort") || "year";
    const guests = q.get("guests") === "1";
    let list = albums.filter((a) => {
      const ids = guests ? a.byrds.map((b) => b.id) : a.core;
      if (sel.length && !sel.every((s) => ids.includes(s))) return false;
      if (act && a.group !== act) return false;
      if (dec && Math.floor(a.year / 10) * 10 !== +dec) return false;
      if (text) { const t = norm(text); if (!norm(a.title + " " + groupName(a.group) + " " + (a.producer || "") + " " + (a.label || "")).includes(t)) return false; }
      return true;
    });
    if (sort === "title") list = list.slice().sort((x, y) => x.title.replace(/^the /i, "").localeCompare(y.title.replace(/^the /i, "")));
    if (sort === "act") list = list.slice().sort((x, y) => groupName(x.group).localeCompare(groupName(y.group)) || x.fy - y.fy);
    if (sort === "new") list = list.slice().reverse();
    const decades = [...new Set(albums.map((a) => Math.floor(a.year / 10) * 10))].sort();
    const acts = groupsUsed.slice().sort((x, y) => groupName(x).localeCompare(groupName(y)));
    return `<span class="kicker">The catalogue</span><h1>Studio albums</h1>
      <p class="lede">Pick one Byrd to see their records — pick two or more to find the albums they made together.</p>
      <div class="filters" id="filters">
        <div class="filter-row"><span class="fl">Byrds</span><div class="chips">${people.map((p) => `<button type="button" class="chip" id="filter-${p.id}" data-byrd="${p.id}" aria-pressed="${sel.includes(p.id)}">${memberDot(p.id)}${esc(p.name)}</button>`).join("")}</div></div>
        <div class="filter-row"><span class="fl">Decade</span><div class="chips">${decades.map((d) => `<button type="button" class="chip" id="filter-${d}" data-decade="${d}" aria-pressed="${String(+dec === d)}">${d}s</button>`).join("")}</div></div>
        <div class="filter-row">
          <label for="f-act">Act</label>
          <select id="f-act"><option value="">All bands &amp; solo work</option>${acts.map((g) => `<option value="${esc(g)}" ${g === act ? "selected" : ""}>${esc(groupName(g))}</option>`).join("")}</select>
          <label for="f-sort" style="min-width:auto">Sort</label>
          <select id="f-sort">${[["year", "Oldest first"], ["new", "Newest first"], ["title", "Title"], ["act", "Act"]].map(([v, l]) => `<option value="${v}" ${v === sort ? "selected" : ""}>${l}</option>`).join("")}</select>
          <label class="small" style="min-width:auto;text-transform:none;letter-spacing:0;font-weight:500;display:flex;gap:6px;align-items:center"><input type="checkbox" id="f-guests" ${guests ? "checked" : ""}> Include guest spots</label>
        </div>
        <div class="filter-row"><label for="f-q">Filter</label><input type="text" id="f-q" placeholder="Title, label or producer…" value="${esc(text)}"></div>
      </div>
      <div class="result-count"><span>${plural(list.length, "album")}${sel.length ? ` featuring ${sel.map((s) => esc(B.people[s].name)).join(" + ")}` : ""}</span>${sel.length || act || dec || text || guests ? `<a href="#/albums">Clear filters</a>` : ""}</div>
      ${list.length ? `<div class="album-grid">${list.map((a) => albumCard(a)).join("")}</div>` : `<div class="empty">No albums match those filters. ${sel.length > 1 ? "Try “Include guest spots”, or fewer Byrds." : ""}</div>`}`;
  }
  function wireAlbums(initialPath) {
    const f = document.getElementById("filters"); if (!f) return;
    const fq = document.getElementById("f-q");
    const go = (mutate) => {
      clearTimeout(albumFilterTimer);
      const [path, query] = splitHash();
      if (path !== initialPath && path !== "albums") return;
      const params = new URLSearchParams(query);
      if (fq.value) params.set("q", fq.value);
      else params.delete("q");
      mutate?.(params);
      for (const key of [...params.keys()]) {
        if (!params.get(key)) params.delete(key);
      }
      const queryString = params.toString();
      location.hash = "#/albums" + (queryString ? "?" + queryString : "");
    };
    f.addEventListener("click", (e) => {
      const b = e.target.closest("[data-byrd]"), d = e.target.closest("[data-decade]");
      if (b) go((n) => { const s = new Set((n.get("byrds") || "").split(",").filter(Boolean)); s.has(b.dataset.byrd) ? s.delete(b.dataset.byrd) : s.add(b.dataset.byrd); n.set("byrds", [...s].join(",")); });
      if (d) go((n) => n.set("decade", n.get("decade") === d.dataset.decade ? "" : d.dataset.decade));
    });
    document.getElementById("f-act").onchange = (e) => go((n) => n.set("act", e.target.value));
    document.getElementById("f-sort").onchange = (e) => go((n) => n.set("sort", e.target.value === "year" ? "" : e.target.value));
    document.getElementById("f-guests").onchange = (e) => go((n) => n.set("guests", e.target.checked ? "1" : ""));
    fq.oninput = () => {
      clearTimeout(albumFilterTimer);
      albumFilterTimer = setTimeout(go, 250);
    };
  }

  function viewActs() {
    const order = groupsUsed.slice().sort((x, y) => (x === "byrds" ? -1 : y === "byrds" ? 1 : groupAlbums(x)[0].fy - groupAlbums(y)[0].fy));
    const card = (g) => { const l = groupAlbums(g); const gb = groupByrds(g); const G = B.groups[g] || {};
      return `<a class="act-card" href="#/act/${esc(g)}"><div class="mini">${cover(l[0])}</div><div>
        <div class="nm">${esc(groupName(g))}</div>
        <div class="meta">${G.type === "solo" ? "Solo · " : G.type === "duo" ? "Duo · " : ""}${plural(l.length, "album")} · ${l[0].year}${l.length > 1 ? "–" + l[l.length - 1].year : ""}</div>
        <div class="dots">${gb.map((m) => `<span class="dot" title="${esc(B.people[m].name)}" style="--c:${MEMBER_COLOURS[m]}"></span>`).join("")}</div></div></a>`; };
    return `<span class="kicker">Family tree</span><h1>Bands &amp; solo work</h1>
      <p class="lede">Bands and solo projects in the catalogue. Coloured dots show which Byrds played in each.</p>
      <div class="act-list" style="margin-top:28px">${order.map(card).join("")}</div>`;
  }

  function viewAct(g) {
    const l = groupAlbums(g);
    if (!l.length) return notFound();
    const G = B.groups[g] || {};
    const gb = groupByrds(g);
    return `<div class="crumbs"><a href="#/acts">Bands</a> / <span>${esc(groupName(g))}</span></div>
      <span class="kicker">${G.type === "solo" ? "Solo work" : G.type === "duo" ? "Duo" : "Band"}${G.years ? " · " + esc(G.years) : ""}</span>
      <h1>${esc(groupName(g))}</h1>
      ${G.blurb ? `<p class="lede">${esc(G.blurb)}</p>` : ""}
      ${gb.length ? `<div class="chips" style="margin:16px 0">${gb.map((m) => memberChip(m)).join("")}</div>` : ""}
      <div class="section-head"><h2>Studio albums</h2><span class="muted small">${plural(l.length, "album")}</span></div>
      <div class="album-grid">${l.map((a) => albumCard(a, a.year + (a.archival ? " · archival" : ""))).join("")}</div>`;
  }

  // Career timeline: one row per Byrd, one dot per studio album.
  function viewTimeline(q) {
    const guests = q.get("guests") === "1";
    const years = albums.map((a) => a.year);
    const x0 = Math.min(1963, ...years) - 0.5, x1 = Math.max(...years, 2020) + 1;
    const W = 1100, L = 150, R = 20, top = 14;
    const sx = (y) => L + ((y - x0) / (x1 - x0)) * (W - L - R);
    let maxOffset = 0;
    const rows = people.map((p) => {
      const list = guests ? albums.filter((a) => a.byrds.some((b) => b.id === p.id)) : albumsFor(p.id);
      const lanes = new Map();
      const markers = list.map((a) => {
        const x = sx(a.fy);
        let lane = 0;
        let y = 0;
        while (lanes.has(lane) && x - lanes.get(lane) < 16) {
          lane++;
          y = Math.ceil(lane / 2) * (lane % 2 ? -16 : 16);
        }
        lanes.set(lane, x);
        maxOffset = Math.max(maxOffset, Math.abs(y));
        return { a, x, y };
      });
      return { p, markers };
    });
    const rowH = Math.max(44, 2 * maxOffset + 20);
    const H = top + rows.length * rowH + 34;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Studio albums by each Byrd over time"><g class="axis">`;
    for (let y = Math.ceil(x0 / 5) * 5; y <= x1; y += 5) s += `<line x1="${sx(y)}" x2="${sx(y)}" y1="${top}" y2="${top + people.length * rowH}" ${y % 10 ? 'stroke-dasharray="2 4"' : ""}/>${y % 10 === 0 ? `<text x="${sx(y)}" y="${H - 8}" text-anchor="middle">${y}</text>` : ""}`;
    s += `</g>`;
    rows.forEach(({ p, markers }, i) => {
      const y = top + i * rowH + rowH / 2;
      s += `<a href="#/member/${p.id}"><text class="row-label" x="${L - 12}" y="${y + 4}" text-anchor="end">${esc(p.name)}</text></a>`;
      s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--rule)"/>`;
      markers.forEach(({ a, x, y: offset }) => {
        const isGuest = !a.core.includes(p.id);
        const label = `${a.title} (${a.year}) — ${p.name}${isGuest ? ", guest appearance" : ""}`;
        s += `<a href="#/album/${a.id}" aria-label="${esc(label)}"><circle class="pt${isGuest ? " guest" : ""}" data-album="${a.id}" data-group="${esc(a.group)}" cx="${x}" cy="${y + offset}" r="${a.group === "byrds" ? 7 : 5.5}" fill="${isGuest ? "var(--card)" : groupColour(a.group)}" ${isGuest ? `style="--act:${groupColour(a.group)}"` : ""}/></a>`;
      });
    });
    s += `</svg>`;
    const legendGroups = groupsUsed.slice().sort((x, y) => groupName(x).localeCompare(groupName(y)));
    return `<h1>Career timeline</h1>
      <p class="lede">Albums in the catalogue, plotted by year for each Byrd. Select a dot to open the album. Hover over or focus an act below to highlight its albums.</p>
      <div class="filter-row" style="margin:14px 0"><label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="t-guests" ${guests ? "checked" : ""}> Show guest appearances (hollow dots)</label></div>
      <div class="chart-wrap" id="career">${s}</div>
      <div class="legend" id="legend">${legendGroups.map((g) => `<a class="chip" href="#/act/${esc(g)}" data-g="${esc(g)}"><span class="dot" style="--c:${groupColour(g)}"></span>${esc(groupName(g))}</a>`).join("")}</div>`;
  }
  function wireTimeline(q) {
    const wrap = document.getElementById("career"); if (!wrap) return;
    const cb = document.getElementById("t-guests");
    cb.onchange = () => { location.hash = "#/timeline" + (cb.checked ? "?guests=1" : ""); };
    const tipFor = (e, pt) => { const a = albumById[pt.dataset.album]; showTip(e, `<b>${esc(a.title)}</b><br>${esc(groupName(a.group))} · ${esc(a.released || a.year)}${a.core.length ? `<br><span style="opacity:.75">${a.core.map((m) => esc(B.people[m].name)).join(", ")}</span>` : ""}`); };
    wrap.addEventListener("mousemove", (e) => { const pt = e.target.closest(".pt"); if (pt) tipFor(e, pt); else hideTip(); });
    wrap.addEventListener("mouseleave", hideTip);
    const legend = document.getElementById("legend");
    const light = (g) => { wrap.classList.toggle("dim", !!g); wrap.querySelectorAll(".pt").forEach((p) => p.classList.toggle("hot", p.dataset.group === g)); };
    legend.addEventListener("mouseover", (e) => { const c = e.target.closest("[data-g]"); if (c) light(c.dataset.g); });
    legend.addEventListener("mouseout", () => light(null));
    legend.addEventListener("focusin", (e) => { const c = e.target.closest("[data-g]"); if (c) light(c.dataset.g); });
    legend.addEventListener("focusout", () => light(null));
  }

  function viewSearch(q) {
    const term = (q.get("q") || "").trim();
    const t = norm(term);
    if (!t) return `<h1>Search</h1><p class="lede">Type a song, album, band or person in the box above.</p>`;
    const ppl = people.filter((p) => norm(p.name + " " + (p.fullName || "")).includes(t));
    const acts = groupsUsed.filter((g) => norm(groupName(g)).includes(t));
    const albs = albums.filter((a) => norm(a.title).includes(t));
    const songs = [];
    albums.forEach((a) => a.tracks.forEach((tr) => { if (norm(tr.title).includes(t) || norm(tr.writers).includes(t)) songs.push({ a, tr }); }));
    const musicians = new Map();
    albums.forEach((a) => a.personnel.forEach((p) => { if (!p.member && norm(p.name).includes(t)) { if (!musicians.has(p.name)) musicians.set(p.name, []); musicians.get(p.name).push({ a, roles: p.roles }); } }));
    const hl = (s) => { const i = norm(s).indexOf(t); if (i < 0 || norm(s).length !== s.length) return esc(s); return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + t.length)) + "</mark>" + esc(s.slice(i + t.length)); };
    const total = ppl.length + acts.length + albs.length + songs.length + musicians.size;
    const songResult = ({ a, tr }) => `<a class="song-result" href="#/album/${a.id}"><div>${cover(a)}</div><div><div class="s">${hl(tr.title)}</div><div class="a">${esc(tr.writers || "")}${tr.writers ? " · " : ""}${esc(a.title)} — ${esc(groupName(a.group))}, ${a.year}</div></div></a>`;
    const creditResult = ([name, credits]) => `<div class="song-result" style="grid-template-columns:1fr"><div><div class="s">${hl(name)}</div><div class="a">${credits.map(({ a }) => `<a href="#/album/${a.id}">${esc(a.title)}</a> (${a.year})`).join(" · ")}</div></div></div>`;
    const showResults = (items, render, limit, label) => items.slice(0, limit).map(render).join("") +
      (items.length > limit ? `<details><summary>Show ${items.length - limit} more ${label}</summary>${items.slice(limit).map(render).join("")}</details>` : "");
    return `<span class="kicker">Search</span><h1>“${esc(term)}”</h1><p class="muted">${plural(total, "result")}</p>
      <div class="results">
      ${ppl.length ? `<h2>Byrds</h2><div class="chips">${ppl.map((p) => memberChip(p.id)).join("")}</div>` : ""}
      ${acts.length ? `<h2>Bands</h2><div class="chips">${acts.map((g) => `<a class="chip" href="#/act/${esc(g)}"><span class="dot" style="--c:${groupColour(g)}"></span>${esc(groupName(g))}</a>`).join("")}</div>` : ""}
      ${albs.length ? `<h2>Albums</h2><div class="album-grid">${albs.map((a) => albumCard(a)).join("")}</div>` : ""}
      ${songs.length ? `<h2>Songs <span class="muted small">${songs.length}</span></h2>${showResults(songs, songResult, 50, "songs")}` : ""}
      ${musicians.size ? `<h2>Other musicians &amp; producers</h2>${showResults([...musicians], creditResult, 40, "people")}` : ""}
      ${!total ? `<div class="empty">Nothing found. Try part of a song title, e.g. “tambourine” or “wooden”.</div>` : ""}
      </div>`;
  }

  const notFound = () => `<h1>Not found</h1><p class="lede">That page flew off somewhere. <a href="#/">Head home</a>.</p>`;

  // ---------- Router ----------
  let albumFilterTimer, searchTimer, previousView;
  function splitHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const separator = raw.indexOf("?");
    return separator < 0 ? [raw, ""] : [raw.slice(0, separator), raw.slice(separator + 1)];
  }

  function route() {
    clearTimeout(albumFilterTimer);
    clearTimeout(searchTimer);
    const [path, qs] = splitHash();
    const q = new URLSearchParams(qs);
    let view, id;
    try {
      const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
      [view, id] = parts;
      if (parts.length > 2 || (parts.length === 2 && !["album", "member", "act"].includes(view))) view = "missing";
    } catch (error) {
      if (!(error instanceof URIError)) throw error;
      view = "missing";
    }
    const active = document.activeElement;
    const sameView = view === previousView;
    const restoreFocus = sameView && active.matches("#filters [id], #t-guests");
    const selection = restoreFocus && active.id === "f-q" ? [active.selectionStart, active.selectionEnd] : null;
    let html, after, nav = view || "home", title = "Byrdmaniax";
    switch (view) {
      case undefined: case "": html = viewHome(); after = () => { wireLineup(); spin(); const d = document.getElementById("hero-disc"); d.onclick = () => { d.classList.toggle("spinning"); spin(); }; }; break;
      case "albums": html = viewAlbums(q); after = () => wireAlbums(path); title = "Albums · Byrdmaniax"; break;
      case "album": html = viewAlbum(id); nav = "albums"; title = (albumById[id] ? albumById[id].title + " · " : "") + "Byrdmaniax"; break;
      case "members": html = viewMembers(); title = "The Byrds · Byrdmaniax"; break;
      case "member": html = viewMember(id); nav = "members"; title = (Object.hasOwn(B.people, id) ? B.people[id].name + " · " : "") + "Byrdmaniax"; break;
      case "acts": html = viewActs(); title = "Bands · Byrdmaniax"; break;
      case "act": html = viewAct(id); nav = "acts"; title = groupAlbums(id).length ? groupName(id) + " · Byrdmaniax" : "Byrdmaniax"; break;
      case "timeline": html = viewTimeline(q); after = () => wireTimeline(q); title = "Timeline · Byrdmaniax"; break;
      case "search": html = viewSearch(q); nav = ""; title = "Search · Byrdmaniax"; break;
      default: html = notFound();
    }
    hideTip();
    main.innerHTML = html;
    document.title = title;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const current = a.dataset.nav === nav;
      a.classList.toggle("active", current);
      if (current) a.setAttribute("aria-current", a.dataset.nav === (view || "home") ? "page" : "location");
      else a.removeAttribute("aria-current");
    });
    if (after) after();
    if (restoreFocus) {
      const control = document.getElementById(active.id);
      control?.focus({ preventScroll: true });
      if (selection) control?.setSelectionRange(...selection);
    } else if (!sameView || !["albums", "timeline", "search"].includes(view)) {
      window.scrollTo(0, 0);
    }
    const searchValue = view === "search" ? q.get("q") || "" : "";
    if (active !== sInput || sInput.value.trim() !== searchValue) sInput.value = searchValue;
    previousView = view;
  }
  window.addEventListener("hashchange", route);
  document.querySelector(".skip").addEventListener("click", (e) => {
    e.preventDefault();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });

  // Global search
  const sInput = document.getElementById("search");
  function search() {
    clearTimeout(searchTimer);
    const value = sInput.value.trim();
    location.hash = value ? "#/search?q=" + encodeURIComponent(value) : "#/";
  }
  sInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(search, 220);
  });
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    search();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); sInput.focus(); sInput.select(); }
    if (e.key === "Escape" && document.activeElement === sInput) { sInput.blur(); }
  });

  route();
})();
