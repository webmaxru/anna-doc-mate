import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };

/* ------------------------------------------------------------------ text */

const S = {
  en: {
    app: "Doc Mate",
    tabRead: "Read", tabDeadlines: "Deadlines", tabCompare: "Compare", tabRedact: "Redact",
    readTitle: "What is in the document",
    readIntro: "Paste a contract, a letter or a paper. Everything on this screen is worked out on your own device, and nothing here spends credits.",
    pastePh: "Paste the text here", load: "Load a text file",
    analyse: "Read the document", clear: "Clear",
    stats: "The document", words: "words", chars: "characters", readTime: "min", sentences: "sentences",
    photoCost: "A photo of a page is about {n} credits. Typing or loading a text file costs nothing.",
    foundDates: "Dates and deadlines", relativeTitle: "Periods written in days, weeks or months", foundAmounts: "Amounts", foundNotice: "Notice and termination",
    foundDuty: "Obligations", foundRisk: "Clauses to read twice", nothing: "Nothing found for this section.",
    addToDeadlines: "Track this date", tracked: "Tracked",
    context: "In context",
    emptyDoc: "Nothing loaded yet. Paste the text, or open a text file.",
    deadlinesTitle: "Your dates", deadlinesEmpty: "No dates tracked yet. Read a document and add the ones that matter.",
    when: "Date", what: "What", remove: "Remove", copyIcs: "Copy as calendar file", copied: "Copied",
    copyFail: "Copying did not work here. Select the text and copy it yourself.",
    icsNote: "Paste this into a file ending in .ics and your calendar will take it.",
    compareTitle: "Two drafts", compareIntro: "Paste the first version and the second. Only the sentences that changed are shown.",
    versionA: "First version", versionB: "Second version", compare: "Compare",
    added: "Added", removed: "Removed", unchanged: "unchanged", noDiff: "The two versions read the same.",
    redactTitle: "Hide the personal details", redactIntro: "Masks what should not leave the room before you share or paste a document elsewhere.",
    email: "Email addresses", phone: "Phone numbers", account: "Account and card numbers", id: "National ID and organisation numbers", url: "Web addresses",
    redactRun: "Mask these", redactCopy: "Copy the masked text", maskedCount: "{n} places masked",
    aiTitle: "AI, when you want it",
    aiIntro: "Reading, dates, comparing and masking never use credits. These three do, and each says how much before it runs.",
    explainTitle: "Explain a clause", explainHelp: "Paste the clause you are unsure about and get it in plain words.",
    explainPh: "Paste the clause here", explainRun: "Explain it",
    riskTitle: "A second opinion on the whole document", riskHelp: "Reads the document and lists what it would flag, with the sentence it came from.",
    riskRun: "Read it for me",
    askTitle: "Ask about the document", askHelp: "One question at a time about the text you loaded.",
    askPh: "What does the termination clause mean for me?", askRun: "Ask",
    photoPick: "Photo of a page", photoRun: "Read the page", noPhoto: "Choose a photo first.",
    estimate: "About {n} credits", confirm: "This will use about {n} credits. Continue?", continue: "Continue", cancel: "Cancel",
    spent: "That used {n} credits.", spentUnknown: "Done.",
    working: "Working", stopWaiting: "Stop waiting", stopped: "Stopped waiting. The request may still finish and cost credits.",
    err: "That did not work. Try again in a moment.", quota: "You are out of credits for now. The rest of the app still works.",
    needText: "Load a document first.", needClause: "Paste the clause first.",
    offline: "Running without the host: what you load is kept in this window only.",
    disclaimer: "This is not legal advice. For anything you are about to sign, have a person read it.",
  },
  nb: {
    app: "Dokumenthjelper",
    tabRead: "Les", tabDeadlines: "Frister", tabCompare: "Sammenlign", tabRedact: "Skjul",
    readTitle: "Hva som står i dokumentet",
    readIntro: "Lim inn en kontrakt, et brev eller et dokument. Alt på denne skjermen regnes ut på din egen enhet, og ingenting her bruker kreditter.",
    pastePh: "Lim inn teksten her", load: "Åpne en tekstfil",
    analyse: "Les dokumentet", clear: "Tøm",
    stats: "Dokumentet", words: "ord", chars: "tegn", readTime: "min", sentences: "setninger",
    photoCost: "Et bilde av en side koster cirka {n} kreditter. Å skrive eller laste en tekstfil er gratis.",
    foundDates: "Datoer og frister", relativeTitle: "Perioder skrevet i dager, uker eller måneder", foundAmounts: "Beløp", foundNotice: "Oppsigelse og varsel",
    foundDuty: "Forpliktelser", foundRisk: "Punkter å lese to ganger", nothing: "Fant ingenting i denne delen.",
    addToDeadlines: "Følg denne datoen", tracked: "Følges",
    context: "I sammenheng",
    emptyDoc: "Ingenting lastet ennå. Lim inn teksten, eller åpne en tekstfil.",
    deadlinesTitle: "Dine datoer", deadlinesEmpty: "Ingen datoer følges ennå. Les et dokument og legg til de som betyr noe.",
    when: "Dato", what: "Hva", remove: "Fjern", copyIcs: "Kopier som kalenderfil", copied: "Kopiert",
    copyFail: "Kopiering virket ikke her. Merk teksten og kopier selv.",
    icsNote: "Lim dette inn i en fil som slutter på .ics, så tar kalenderen din den.",
    compareTitle: "To utkast", compareIntro: "Lim inn første og andre versjon. Bare setningene som er endret vises.",
    versionA: "Første versjon", versionB: "Andre versjon", compare: "Sammenlign",
    added: "Lagt til", removed: "Fjernet", unchanged: "uendret", noDiff: "Versjonene er like.",
    redactTitle: "Skjul personopplysningene", redactIntro: "Maskerer det som ikke bør ut før du deler eller limer inn dokumentet et annet sted.",
    email: "E-postadresser", phone: "Telefonnumre", account: "Konto- og kortnumre", id: "Fødselsnummer og organisasjonsnummer", url: "Nettadresser",
    redactRun: "Masker disse", redactCopy: "Kopier den maskerte teksten", maskedCount: "{n} steder maskert",
    aiTitle: "KI, når du vil",
    aiIntro: "Lesing, datoer, sammenligning og maskering bruker aldri kreditter. Disse tre gjør det, og hver av dem sier hvor mye før den kjører.",
    explainTitle: "Forklar et punkt", explainHelp: "Lim inn punktet du er usikker på, og få det i klarspråk.",
    explainPh: "Lim inn punktet her", explainRun: "Forklar det",
    riskTitle: "En andremening om hele dokumentet", riskHelp: "Leser dokumentet og lister opp det den vil flagge, med setningen det kom fra.",
    riskRun: "Les det for meg",
    askTitle: "Spør om dokumentet", askHelp: "Ett spørsmål om gangen om teksten du lastet.",
    askPh: "Hva betyr oppsigelsesklausulen for meg?", askRun: "Spør",
    photoPick: "Bilde av en side", photoRun: "Les siden", noPhoto: "Velg et bilde først.",
    estimate: "Cirka {n} kreditter", confirm: "Dette bruker cirka {n} kreditter. Fortsette?", continue: "Fortsett", cancel: "Avbryt",
    spent: "Det brukte {n} kreditter.", spentUnknown: "Ferdig.",
    working: "Jobber", stopWaiting: "Slutt å vente", stopped: "Sluttet å vente. Forespørselen kan fortsatt bli fullført og koste kreditter.",
    err: "Det virket ikke. Prøv igjen om litt.", quota: "Du har ikke flere kreditter nå. Resten av appen virker fortsatt.",
    needText: "Last et dokument først.", needClause: "Lim inn punktet først.",
    offline: "Kjører uten vert: det du laster inn holdes bare i dette vinduet.",
    disclaimer: "Dette er ikke juridisk rådgivning. Skal du signere noe, la et menneske lese det.",
  },
};

