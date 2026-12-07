(function () {
  var S = window.SITE || {}, P = window.PRODUCTS || [], G = window.GALLERY || [];
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var money = function (n) { return "$" + (Number(n) % 1 ? Number(n).toFixed(2) : Number(n)); };

  if (/[?&]ph\b/.test(location.search)) document.body.classList.add("show-ph");
  var pb = $("#previewBar"); if (pb) pb.hidden = !S.previewBanner;
  function syncHeaderH() {
    var head = $(".site-head");
    if (head) document.documentElement.style.setProperty("--header-h", head.offsetHeight + "px");
  }
  syncHeaderH();
  window.addEventListener("resize", syncHeaderH);
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- nav ---------- */
  var burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", function () {
    var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });

  /* ---------- contact links ---------- */
  var el = $("#emailLink"); if (el && S.email) { el.href = "mailto:" + S.email; el.textContent = S.email; }
  var ig = $("#igLink"); if (ig && S.instagramUrl) { ig.href = S.instagramUrl; ig.textContent = "@" + (S.instagramHandle || ""); }

  /* ---------- shop ---------- */
  function card(p) {
    var link = (p.buyLink || "").trim(), action;
    if (p.sold) action = '<span class="btn" aria-disabled="true">Sold</span>';
    else if (link) action = '<a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener">Buy now</a>';
    else action = '<span class="btn" aria-disabled="true" title="Checkout link not set yet">Coming soon</span>';
    var a = document.createElement("article");
    a.className = "card product" + (p.sold ? " is-sold" : "");
    a.id = p.id || "";
    a.innerHTML =
      '<div class="pic"><img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      (p.placeholder ? '<span class="tag">Sample</span>' : "") +
      (p.sold ? '<span class="sold-badge">Sold</span>' : "") + "</div>" +
      '<div class="body"><h3>' + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
      '<div class="foot"><span class="price">' + money(p.price) + "</span>" + action + "</div></div>";
    return a;
  }
  var visible = P.filter(function (p) { return !p.hidden; });
  var grid = $("#products");
  if (grid) { grid.innerHTML = ""; visible.forEach(function (p) { grid.appendChild(card(p)); }); }
  var feat = $("#featuredProducts");
  if (feat) {
    feat.innerHTML = "";
    var order = visible.filter(function (p) { return !p.sold; }).concat(visible.filter(function (p) { return p.sold; }));
    order.slice(0, 4).forEach(function (p) { feat.appendChild(card(p)); });
  }

  /* ---------- gallery + lightbox ---------- */
  var gg = $("#galleryGrid"), lb = $("#lightbox"), lbi = lb.querySelector("img");
  if (gg) G.forEach(function (g) {
    var b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "Enlarge: " + g.alt);
    b.innerHTML = '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy">';
    b.addEventListener("click", function () { lbi.src = g.src; lbi.alt = g.alt; lb.hidden = false; });
    gg.appendChild(b);
  });
  var close = function () { lb.hidden = true; };
  lb.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  /* ---------- forms (one endpoint for both) ---------- */
  var endpoint = (S.formEndpoint || "").trim();
  var notice = $("#formNotice");
  if (notice && !endpoint) {
    notice.hidden = false;
    notice.innerHTML = '<strong>Our online form is coming soon.</strong> For now, please email us' +
      (S.email ? ' at <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" : "") +
      ' — and attach your photos to the email. 💌';
  }
  document.querySelectorAll("form[data-form-type]").forEach(function (form) {
    var btn = form.querySelector("button[type=submit]"), msg = form.querySelector(".formmsg");
    if (!endpoint) { btn.disabled = true; btn.textContent = "Form coming soon"; form.classList.add("is-off"); }
  });

  // request-form dropdowns
  var typeSel = $("#typeSelect"), sizeSel = $("#sizeSelect"), budSel = $("#budgetSelect");
  function fill(sel, items) {
    sel.innerHTML = "";
    items.forEach(function (it) {
      var o = document.createElement("option");
      o.value = typeof it === "string" ? it : it.value; o.textContent = typeof it === "string" ? it : it.label;
      sel.appendChild(o);
    });
  }
  if (typeSel) {
    fill(typeSel, S.requestTypes || []);
    var syncSizes = function () { fill(sizeSel, (S.sizes || {})[typeSel.value] || ["Not sure yet"]); };
    typeSel.addEventListener("change", syncSizes); syncSizes();
    fill(budSel, S.budgets || []);
    document.querySelectorAll("[data-max-files]").forEach(function (n) { n.textContent = S.maxFiles || 8; });
    document.querySelectorAll("[data-max-mb]").forEach(function (n) { n.textContent = S.maxTotalMB || 10; });
  }

  // reference photos
  var files = [], input = $("#files"), thumbs = $("#thumbs"), drop = $("#drop"), hint = $("#dropHint");
  var maxN = S.maxFiles || 8, maxBytes = (S.maxTotalMB || 10) * 1024 * 1024;
  function total() { return files.reduce(function (s, f) { return s + f.size; }, 0); }
  function render() {
    thumbs.innerHTML = "";
    files.forEach(function (f, i) {
      var d = document.createElement("div"); d.className = "thumb";
      var im = document.createElement("img"); im.alt = f.name; im.src = URL.createObjectURL(f);
      var x = document.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "Remove " + f.name); x.textContent = "×";
      x.addEventListener("click", function () { files.splice(i, 1); render(); });
      d.appendChild(im); d.appendChild(x); thumbs.appendChild(d);
    });
  }
  function add(list) {
    var warn = "";
    Array.prototype.forEach.call(list, function (f) {
      if (!/^image\//.test(f.type)) { warn = "Only image files please."; return; }
      if (files.length >= maxN) { warn = "Up to " + maxN + " photos, please."; return; }
      if (total() + f.size > maxBytes) { warn = "Photos are over " + (S.maxTotalMB || 10) + " MB total — try fewer or smaller photos."; return; }
      files.push(f);
    });
    hint.textContent = warn || (files.length ? files.length + " photo" + (files.length > 1 ? "s" : "") + " added (" + (total() / 1048576).toFixed(1) + " MB)" : hint.textContent);
    hint.classList.toggle("warn", !!warn);
    render();
  }
  if (input) {
    input.addEventListener("change", function () { add(input.files); input.value = ""; });
    ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("over"); }); });
    ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("over"); }); });
    drop.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files) add(e.dataTransfer.files); });
  }

  // submit
  document.querySelectorAll("form[data-form-type]").forEach(function (form) {
    var msg = form.querySelector(".formmsg"), btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!endpoint) return;
      var d = new FormData(form);
      if (d.get("_gotcha")) return;
      if (!form.checkValidity()) { msg.textContent = "Please fill in the required fields."; form.reportValidity(); return; }
      d.delete("reference_images");
      if (form.id === "requestForm") files.forEach(function (f) { d.append("reference_images", f, f.name); });
      btn.disabled = true; msg.textContent = "Sending…";
      fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: d })
        .then(function (r) { if (!r.ok) throw 0; msg.textContent = "Thank you! We'll be in touch soon. 🐾"; form.reset(); files = []; if (thumbs) render(); })
        .catch(function () { msg.textContent = "Hmm, that didn't send. Please email " + (S.email || "us") + " instead."; })
        .then(function () { btn.disabled = false; });
    });
  });
})();
