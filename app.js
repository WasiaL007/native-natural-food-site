(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var BN = "০১২৩৪৫৬৭৮৯";
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); }
  function money(n) { return bn(Number(n).toLocaleString("en-US")) + "৳"; }

  // ---------- cart state ----------
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("nnf_cart") || "[]"); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem("nnf_cart", JSON.stringify(cart)); } catch (e) {} }
  function find(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  // ---------- static fill ----------
  $("#brandLogo").src = SITE.logo; $("#footLogo").src = SITE.logo;
  $("#topPhone").textContent = "📞 " + SITE.phone;
  $("#addr").textContent = SITE.address;
  $("#trustPhone").textContent = SITE.phone;
  $("#phoneLink").textContent = SITE.phone; $("#phoneLink").href = "tel:" + SITE.phone;
  ["#callBtn", "#floatCall"].forEach(function (s) { $(s).href = "tel:" + SITE.phone; });
  ["#waBtn", "#floatWa"].forEach(function (s) { $(s).href = "https://wa.me/" + SITE.whatsapp; });
  $("#year").textContent = new Date().getFullYear();
  $("#shipInLbl").textContent = SITE.shipping.inside.label + ": " + money(SITE.shipping.inside.fee);
  $("#shipOutLbl").textContent = SITE.shipping.outside.label + ": " + money(SITE.shipping.outside.fee);

  // ---------- products ----------
  var activeCat = "all";
  function renderTabs() {
    $("#tabs").innerHTML = CATEGORIES.map(function (c) {
      return '<button class="tab' + (c.id === activeCat ? " active" : "") + '" data-c="' + c.id + '">' + c.name + "</button>";
    }).join("");
  }
  function renderGrid() {
    var list = PRODUCTS.filter(function (p) { return activeCat === "all" || p.category === activeCat; });
    $("#grid").innerHTML = list.map(function (p) {
      var price = p.price != null
        ? '<div class="price">' + money(p.price) + " <small>/ " + p.unit + "</small></div>"
        : '<div class="price ask">দাম জানতে যোগাযোগ করুন</div>';
      var buy = p.price != null
        ? '<button class="btn sm-ghost" data-cart="' + p.id + '">🛒 কার্টে যোগ করুন</button><button class="btn" data-add="' + p.id + '">অর্ডার করুন</button>'
        : '<a class="btn" href="https://wa.me/' + SITE.whatsapp + "?text=" + encodeURIComponent("আসসালামু আলাইকুম, \"" + p.name + "\" এর দাম জানতে চাই।") + '" target="_blank" rel="noopener">দাম জানুন</a>';
      return '<article class="card"><div class="ph">' +
        (p.badge ? '<span class="badge">' + p.badge + "</span>" : "") +
        '<img loading="lazy" src="' + p.image + '" alt="' + p.name + '"></div>' +
        '<div class="info"><h3>' + p.name + "</h3><p>" + p.desc + "</p>" + price +
        '<div class="row">' + buy + "</div></div></article>";
    }).join("");
  }
  $("#tabs").addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (!b) return;
    activeCat = b.dataset.c; renderTabs(); renderGrid();
  });
  $("#grid").addEventListener("click", function (e) {
    var c = e.target.closest("[data-cart]");
    if (c) { addToCart(c.dataset.cart, false); return; }   // শুধু কার্টে যোগ, কেনাকাটা চলবে
    var b = e.target.closest("[data-add]"); if (!b) return;
    addToCart(b.dataset.add, true);                        // সরাসরি অর্ডার, চেকআউট খুলবে
  });

  // ---------- cart ----------
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.innerHTML = msg + ' <button id="toastView">কার্ট দেখুন</button>';
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
  }
  function addToCart(id, openNow) {
    var it = cart.filter(function (c) { return c.id === id; })[0];
    if (it) it.qty++; else cart.push({ id: id, qty: 1 });
    save(); renderCart();
    if (openNow) { openDrawer(); }
    else { toast("✅ " + find(id).name + " কার্টে যোগ হয়েছে"); }
  }
  document.addEventListener("click", function (e) {
    if (e.target.id === "toastView") { $("#toast").classList.remove("show"); openDrawer(); }
  });
  function subtotal() {
    return cart.reduce(function (s, c) { var p = find(c.id); return s + (p && p.price ? p.price * c.qty : 0); }, 0);
  }
  function shipFee() {
    var v = (document.querySelector('input[name="ship"]:checked') || {}).value || "inside";
    return SITE.shipping[v].fee;
  }
  function renderCart() {
    cart = cart.filter(function (c) { var p = find(c.id); return p && p.price != null; });
    var count = cart.reduce(function (s, c) { return s + c.qty; }, 0);
    $("#cartCount").textContent = count;
    if (!cart.length) {
      $("#cartItems").innerHTML = '<div class="empty">🛒 আপনার কার্ট খালি। পণ্য বেছে নিন।</div>';
      $("#checkout").hidden = true; return;
    }
    $("#cartItems").innerHTML = cart.map(function (c) {
      var p = find(c.id);
      return '<div class="item"><img src="' + p.image + '" alt=""><div><div class="nm">' + p.name +
        '</div><div class="pr">' + money(p.price) + " / " + p.unit + '</div><div class="qty">' +
        '<button data-dec="' + c.id + '">−</button><b>' + bn(c.qty) + '</b><button data-inc="' + c.id + '">+</button></div></div>' +
        '<button class="rm" data-rm="' + c.id + '" aria-label="সরান">🗑</button></div>';
    }).join("");
    $("#checkout").hidden = false;
    var s = subtotal(), f = shipFee();
    $("#tSub").textContent = money(s); $("#tShip").textContent = money(f); $("#tTotal").textContent = money(s + f);
  }
  $("#cartItems").addEventListener("click", function (e) {
    var t = e.target, id;
    if ((id = t.dataset.inc)) cart.filter(function (c) { return c.id === id; })[0].qty++;
    else if ((id = t.dataset.dec)) { var it = cart.filter(function (c) { return c.id === id; })[0]; it.qty--; if (it.qty < 1) cart = cart.filter(function (c) { return c.id !== id; }); }
    else if ((id = t.dataset.rm)) cart = cart.filter(function (c) { return c.id !== id; });
    else return;
    save(); renderCart();
  });
  document.querySelectorAll('input[name="ship"]').forEach(function (r) { r.addEventListener("change", renderCart); });

  // ---------- drawer ----------
  function openDrawer() { $("#drawer").classList.add("open"); $("#overlay").classList.add("show"); $("#drawer").setAttribute("aria-hidden", "false"); }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#overlay").classList.remove("show"); $("#drawer").setAttribute("aria-hidden", "true"); }
  $("#openCart").addEventListener("click", openDrawer);
  $("#closeCart").addEventListener("click", closeDrawer);
  $("#overlay").addEventListener("click", closeDrawer);

  // ---------- order submit (WhatsApp) ----------
  $("#orderForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, err = $("#formErr");
    var name = f.name.value.trim(), phone = f.phone.value.trim(), addr = f.address.value.trim();
    if (!name || !phone || !addr) { err.textContent = "নাম, মোবাইল নাম্বার ও ঠিকানা দিন।"; err.hidden = false; return; }
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) { err.textContent = "সঠিক মোবাইল নাম্বার দিন (যেমন 01XXXXXXXXX)।"; err.hidden = false; return; }
    err.hidden = true;
    var shipKey = f.ship.value, ship = SITE.shipping[shipKey];
    var lines = cart.map(function (c, i) {
      var p = find(c.id);
      return (i + 1) + ". " + p.name + " × " + c.qty + " = " + (p.price * c.qty) + "৳";
    });
    var sub = subtotal(), total = sub + ship.fee;
    var d = new Date(), pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var orderId = "NNF-" + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + Math.floor(1000 + Math.random() * 9000);
    var note = f.note.value.trim();
    var msg = "🛒 নতুন অর্ডার (" + orderId + ") — " + SITE.name + "\n\n" + lines.join("\n") +
      "\n\nসাবটোটাল: " + sub + "৳\nডেলিভারি (" + ship.label + "): " + ship.fee + "৳\nমোট: " + total + "৳" +
      "\nপেমেন্ট: ক্যাশ অন ডেলিভারি\n\nনাম: " + name + "\nমোবাইল: " + phone + "\nঠিকানা: " + addr +
      (note ? "\nনোট: " + note : "");

    // 1) WhatsApp আগে খুলি (ক্লিকের সাথে সাথে, নইলে ফোনের ব্রাউজার আটকে দেয়)
    window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");

    // 2) একই অর্ডার Netlify Forms-এ জমা (ক্রেতা WhatsApp না চাপলেও অর্ডার হারাবে না)
    var data = {
      "form-name": "orders", "order_id": orderId, "name": name, "phone": phone, "address": addr,
      "note": note, "shipping": ship.label, "items": lines.join(" | "),
      "subtotal": sub, "shipping_fee": ship.fee, "total": total
    };
    var body = Object.keys(data).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(data[k]); }).join("&");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body, keepalive: true })
      .catch(function () { /* নেট সমস্যা হলে WhatsApp মেসেজ তো আছেই */ });

    cart = []; save(); renderCart(); f.reset(); closeDrawer();
    alert("ধন্যবাদ! আপনার অর্ডার নম্বর: " + orderId + "\nWhatsApp এ অর্ডারের মেসেজটি পাঠিয়ে দিন, আমরা শীঘ্রই কনফার্ম করব।");
  });

  // ---------- ক্যাটাগরি বাছাই (স্লাইড ও ক্যাটাগরি-টাইল থেকে) ----------
  function selectCategory(id) {
    activeCat = id; renderTabs(); renderGrid();
    $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  var tiles = CATEGORIES.filter(function (c) { return c.id !== "all"; });
  $("#catTiles").innerHTML = tiles.map(function (c) {
    return '<button class="tile" data-c="' + c.id + '"><img loading="lazy" src="' + c.image + '" alt=""><span>' + c.name + "</span></button>";
  }).join("");
  $("#catTiles").addEventListener("click", function (e) {
    var b = e.target.closest(".tile"); if (b) selectCategory(b.dataset.c);
  });

  // ---------- স্লাইডার ----------
  var track = $("#track"), dotsEl = $("#dots"), n = SLIDES.length, cur = 0, timer = null, resumeT;
  track.innerHTML = SLIDES.map(function (s, i) {
    var media = s.brand
      ? '<div class="s-img brand-img"><img src="' + SITE.logo + '" alt="Native Natural Food"><span class="brand-tagline">প্রকৃতির ছোঁয়ায়, সুস্থতার সাথে</span></div>'
      : '<div class="s-img"><img ' + (i > 1 ? 'loading="lazy" ' : "") + 'src="' + s.image + '" alt="' + s.title + '"></div>';
    return '<div class="slide' + (s.brand ? " brand" : "") + '" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + n + '">' + media +
      '<div class="s-body"><h2>' + s.title + "</h2><p>" + s.text + '</p><button class="btn s-cta" data-c="' + s.cat + '">' + s.cta + "</button></div></div>";
  }).join("");
  dotsEl.innerHTML = SLIDES.map(function (s, i) { return '<button data-i="' + i + '" aria-label="স্লাইড ' + (i + 1) + '"></button>'; }).join("");
  function paintDots() {
    Array.prototype.forEach.call(dotsEl.children, function (d, i) { d.className = i === cur ? "on" : ""; });
  }
  function go(i) {
    cur = (i + n) % n;
    track.scrollTo({ left: cur * track.clientWidth, behavior: "smooth" });
    paintDots();
  }
  var st;
  track.addEventListener("scroll", function () {
    clearTimeout(st);
    st = setTimeout(function () { cur = Math.round(track.scrollLeft / track.clientWidth); paintDots(); }, 80);
  });
  $("#prev").addEventListener("click", function () { go(cur - 1); pause(); });
  $("#next").addEventListener("click", function () { go(cur + 1); pause(); });
  dotsEl.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { go(+b.dataset.i); pause(); } });
  track.addEventListener("click", function (e) {
    var b = e.target.closest(".s-cta"); if (b) selectCategory(b.dataset.c);
  });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play() { if (reduce || timer) return; timer = setInterval(function () { go(cur + 1); }, 5000); }
  function stop() { clearInterval(timer); timer = null; }
  function pause() { stop(); clearTimeout(resumeT); resumeT = setTimeout(play, 8000); }
  ["touchstart", "mouseenter", "focusin"].forEach(function (ev) { $("#slider").addEventListener(ev, pause, { passive: true }); });
  window.addEventListener("resize", function () { track.scrollTo({ left: cur * track.clientWidth }); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else play(); });
  paintDots(); play();

  renderTabs(); renderGrid(); renderCart();
})();