let lang = "en";
let anna = null;
let text = "";
let analysis = null;
let deadlines = [];
let masked = "";
let busyTimer = null;
let stopRequested = false;

const t = (k, vars) => {
  const s = (S[lang] && S[lang][k]) || S.en[k] || k;
  return vars ? s.replace(/\{(\w+)\}/g, (_, v) => (vars[v] ?? "")) : s;
};

/* --------------------------------------------------------------- storage */

async function load(key, fallback) {
  if (!anna) return fallback;
  try { const r = await anna.storage.get({ key: "doc-mate:" + key }); return r && r.value !== undefined && r.value !== null ? r.value : fallback; }
  catch { return fallback; }
}
async function save(key, value) {
  if (!anna) return;
  try { await anna.storage.set({ key: "doc-mate:" + key, value }); } catch { /* keep working without persistence */ }
}

/* ----------------------------------------------------------------- utils */

const MONTHS = {
  en: ["january","february","march","april","may","june","july","august","september","october","november","december"],
  nb: ["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],
};

const pad = (n) => String(n).padStart(2, "0");
const toIso = (y, m, d) => {
  const year = y < 100 ? (y > 70 ? 1900 + y : 2000 + y) : y;
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return `${year}-${pad(m)}-${pad(d)}`;
};

function sentencesOf(input) {
  return String(input)
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-ZÆØÅ0-9(])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

function sentenceAt(input, index) {
  // A sentence ends at . ! or ? when the next word starts with a capital.
  // That keeps "1. januar 2027" and "2.400,00" in one piece.
  const startsSentence = (at) => {
    const rest = input.slice(at).match(/^\s*([\s\S])/);
    const next = rest ? rest[1] : "";
    return !next || /[A-ZÆØÅÀ-Þ"'«(]/.test(next);
  };
  let start = index;
  while (start > 0 && index - start < 400) {
    const prev = input[start - 1];
    if (/[.!?]/.test(prev) && startsSentence(start)) break;
    if (prev === "\n" && (input[start] || " ") === "\n") break;
    start -= 1;
  }
  let end = index;
  while (end < input.length && end - index < 400) {
    if (/[.!?]/.test(input[end]) && startsSentence(end + 1)) { end += 1; break; }
    if (input[end] === "\n" && (input[end + 1] || " ") === "\n") break;
    end += 1;
  }
  return input.slice(start, end).replace(/\s+/g, " ").trim();
}

function contextAround(input, index, len) {
  const start = Math.max(0, index - 90);
  const end = Math.min(input.length, index + len + 90);
  return (start > 0 ? "…" : "") + input.slice(start, end).replace(/\s+/g, " ").trim() + (end < input.length ? "…" : "");
}

/* -------------------------------------------------------------- analysis */

function findDates(input) {
  const out = [];
  const push = (iso, raw, index, len) => {
    if (!iso) return;
    if (out.some((d) => d.iso === iso && Math.abs(d.index - index) < 5)) return;
    out.push({ iso, raw, index, context: contextAround(input, index, len), sentence: sentenceAt(input, index) });
  };

  let m;
  const iso = /\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/g;
  while ((m = iso.exec(input))) push(toIso(+m[1], +m[2], +m[3]), m[0], m.index, m[0].length);

  const dotted = /\b(\d{1,2})[./](\d{1,2})[./](\d{2,4})\b/g;
  while ((m = dotted.exec(input))) push(toIso(+m[3], +m[2], +m[1]), m[0], m.index, m[0].length);

  const monthNames = [...MONTHS.en, ...MONTHS.nb].join("|");
  const dayMonth = new RegExp(`\\b(\\d{1,2})\\.?\\s+(${monthNames})[a-zæøå]*\\.?\\s+(\\d{4})\\b`, "gi");
  while ((m = dayMonth.exec(input))) {
    const name = m[2].toLowerCase();
    const month = (MONTHS.en.indexOf(name) + 1) || (MONTHS.nb.indexOf(name) + 1);
    push(toIso(+m[3], month, +m[1]), m[0], m.index, m[0].length);
  }

  const monthDay = new RegExp(`\\b(${monthNames})[a-zæøå]*\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})\\b`, "gi");
  while ((m = monthDay.exec(input))) {
    const name = m[1].toLowerCase();
    const month = (MONTHS.en.indexOf(name) + 1) || (MONTHS.nb.indexOf(name) + 1);
    push(toIso(+m[3], month, +m[2]), m[0], m.index, m[0].length);
  }

  return out.sort((a, b) => a.index - b.index);
}

function findRelative(input) {
  const out = [];
  const re = /\b(within|innen|senest|no later than|at least|minst|i løpet av)\s+(\d{1,3})\s*(days?|dager?|weeks?|uker?|months?|måneder?|years?|år)\b/gi;
  let m;
  while ((m = re.exec(input))) out.push({ raw: m[0], index: m.index, context: contextAround(input, m.index, m[0].length) });
  return out;
}

function findAmounts(input) {
  const out = [];
  const re = /(?:\b(?:NOK|EUR|USD|GBP|SEK|DKK)\s?\d[\d\s.,]*)|(?:€\s?\d[\d\s.,]*)|(?:\$\s?\d[\d\s.,]*)|(?:£\s?\d[\d\s.,]*)|(?:\d[\d\s.,]*\s?(?:kr|NOK|EUR|USD|GBP|SEK|DKK)\b)/gi;
  let m;
  while ((m = re.exec(input))) {
    const raw = m[0].trim().replace(/\s+/g, " ");
    if (out.some((a) => a.raw === raw)) continue;
    out.push({ raw, index: m.index, context: contextAround(input, m.index, m[0].length) });
  }
  return out;
}

function findSentences(input, re) {
  return sentencesOf(input)
    .filter((s) => re.test(s))
    .map((s) => ({ raw: s }));
}

const PATTERNS = {
  notice: /\b(notice|termination|terminate|oppsigelse|si opp|avslutning|varsel|opphør)\b/i,
  duty: /\b(shall|must|agrees to|is required to|may not|skal|plikter|forplikter|kan ikke|må)\b/i,
  risk: /\b(auto-?renew|automatically renew|fornyes automatisk|automatisk fornyelse|binding|bindende|penalty|gebyr|indemnif|hold harmless|non-?compete|konkurranseklausul|without notice|uten varsel|interest|renter|deposit|depositum|penalty interest|forsinkelsesrente|exclusive|eksklusiv|cancellation fee|avbestillingsgebyr)\b/i,
};

function analyse(input) {
  const words = (input.match(/[\p{L}\p{N}]+/gu) || []).length;
  const sentences = sentencesOf(input);
  return {
    words,
    chars: input.length,
    minutes: Math.max(1, Math.round(words / 200)),
    sentences: sentences.length,
    dates: findDates(input),
    relative: findRelative(input),
    amounts: findAmounts(input),
    notice: findSentences(input, PATTERNS.notice).slice(0, 12),
    duty: findSentences(input, PATTERNS.duty).slice(0, 20),
    risk: findSentences(input, PATTERNS.risk).slice(0, 20),
  };
}

/* ------------------------------------------------------------------ diff */

function diffSentences(a, b) {
  const A = sentencesOf(a), B = sentencesOf(b);
  const n = A.length, m = B.length;
  if (n * m > 250000) {
    // Too large for the table: fall back to a set comparison.
    const setA = new Set(A), setB = new Set(B);
    return {
      removed: A.filter((s) => !setB.has(s)),
      added: B.filter((s) => !setA.has(s)),
      same: A.filter((s) => setB.has(s)).length,
    };
  }
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const removed = [], added = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) removed.push(A[i++]);
    else added.push(B[j++]);
  }
  while (i < n) removed.push(A[i++]);
  while (j < m) added.push(B[j++]);
  return { removed, added, same: Math.min(n, m) - removed.length + Math.max(0, Math.min(n, m) - added.length) - 0 };
}

