// DealHound — renders the deal finder: search, category pills, store and
// discount filters, sorting, deal detail pages on hash routes, and same
// product compared across stores. All prices and discounts come from data.js;
// a discount is always computed from the two prices, never typed in.

import { DEALS, CATEGORIES, STORES, SIGNALS, CHECKED_DATE } from "./data.js";

const app = document.getElementById("app");

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  newLowsOnly: false,
  sort: "discount"
};

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function pct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function saved(deal) {
  return deal.usual - deal.sale;
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function groupOf(deal) {
  return DEALS.filter((d) => d.group === deal.group);
}

function applyFilters(list) {
  const q = state.query.trim().toLowerCase();
  return list.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (pct(d) < state.minOff) return false;
    if (state.newLowsOnly && d.signal !== "new-low") return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

function sortList(list) {
  const rows = list.slice();
  if (state.sort === "discount") rows.sort((a, b) => pct(b) - pct(a) || saved(b) - saved(a));
  else if (state.sort === "saving") rows.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price-asc") rows.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "price-desc") rows.sort((a, b) => b.sale - a.sale);
  else if (state.sort === "store") rows.sort((a, b) => a.store.localeCompare(b.store) || pct(b) - pct(a));
  return rows;
}

function signalBadge(deal) {
  const s = SIGNALS[deal.signal];
  return '<span class="sig ' + s.cls + '">' + s.label + "</span>";
}

function otherStoresLine(deal) {
  const others = groupOf(deal).filter((d) => d.id !== deal.id);
  if (others.length === 0) return "";
  const best = others.reduce((m, d) => (d.sale < m.sale ? d : m), others[0]);
  const line = others
    .map((d) => '<a href="#/deal/' + d.id + '">' + esc(d.store) + " " + money(d.sale) + "</a>")
    .join(" · ");
  const note = best.sale < deal.sale ? " — cheaper elsewhere!" : "";
  return '<p class="compare">Also at: ' + line + esc(note) + "</p>";
}

function cardHtml(deal) {
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="cat">' + esc(deal.category) + "</span>" + signalBadge(deal) + "</div>" +
    '<h3><a href="#/deal/' + deal.id + '">' + esc(deal.product) + "</a></h3>" +
    '<p class="store">at <b>' + esc(deal.store) + "</b></p>" +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span><span class="was">' + money(deal.usual) + '</span><span class="off">-' + pct(deal) + "%</span></div>" +
    '<p class="save">You save ' + money(saved(deal)) + (deal.per ? " " + esc(deal.per) : "") + "</p>" +
    '<p class="evidence">' + esc(deal.evidence) + "</p>" +
    otherStoresLine(deal) +
    '<p class="meta">Checked ' + esc(CHECKED_DATE) + " · " + esc(deal.source) + "</p>" +
    '<a class="view-btn" href="#/deal/' + deal.id + '">View deal</a>' +
    "</article>"
  );
}

function renderList() {
  const filtered = sortList(applyFilters(DEALS));
  const totalSave = filtered.reduce((sum, d) => sum + saved(d), 0);
  const bestOff = filtered.length ? Math.max.apply(null, filtered.map(pct)) : 0;
  const newLows = DEALS.filter((d) => d.signal === "new-low").length;

  let html = '<section class="hero"><h1>Real Black Friday deals, <em>checked today.</em></h1>' +
    "<p>" + DEALS.length + " deals at 6 stores, every price read on " + CHECKED_DATE +
    " from the store or a deals source that names it. Search, filter and sort — then verify the price at checkout.</p></section>";

  html += '<div class="stats">' +
    '<div class="stat"><b>' + DEALS.length + '</b><span>verified deals</span></div>' +
    '<div class="stat"><b>' + newLows + '</b><span>new all-time lows</span></div>' +
    '<div class="stat"><b>-' + bestOff + '%</b><span>deepest discount</span></div>' +
    '<div class="stat"><b>' + money(totalSave) + '</b><span>total savings listed</span></div>' +
    "</div>";

  html += '<section class="controls"><div class="search-row">' +
    '<input class="search" id="q" type="search" placeholder="Search deals — try “AirPods”, “TV” or “Dyson”…" value="' + esc(state.query) + '" aria-label="Search deals">' +
    '<select id="sort" aria-label="Sort deals">' +
    '<option value="discount"' + (state.sort === "discount" ? " selected" : "") + '>Best discount first</option>' +
    '<option value="saving"' + (state.sort === "saving" ? " selected" : "") + '>Biggest saving first</option>' +
    '<option value="price-asc"' + (state.sort === "price-asc" ? " selected" : "") + '>Lowest price first</option>' +
    '<option value="price-desc"' + (state.sort === "price-desc" ? " selected" : "") + '>Highest price first</option>' +
    '<option value="store"' + (state.sort === "store" ? " selected" : "") + '>Group by store</option>' +
    "</select></div>";

  html += '<div class="pills" role="group" aria-label="Category">' +
    CATEGORIES.map((c) => '<button class="pill" data-cat="' + esc(c) + '" aria-pressed="' + (state.category === c) + '">' + esc(c) + "</button>").join("") +
    "</div>";

  html += '<div class="filter-row">' +
    '<label for="store">Store</label><select id="store">' +
    STORES.map((s) => '<option value="' + esc(s) + '"' + (state.store === s ? " selected" : "") + ">" + esc(s) + "</option>").join("") +
    "</select>" +
    '<label for="minoff">Min. discount</label><select id="minoff">' +
    [0, 20, 30, 40, 50, 60].map((n) => '<option value="' + n + '"' + (state.minOff === n ? " selected" : "") + ">" + (n === 0 ? "Any" : "−" + n + "% or more") + "</option>").join("") +
    "</select>" +
    '<label class="check"><input type="checkbox" id="newlows"' + (state.newLowsOnly ? " checked" : "") + "> New lows only</label>" +
    "</div></section>";

  html += '<p class="count-line">Showing <b>' + filtered.length + "</b> of <b>" + DEALS.length + "</b> deals" +
    (state.query || state.category !== "All" || state.store !== "All" || state.minOff > 0 || state.newLowsOnly ? " — <a href=\"#/\" id=\"clear\">clear all filters</a>" : "") + "</p>";

  if (filtered.length === 0) {
    html += '<div class="empty"><b>No deals match.</b><br>Try a different search word or loosen the filters.</div>';
  } else {
    html += '<div class="grid">' + filtered.map(cardHtml).join("") + "</div>";
  }

  app.innerHTML = html;

  document.getElementById("q").addEventListener("input", (e) => {
    state.query = e.target.value;
    refreshGrid();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById("minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  document.getElementById("newlows").addEventListener("change", (e) => {
    state.newLowsOnly = e.target.checked;
    renderList();
  });
  app.querySelectorAll(".pill").forEach((b) =>
    b.addEventListener("click", () => {
      state.category = b.getAttribute("data-cat");
      renderList();
    })
  );
  const clear = document.getElementById("clear");
  if (clear) {
    clear.addEventListener("click", (e) => {
      e.preventDefault();
      state.query = ""; state.category = "All"; state.store = "All";
      state.minOff = 0; state.newLowsOnly = false;
      renderList();
    });
  }
  const q = document.getElementById("q");
  if (state.query) q.focus();
}

function refreshGrid() {
  const filtered = sortList(applyFilters(DEALS));
  const grid = app.querySelector(".grid");
  const count = app.querySelector(".count-line");
  if (count) {
    count.innerHTML = "Showing <b>" + filtered.length + "</b> of <b>" + DEALS.length + "</b> deals";
  }
  if (grid) {
    grid.innerHTML = filtered.length ? filtered.map(cardHtml).join("") : "";
    if (!filtered.length) {
      grid.outerHTML = '<div class="empty"><b>No deals match.</b><br>Try a different search word or loosen the filters.</div>';
    }
  } else if (filtered.length) {
    renderList();
  }
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    app.innerHTML = '<p class="back"><a href="#/">← All deals</a></p><div class="empty"><b>Deal not found.</b><br><a href="#/">Back to all deals</a></div>';
    return;
  }
  const group = groupOf(deal).slice().sort((a, b) => a.sale - b.sale);
  const best = group[0];
  const rows = group
    .map((d) => {
      const isBest = d.id === best.id;
      return "<tr" + (isBest ? ' class="best"' : "") + "><td>" + esc(d.store) + (isBest ? '<span class="best-tag">LOWEST</span>' : "") +
        "</td><td>" + money(d.sale) + "</td><td>" + money(d.usual) + "</td><td>-" + pct(d) + "%</td></tr>";
    })
    .join("");

  app.innerHTML =
    '<a class="back" href="#/">← All deals</a>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="cat">' + esc(deal.category) + "</span>" + signalBadge(deal) + "</div>" +
    "<h1>" + esc(deal.product) + "</h1>" +
    '<p class="store">at <b>' + esc(deal.store) + "</b></p>" +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span><span class="was">' + money(deal.usual) + '</span><span class="off">-' + pct(deal) + "%</span></div>" +
    '<p class="save">You save ' + money(saved(deal)) + (deal.per ? " " + esc(deal.per) : "") + "</p>" +
    '<div class="verdict"><h2>Is it really a deal?</h2><p>' + esc(deal.evidence) + "</p></div>" +
    '<p class="meta">Price checked ' + esc(CHECKED_DATE) + " · Source: " + esc(deal.source) + "</p>" +
    '<a class="view-btn" href="' + esc(deal.link) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + " →</a>" +
    (group.length > 1
      ? '<div class="compare-box"><h2>Same product at other stores</h2><table class="compare-table">' +
        "<thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th></tr></thead><tbody>" + rows + "</tbody></table></div>"
      : '<div class="compare-box"><h2>Same product at other stores</h2><p class="meta">Only one store in this finder carries this product at a checked Black Friday price.</p></div>') +
    "</article>";
}

function route() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
