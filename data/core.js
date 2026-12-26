/*
 * Byrdmaniax — core data.
 * Loaded first. Every other file in /data adds to window.BYRDS.
 *
 * SCHEMA
 * ------
 * BYRDS.people[id]  = { name, fullName, born, died, instruments, byrdsYears, summary, bio:[paragraphs], bands:[{ name, years, group? }] }
 * BYRDS.groups[id]  = { name, type:"band"|"solo"|"duo", years, blurb, members?:[personId] }
 * BYRDS.albums.push({
 *   id, title, group, year, released, recorded, studio, label, producer, length,
 *   chart: { US?, UK? }, archival?:bool, summary:[paragraphs],
 *   tracks: [{ side?, n, title, writers, length, lead? }],
 *   personnel: [{ name, member?:personId, roles, guest?:bool }],
 *   notes?: string
 * })
 */
window.BYRDS = window.BYRDS || { people: {}, groups: {}, albums: [] };

(function (B) {
  // The eleven Byrds — official members, plus Gram Parsons, because we know he was.
  const roster = [
    ["mcguinn",        "Roger McGuinn",   "1964–1973"],
    ["gene-clark",     "Gene Clark",      "1964–1966, 1967, 1973"],
    ["crosby",         "David Crosby",    "1964–1967, 1973"],
    ["hillman",        "Chris Hillman",   "1964–1968, 1973"],
    ["michael-clarke", "Michael Clarke",  "1964–1967, 1973"],
    ["kevin-kelley",   "Kevin Kelley",    "1968"],
    ["gram-parsons",   "Gram Parsons",    "1968"],
    ["clarence-white", "Clarence White",  "1968–1973"],
    ["gene-parsons",   "Gene Parsons",    "1968–1972"],
    ["john-york",      "John York",       "1968–1969"],
    ["skip-battin",    "Skip Battin",     "1969–1973"],
  ];
  roster.forEach(([id, name, years], i) => {
    B.people[id] = Object.assign({ id, name, byrdsYears: years, order: i, bio: [], bands: [] }, B.people[id] || {});
  });

  // Line-ups through the years, used for the interactive family tree.
  B.lineups = [
    { label: "Original five", from: 1964.6, to: 1966.15, members: ["mcguinn", "gene-clark", "crosby", "hillman", "michael-clarke"] },
    { label: "Four-piece",    from: 1966.15, to: 1967.8, members: ["mcguinn", "crosby", "hillman", "michael-clarke"],
      note: "Gene Clark leaves in early 1966; he returns briefly in late 1967 for about three weeks." },
    { label: "Notorious trio", from: 1967.8, to: 1968.1, members: ["mcguinn", "hillman", "michael-clarke"],
      note: "Crosby is fired in October 1967; Clarke drifts away during the Notorious sessions." },
    { label: "Sweetheart band", from: 1968.1, to: 1968.6, members: ["mcguinn", "hillman", "kevin-kelley", "gram-parsons"] },
    { label: "Transition",    from: 1968.6, to: 1968.8, members: ["mcguinn", "hillman", "kevin-kelley", "clarence-white"],
      note: "Parsons quits on the eve of a South African tour; Hillman leaves later that year." },
    { label: "Late-'68 band", from: 1968.8, to: 1969.75, members: ["mcguinn", "clarence-white", "gene-parsons", "john-york"] },
    { label: "Final touring band", from: 1969.75, to: 1973.15, members: ["mcguinn", "clarence-white", "gene-parsons", "skip-battin"],
      note: "Gene Parsons is dismissed in mid-1972 (John Guerin and then others fill in on drums until early 1973)." },
    { label: "1973 reunion",  from: 1972.8, to: 1973.3, members: ["mcguinn", "gene-clark", "crosby", "hillman", "michael-clarke"],
      note: "The original five reconvene for the Asylum album Byrds." },
  ];
})(window.BYRDS);