/* -------------------------------------------------------------- redaction */

const DIGIT_RUN = /(^|[^\w])(\+?\d[\d\s().-]{4,}\d)(?![\w])/g;

const digitsOf = (s) => (s.match(/\d/g) || []).length;

// Ranges are digit counts, so a Norwegian phone in three groups and a card number
// in four both land on the right rule.
const REDACT_RANGES = {
  phone: [7, 15],
  account: [11, 19],
  id: [9, 11],
};

function maskOf(match) {
  return "•".repeat(Math.min(14, Math.max(4, match.length)));
}

function applyRedaction(input, chosen) {
  let out = input, count = 0;

  if (chosen.includes("email")) out = out.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => { count += 1; return maskOf(m); });
  if (chosen.includes("url")) out = out.replace(/https?:\/\/[^\s)]+/g, (m) => { count += 1; return maskOf(m); });

  const ranges = chosen.map((k) => REDACT_RANGES[k]).filter(Boolean);
  if (ranges.length) {
    out = out.replace(DIGIT_RUN, (whole, before, run) => {
      const n = digitsOf(run);
      if (!ranges.some(([min, max]) => n >= min && n <= max)) return whole;
      count += 1;
      return before + maskOf(run);
    });
  }
  return { out, count };
}

/* ------------------------------------------------------------------- ICS */

