import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";

const APP = { slug: "doc-mate" };
const I18N = {
  en: { title: "Doc Mate", tabDoc: "Document", tabAsk: "Ask", load: "Load text files or photos of pages", pastePh: "Or paste the text here", mode: "Mode",
    mSign: "What am I signing", mSum: "Summary", mStudy: "Study notes", analyze: "Analyze", summary: "Summary", points: "Key points", risks: "Watch out for",
    facts: "Amounts and deadlines", ask: "Questions to ask before agreeing", noRisks: "No clear risks found.", askHelp: "Analyze a document first, then ask about it here.",
    qPh: "Ask about the document", send: "Ask", quote: "From the document", needDoc: "Add a document first.", reading: "Reading pages...", working: "Working...",
    err: "Something went wrong. Try again.", quota: "You are out of credits for now.", copied: "Copied", copyFail: "Could not copy", files: "files loaded",
    long: "Long document: only the first part was used.", clear: "Clear",
    disclaimer: "AI can miss or misread things. This is not legal, medical or financial advice. Read the original before you sign. Documents are sent only to Anna's model and are not stored by this app." },
  nb: { title: "Dokumentkompis", tabDoc: "Dokument", tabAsk: "Spør", load: "Last inn tekstfiler eller bilder av sider", pastePh: "Eller lim inn teksten her", mode: "Modus",
    mSign: "Hva signerer jeg", mSum: "Sammendrag", mStudy: "Studienotater", analyze: "Analyser", summary: "Sammendrag", points: "Hovedpunkter", risks: "Vær oppmerksom på",
    facts: "Beløp og frister", ask: "Spørsmål å stille før du sier ja", noRisks: "Fant ingen tydelige risikoer.", askHelp: "Analyser et dokument først, og spør om det her.",
    qPh: "Spør om dokumentet", send: "Spør", quote: "Fra dokumentet", needDoc: "Legg til et dokument først.", reading: "Leser sider...", working: "Jobber...",
    err: "Noe gikk galt. Prøv igjen.", quota: "Du har ikke flere kreditter akkurat nå.", copied: "Kopiert", copyFail: "Kunne ikke kopiere", files: "filer lastet",
    long: "Langt dokument: bare første del ble brukt.", clear: "Tøm",
    disclaimer: "KI kan overse eller misforstå ting. Dette er ikke juridisk, medisinsk eller økonomisk rådgivning. Les originalen før du signerer. Dokumenter sendes bare til Annas modell og lagres ikke av denne appen." },
};

const $ = (id) => document.getElementById(id);
let anna = null, lang = "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const esc = (s) => { const d = document.createElement("div"); d.textContent = String(s ?? ""); return d.innerHTML; };
const setStatus = (m) => { $("status").textContent = m || ""; };
function busy(on) { document.body.classList.toggle("busy", on); if (on) setStatus(t("working")); }
function explain(e) { return e && e.code === "quota_exceeded" ? t("quota") : t("err"); }
function parseJson(text) {
  const s = String(text || ""), a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no json");
  return JSON.parse(s.slice(a, b + 1));
}
// One call, JSON reply. Retries once when the model wraps or breaks the JSON.
async function llm(content, maxTokens) {
  const parts = typeof content === "string" ? [{ type: "text", text: content }] : content;
  let last;
  for (let i = 0; i < 2; i++) {
    const r = await anna.llm.complete({ messages: [{ role: "user", content: parts }], maxTokens });
    try { return parseJson(r.content.text); } catch (e) { last = e; }
  }
  throw last;
}
async function sget(key, def) { try { const r = await anna.storage.get({ key: APP.slug + ":" + key }); return r.value ?? def; } catch { return def; } }
async function sset(key, value) { try { await anna.storage.set({ key: APP.slug + ":" + key, value }); } catch { setStatus(t("err")); } }
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => (e.placeholder = t(e.dataset.i18nPh)));
  document.querySelectorAll("option[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
}
const langName = () => (lang === "nb" ? "Norwegian (bokmål)" : "English");
// Read an image file, downscale, return {data, mime, url}.
function readImage(file) {
  return new Promise((res, rej) => {
    if (!file || file.size > 20 * 1024 * 1024) return rej(new Error("bad file"));
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const url2 = c.toDataURL("image/jpeg", 0.82); URL.revokeObjectURL(url);
      res({ data: url2.split(",")[1], mime: "image/jpeg", url: url2 });
    };
    img.onerror = () => rej(new Error("bad image"));
    img.src = url;
  });
}
function readText(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsText(file); });
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); setStatus(t("copied")); return; } catch {}
  const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); setStatus(t("copied")); } catch { setStatus(t("copyFail")); }
  ta.remove();
}
const list = (arr, tag) => `<${tag}>${(arr || []).map((x) => `<li>${esc(x)}</li>`).join("")}</${tag}>`;
function wireTabs(onTab) {
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => {
    document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("main > section").forEach((s) => (s.hidden = s.id !== b.dataset.tab));
    if (onTab) onTab(b.dataset.tab);
  }));
}
async function boot(init) {
  try { anna = await AnnaAppRuntime.connect(); } catch { setStatus("Standalone preview (no host)."); }
  const nav = (navigator.language || "en").toLowerCase();
  lang = nav.startsWith("nb") || nav.startsWith("no") ? "nb" : "en";
  if (anna) {
    const s = await sget("lang", null); if (s === "en" || s === "nb") lang = s;
    try { await anna.window.set_title({ title: I18N[lang].title }); } catch {}
  }
  $("lang").value = lang;
  $("lang").onchange = async (e) => { lang = e.target.value; applyLang(); if (window.onLang) window.onLang(); if (anna) await sset("lang", lang); };
  applyLang();
  await init();
  if (anna) { try { await anna.window.ready({}); } catch {} }
}

