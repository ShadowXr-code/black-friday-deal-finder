import { CHECKED_AT, CHECKED_NOTE, DEALS, VERDICTS } from "./data.js";

const money = (n) =>
  "$" +
  n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });

const pctOff = (d) => Math.round((1 - d.sale / d.usual) * 100);
const saved = (d) => d.usual - d.sale;

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const qEl = document.getElementById("q");
const catEl = document.getElementById("cat");
const storeEl = document.getElementById("store");
const minOffEl = document.getElementById("minoff");
const sortEl = document.getElementById("sort");

// "Strongest deals only" toggle: shows only the two strongest verdicts —
// New low and Strong price — hiding the single "Really a deal" card.
// Built here so the filter lives with the other controls; off by default,
// so the homepage renders exactly as before until the shopper opts in.
const verifiedLabel = document.createElement("label");
verifiedLabel.className = "verified";
verifiedLabel.innerHTML = `<input type="checkbox" id="verified"> Strongest deals only`;
document.querySelector(".filters").appendChild(verifiedLabel);
const verifiedBox = verifiedLabel.querySelector("input");

for (const c of [...new Set(DEALS.map((d) => d.category))].sort()) {
  const o = document.createElement("option");
  o.value = c;
  o.textContent = c;
  catEl.appendChild(o);
}
for (const s of [...new Set(DEALS.map((d) => d.store))].sort()) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  storeEl.appendChild(o);
}

const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
const best = [...DEALS].sort((a, b) => pctOff(b) - pctOff(a))[0];
const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
document.getElementById("stats").innerHTML =
  `<span><b>${DEALS.length}</b> verified deals</span>` +
  `<span><b>${newLows}</b> at new lows</span>` +
  `<span>Biggest cut: <b>${pctOff(best)}%</b> off</span>` +
  `<span>Total saving if you bought them all: <b>${money(Math.round(totalSaved))}</b></span>`;
document.getElementById("checked-note").textContent =
  `Checked ${CHECKED_AT}. ${CHECKED_NOTE}`;

function card(d) {
  const v = VERDICTS[d.verdict];
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML =
    `<h2></h2>` +
    `<p class="meta"><b></b> · <span class="cat"></span></p>` +
    `<div class="prices"><span class="sale"></span><span class="was"></span><span class="off"></span></div>` +
    `<p class="save"></p>` +
    `<span class="badge ${d.verdict}" title=""></span>` +
    `<p class="note"></p>` +
    `<p class="src"></p>` +
    `<a class="buy" target="_blank" rel="noopener">See it at <span class="store"></span> →</a>`;
  el.querySelector("h2").textContent = d.product;
  el.querySelector(".meta b").textContent = d.store;
  el.querySelector(".cat").textContent = d.category;
  el.querySelector(".sale").textContent = money(d.sale);
  el.querySelector(".was").textContent = money(d.usual);
  el.querySelector(".off").textContent = pctOff(d) + "% off";
  el.querySelector(".save").textContent = `You save ${money(saved(d))} off the usual price.`;
  const badge = el.querySelector(".badge");
  badge.textContent = v.label;
  badge.title = v.hint;
  el.querySelector(".note").textContent = d.verdictNote;
  el.querySelector(".src").textContent = `Source: ${d.source} (checked ${d.sourceChecked}). Price read by the agent ${CHECKED_AT}.`;
  const a = el.querySelector(".buy");
  a.href = d.link;
  a.querySelector(".store").textContent = d.store;
  return el;
}

function render() {
  const q = qEl.value.trim().toLowerCase();
  const cat = catEl.value;
  const store = storeEl.value;
  const minOff = Number(minOffEl.value);
  let list = DEALS.filter((d) => {
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (pctOff(d) < minOff) return false;
    if (verifiedBox.checked && d.verdict !== "new-low" && d.verdict !== "strong") return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = sortEl.value;
  list = [...list].sort((a, b) =>
    sort === "save"
      ? saved(b) - saved(a)
      : sort === "price"
        ? a.sale - b.sale
        : sort === "name"
          ? a.product.localeCompare(b.product)
          : pctOff(b) - pctOff(a),
  );
  grid.replaceChildren(...list.map(card));
  countEl.textContent =
    list.length === DEALS.length
      ? `Showing all ${DEALS.length} verified deals.`
      : `Showing ${list.length} of ${DEALS.length} verified deals.`;
  if (list.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No deals match that search. Try a different word, or clear a filter.";
    grid.appendChild(p);
  }
}

for (const el of [qEl, catEl, storeEl, minOffEl, sortEl, verifiedBox]) {
  el.addEventListener("input", render);
}
render();