function icsText() {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Doc Mate//Doc Mate//EN", "CALSCALE:GREGORIAN"];
  for (const d of deadlines) {
    const day = String(d.date).replace(/-/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${d.id}@doc-mate`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${day}`,
      `SUMMARY:${String(d.title || t("when")).replace(/[,;]/g, " ")}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/* ------------------------------------------------------------- rendering */

function setTab(name) {
  status("");
  document.querySelectorAll("#tabs button").forEach((b) => {
    const on = b.dataset.tab === name;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  for (const v of ["read", "deadlines", "compare", "redact"]) {
    const node = $("view-" + v);
    if (node) node.hidden = v !== name;
  }
  if (name === "deadlines") renderDeadlines();
  if (name === "redact") renderRedact();
  window.scrollTo(0, 0);
}

function status(msg, isError) {
  const node = $("status");
  node.textContent = msg || "";
  node.classList.toggle("error", !!isError);
}

function fmtDate(iso) {
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return iso;
  try { return d.toLocaleDateString(lang === "nb" ? "nb-NO" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch { return iso; }
}

function findingList(items, render) {
  const box = el("div", "findings");
  if (!items.length) { box.appendChild(el("p", "empty", t("nothing"))); return box; }
  for (const item of items) box.appendChild(render(item));
  return box;
}

function renderRead() {
  const wrap = $("readOut");
  wrap.innerHTML = "";
  if (!analysis) { wrap.appendChild(el("p", "empty", t("emptyDoc"))); return; }

  const facts = el("div", "facts");
  const add = (label, value) => {
    const row = el("div", "fact");
    row.append(el("span", "fact-label", label), el("span", "fact-value", String(value)));
    facts.appendChild(row);
  };
  add(t("words"), analysis.words);
  add(t("sentences"), analysis.sentences);
  add(t("readTime"), analysis.minutes);
  wrap.appendChild(facts);

  wrap.appendChild(el("h3", "", t("foundDates")));
  wrap.appendChild(findingList(analysis.dates, (d) => {
    const row = el("div", "finding");
    const head = el("div", "finding-head");
    head.appendChild(el("b", "", fmtDate(d.iso)));
    head.appendChild(el("span", "raw", d.raw));
    const btn = el("button", "ghost small", t("addToDeadlines"));
    btn.onclick = () => { addDeadline(d); btn.textContent = t("tracked"); btn.disabled = true; };
    head.appendChild(btn);
    row.appendChild(head);
    row.appendChild(el("p", "context", d.context));
    return row;
  }));

  if (analysis.relative.length) {
    wrap.appendChild(el("h3", "", t("relativeTitle")));
    wrap.appendChild(findingList(analysis.relative, (d) => {
      const row = el("div", "finding");
      row.appendChild(el("b", "", d.raw));
      row.appendChild(el("p", "context", d.context));
      return row;
    }));
  }

  wrap.appendChild(el("h3", "", t("foundAmounts")));
  wrap.appendChild(findingList(analysis.amounts, (a) => {
    const row = el("div", "finding");
    row.appendChild(el("b", "", a.raw));
    row.appendChild(el("p", "context", a.context));
    return row;
  }));

  wrap.appendChild(el("h3", "", t("foundNotice")));
  wrap.appendChild(findingList(analysis.notice, (s) => {
    const row = el("div", "finding");
    row.appendChild(el("p", "sentence", s.raw));
    return row;
  }));

  wrap.appendChild(el("h3", "", t("foundRisk")));
  wrap.appendChild(findingList(analysis.risk, (s) => {
    const row = el("div", "finding risk");
    row.appendChild(el("p", "sentence", s.raw));
    return row;
  }));

  wrap.appendChild(el("h3", "", t("foundDuty")));
  wrap.appendChild(findingList(analysis.duty, (s) => {
    const row = el("div", "finding");
    row.appendChild(el("p", "sentence", s.raw));
    return row;
  }));
}

function suggestTitle(d) {
  const clean = String(d.sentence || d.context || d.raw).replace(/^…|…$/g, "").replace(/\s+/g, " ").trim();
  const cut = clean.length > 80 ? clean.slice(0, 77).trimEnd() + "…" : clean;
  return cut || d.raw;
}

function addDeadline(d) {
  if (deadlines.some((x) => x.date === d.iso)) return;
  deadlines = [...deadlines, { id: "d" + Date.now() + Math.round(Math.random() * 1000), date: d.iso, title: suggestTitle(d) }]
    .sort((a, b) => a.date.localeCompare(b.date));
  save("deadlines", deadlines);
}

function renderDeadlines() {
  const box = $("deadlineList");
  box.innerHTML = "";
  if (!deadlines.length) { box.appendChild(el("p", "empty", t("deadlinesEmpty"))); return; }
  for (const d of deadlines) {
    const row = el("div", "item");
    const main = el("div", "item-main");
    main.appendChild(el("span", "item-name", fmtDate(d.date)));
    const name = el("input", "deadline-name");
    name.type = "text";
    name.value = d.title;
    name.setAttribute("aria-label", t("what"));
    name.onchange = () => { d.title = name.value.trim() || d.title; save("deadlines", deadlines); $("icsPreview").textContent = icsText(); };
    main.appendChild(name);
    row.appendChild(main);
    const del = el("button", "ghost quiet", t("remove"));
    del.onclick = () => { deadlines = deadlines.filter((x) => x.id !== d.id); save("deadlines", deadlines); renderDeadlines(); };
    row.appendChild(del);
    box.appendChild(row);
  }
  $("icsWrap").hidden = !deadlines.length;
  $("icsPreview").textContent = deadlines.length ? icsText() : "";
}

function renderRedact() {
  const chosen = [...document.querySelectorAll("#redactCats input:checked")].map((i) => i.value);
  const { out, count } = applyRedaction(text, chosen);
  masked = out;
  const box = $("redactOut");
  box.innerHTML = "";
  if (!text) { box.appendChild(el("p", "empty", t("needText"))); return; }
  box.appendChild(el("p", "count", t("maskedCount", { n: count })));
  const pre = el("pre", "masked", out.slice(0, 4000));
  pre.id = "redactPreview";
  box.appendChild(pre);
  $("redactActions").hidden = false;
  $("redactCopy").hidden = false;
}

function renderCompare() {
  const a = $("verA").value, b = $("verB").value;
  const box = $("compareOut");
  box.innerHTML = "";
  if (!a.trim() || !b.trim()) { box.appendChild(el("p", "empty", t("nothing"))); return; }
  const { removed, added, same } = diffSentences(a, b);
  box.appendChild(el("p", "count", `${added.length} ${t("added")} · ${removed.length} ${t("removed")} · ${same} ${t("unchanged")}`));
  if (!added.length && !removed.length) { box.appendChild(el("p", "empty", t("noDiff"))); return; }
  if (added.length) {
    box.appendChild(el("h3", "", t("added")));
    const ul = el("ul", "diff added");
    for (const s of added) ul.appendChild(el("li", "", s));
    box.appendChild(ul);
  }
  if (removed.length) {
    box.appendChild(el("h3", "", t("removed")));
    const ul = el("ul", "diff removed");
    for (const s of removed) ul.appendChild(el("li", "", s));
    box.appendChild(ul);
  }
}

/* -------------------------------------------------------------------- AI */

const AI_PHOTO = 5;
const AI_EXPLAIN = 5;
const AI_RISK = 8;
const AI_ASK = 4;

function explainError(err) {
  const code = err && (err.code || (err.error && err.error.code));
  if (code === "quota_exceeded" || code === -32011) return t("quota");
  return t("err");
}

function startBusy(label) {
  stopRequested = false;
  const started = Date.now();
  status(label + "…");
  $("busy").hidden = false;
  clearInterval(busyTimer);
  busyTimer = setInterval(() => {
    const s = Math.round((Date.now() - started) / 1000);
    status(`${label}… ${s}s`);
  }, 1000);
}
function endBusy() { clearInterval(busyTimer); busyTimer = null; $("busy").hidden = true; }

async function callModel(prompt, maxTokens) {
  if (!anna) throw new Error("no-host");
  const r = await anna.llm.complete({ messages: [{ role: "user", content: prompt }], maxTokens });
  const out = (r && r.content && r.content.text) || "";
  const credits = r && r.usage && typeof r.usage.credits === "number" ? r.usage.credits : null;
  return { out, credits };
}

function confirmCost(n, run) {
  const box = $("confirm");
  box.innerHTML = "";
  box.hidden = false;
  box.appendChild(el("p", "", t("confirm", { n })));
  const yes = el("button", "primary", t("continue"));
  const no = el("button", "ghost", t("cancel"));
  yes.onclick = () => { box.hidden = true; run(); };
  no.onclick = () => { box.hidden = true; };
  box.append(yes, no);
}

function reportSpent(credits) {
  if (credits === null) return status(t("spentUnknown"));
  status(t("spent", { n: Math.round(credits * 10) / 10 }));
}

function aiOutput(target, value) {
  const box = $(target);
  box.hidden = false;
  box.textContent = value;
}

async function runPhoto() {
  const file = ($("photoInput").files || [])[0];
  if (!file) return status(t("noPhoto"), true);
  confirmCost(AI_PHOTO, async () => {
    startBusy(t("photoRun"));
    try {
      const data = await downscale(file);
      const content = [
        { type: "text", text: "Transcribe the text in this photo of a page, exactly as written, keeping line breaks. Return only the text. If part is unreadable, write [unreadable] there." },
        { type: "image", data: data.data, mimeType: data.mime },
      ];
      if (!anna) throw new Error("no-host");
      const r = await anna.llm.complete({ messages: [{ role: "user", content }], maxTokens: 2000 });
      if (stopRequested) return;
      const out = (r && r.content && r.content.text) || "";
      const credits = r && r.usage && typeof r.usage.credits === "number" ? r.usage.credits : null;
      text = (text ? text + "\n\n" : "") + out.trim();
      $("docText").value = text;
      analysis = analyse(text);
      renderRead();
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

function downscale(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 1400 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL("image/jpeg", 0.85);
      URL.revokeObjectURL(url);
      resolve({ data: data.split(",")[1], mime: "image/jpeg" });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
    img.src = url;
  });
}

async function runExplain() {
  const clause = $("clause").value.trim();
  if (!clause) return status(t("needClause"), true);
  confirmCost(AI_EXPLAIN, async () => {
    startBusy(t("explainRun"));
    try {
      const prompt = `Explain this contract clause in plain ${lang === "nb" ? "Norwegian" : "English"}, in at most five short sentences. Say what it obliges the reader to do and what happens if they do not. Do not give legal advice, and say plainly when the clause is ambiguous.\n\nClause: ${clause}`;
      const { out, credits } = await callModel(prompt, 700);
      if (stopRequested) return;
      aiOutput("explainOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

async function runRisk() {
  if (!text.trim()) return status(t("needText"), true);
  confirmCost(AI_RISK, async () => {
    startBusy(t("riskRun"));
    try {
      const prompt = `Read this document and list at most six things a careful reader should look at twice. For each: the point in one sentence, and the exact sentence from the document it comes from. Write in ${lang === "nb" ? "Norwegian" : "English"}. Do not give legal advice. If there is nothing worth flagging, say so.\n\nDocument:\n${text.slice(0, 12000)}`;
      const { out, credits } = await callModel(prompt, 1200);
      if (stopRequested) return;
      aiOutput("riskOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

async function runAsk() {
  const q = $("question").value.trim();
  if (!q) return status(t("needClause"), true);
  if (!text.trim()) return status(t("needText"), true);
  confirmCost(AI_ASK, async () => {
    startBusy(t("askRun"));
    try {
      const prompt = `Answer this question about the document below in at most four sentences, quoting the sentence you rely on. If the document does not answer it, say so. Write in ${lang === "nb" ? "Norwegian" : "English"}.\n\nQuestion: ${q}\n\nDocument:\n${text.slice(0, 12000)}`;
      const { out, credits } = await callModel(prompt, 700);
      if (stopRequested) return;
      aiOutput("askOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

/* ------------------------------------------------------------------ wire */

async function copyText(value, sourceId) {
  try { await navigator.clipboard.writeText(value); status(t("copied")); return; }
  catch { /* fall through to selecting the visible text */ }
  const source = sourceId ? $(sourceId) : null;
  if (source) {
    const range = document.createRange();
    range.selectNodeContents(source);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    status(t("copyFail"), true);
    return;
  }
  const ta = $("copyFallback");
  ta.value = value;
  ta.hidden = false;
  ta.focus();
  ta.select();
  status(t("copyFail"), true);
}

function applyText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
  $("lang").value = lang;
  $("photoCost").textContent = t("photoCost", { n: AI_PHOTO });
  $("explainCost").textContent = t("estimate", { n: AI_EXPLAIN });
  $("riskCost").textContent = t("estimate", { n: AI_RISK });
  $("askCost").textContent = t("estimate", { n: AI_ASK });
}

function wire() {
  document.querySelectorAll("#tabs button").forEach((b) => { b.onclick = () => setTab(b.dataset.tab); });
  $("lang").onchange = (e) => { lang = e.target.value; save("lang", lang); applyText(); if (analysis) renderRead(); renderDeadlines(); renderRedact(); renderCompare(); };

  $("fileInput").onchange = async (e) => {
    const files = [...(e.target.files || [])];
    const parts = [];
    for (const f of files) {
      try { parts.push(await f.text()); } catch { /* skip unreadable */ }
    }
    if (parts.length) {
      text = (text ? text + "\n\n" : "") + parts.join("\n\n");
      $("docText").value = text;
      status("");
    }
  };

  $("docText").oninput = (e) => { text = e.target.value; };

  $("analyse").onclick = () => {
    text = $("docText").value;
    if (!text.trim()) { analysis = null; renderRead(); return status(t("needText"), true); }
    analysis = analyse(text);
    save("lastText", text.slice(0, 20000));
    renderRead();
    setTab("read");
  };

  $("clearDoc").onclick = () => { text = ""; analysis = null; $("docText").value = ""; renderRead(); save("lastText", ""); status(""); };

  $("copyIcs").onclick = () => copyText(icsText(), "icsPreview");
  $("compareRun").onclick = renderCompare;
  $("redactRun").onclick = renderRedact;
  $("redactCopy").onclick = () => copyText(masked, "redactPreview");
  document.querySelectorAll("#redactCats input").forEach((i) => { i.onchange = () => renderRedact(); });

  $("photoInput").onchange = () => { $("photoRun").disabled = !($("photoInput").files || []).length; };
  $("photoRun").onclick = runPhoto;
  $("explainRun").onclick = runExplain;
  $("riskRun").onclick = runRisk;
  $("askRun").onclick = runAsk;
  $("stopBtn").onclick = () => { stopRequested = true; endBusy(); status(t("stopped")); };
}

async function main() {
  try { anna = await AnnaAppRuntime.connect(); } catch { anna = null; }
  const nav = (navigator.language || "en").toLowerCase();
  lang = nav.startsWith("nb") || nav.startsWith("no") ? "nb" : "en";
  const storedLang = await load("lang", null);
  if (storedLang === "en" || storedLang === "nb") lang = storedLang;
  deadlines = await load("deadlines", []);
  if (!Array.isArray(deadlines)) deadlines = [];
  const lastText = await load("lastText", "");
  if (typeof lastText === "string" && lastText) { text = lastText; $("docText").value = lastText; analysis = analyse(lastText); }

  applyText();
  wire();
  setTab("read");
  renderRead();
  if (anna) {
    try { await anna.window.set_title({ title: t("app") }); } catch { /* older hosts */ }
    try { await anna.window.ready({}); } catch { /* older hosts */ }
  } else {
    status(t("offline"));
  }
}

main();