let docText = "", pending = [], res = null, chat = [];
const MAX = 40000;

async function ocr(im) {
  const out = await llm([{ type: "text", text: `Transcribe all text on this page exactly, keep the original language. Reply with JSON only: {"text":"..."}` },
    { type: "image", data: im.data, mimeType: im.mime }], 3500);
  return String(out.text || "");
}
async function gather() {
  let parts = [$("text").value.trim()];
  if (pending.length) {
    setStatus(t("reading"));
    for (const p of pending) parts.push(p.kind === "img" ? await ocr(p.im) : p.text);
    pending = []; $("previews").textContent = "";
  }
  docText = parts.filter(Boolean).join("\n\n");
  $("text").value = docText;
  return docText;
}
async function analyze() {
  busy(true);
  try {
    if (!(await gather())) { setStatus(t("needDoc")); return; }
    const mode = $("mode").value, long = docText.length > MAX;
    const focus = mode === "sign" ? "The reader may be about to sign or accept this. Be sharp about one-sided clauses, auto-renewal, fees, penalties, liability, data use, termination and anything unusual."
      : mode === "study" ? "The reader is studying. Give clear notes and the ideas worth remembering." : "Give a brief neutral summary.";
    res = await llm(`You explain documents in plain words. ${focus} Use only the document. Write in ${langName()}.\nDOCUMENT:\n${docText.slice(0, MAX)}\n\n` +
      `Reply with JSON only: {"title":"","doc_type":"","summary":"3-5 sentences","key_points":["..."],"facts":["amounts, dates, deadlines"],` +
      `"risks":[{"level":"high|medium|low","clause":"short quote or reference","why":"plain explanation"}],"questions":["questions to ask before agreeing"]}`, 3000);
    res.long = long; chat = []; renderOut(); renderChat(); setStatus("");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}
function renderOut() {
  const r = res, o = $("out"); o.hidden = false;
  const lvl = (l) => ({ high: "hi", medium: "mid", low: "lo" })[String(l).toLowerCase()] || "mid";
  o.innerHTML = `<h2>${esc(r.title)} <small class="muted">${esc(r.doc_type)}</small></h2>${r.long ? `<p class="muted">${esc(t("long"))}</p>` : ""}` +
    `<h3>${esc(t("summary"))}</h3><p>${esc(r.summary)}</p><h3>${esc(t("points"))}</h3>${list(r.key_points, "ul")}` +
    ((r.facts || []).length ? `<h3>${esc(t("facts"))}</h3>${list(r.facts, "ul")}` : "") +
    `<h3>${esc(t("risks"))}</h3>` + ((r.risks || []).length ? r.risks.map((k) => `<div class="card ${lvl(k.level)}"><small>${esc(k.level)}</small> <b>${esc(k.clause)}</b><br>${esc(k.why)}</div>`).join("") : `<p>${esc(t("noRisks"))}</p>`) +
    ((r.questions || []).length ? `<h3>${esc(t("ask"))}</h3>${list(r.questions, "ul")}` : "");
}
function renderChat() {
  $("chat").innerHTML = chat.map((m) => `<div class="card"><b>${esc(m.q)}</b><p>${esc(m.a)}</p>${m.quote ? `<small>${esc(t("quote"))}: "${esc(m.quote)}"</small>` : ""}</div>`).join("");
}
async function sendQ() {
  const q = $("q").value.trim(); if (!q) return;
  if (!docText) return setStatus(t("needDoc"));
  busy(true);
  try {
    const prev = chat.slice(-4).map((m) => `Q: ${m.q}\nA: ${m.a}`).join("\n");
    const out = await llm(`Answer the question using only this document. If the document does not say, say so. Write in ${langName()}.\nDOCUMENT:\n${docText.slice(0, MAX)}\n\n` +
      `Earlier:\n${prev || "none"}\n\nQuestion: ${q}\nReply with JSON only: {"answer":"","quote":"short exact quote that supports it, or empty"}`, 900);
    chat.push({ q, a: out.answer, quote: out.quote }); $("q").value = ""; renderChat(); setStatus("");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}
boot(async () => {
  $("file").onchange = async (e) => {
    for (const f of [...e.target.files].slice(0, 6)) {
      try {
        if (f.type.startsWith("image/")) pending.push({ kind: "img", im: await readImage(f) });
        else pending.push({ kind: "txt", text: await readText(f) });
      } catch { setStatus(t("err")); }
    }
    $("previews").textContent = `${pending.length} ${t("files")}`; e.target.value = "";
  };
  $("go").onclick = analyze; $("send").onclick = sendQ;
  $("q").onkeydown = (e) => { if (e.key === "Enter") sendQ(); };
  wireTabs();
  window.onLang = () => { if (res) renderOut(); renderChat(); };
});
