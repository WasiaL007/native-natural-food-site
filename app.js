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
  $("#phoneLink").textContent = SITE.phone; $("#phoneLink").href = "tel:" + SITE.phone;
  ["#heroCall", "#callBtn", "#floatCall"].forEach(function (s) { $(s).href = "tel:" + SITE.phone; });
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
        ? '<button class="btn" data-add="' + p.id + '">অর্ডার করুন</button>'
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
    var b = e.target.closest("[data-add]"); if (!b) return;
    addToCart(b.dataset.add);
  });

  // ---------- cart ----------
  function addToCart(id) {
    var it = cart.filter(function (c) { return c.id === id; })[0];
    if (it) it.qty++; else cart.push({ id: id, qty: 1 });
    save(); renderCart(); openDrawer();
  }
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
    $("#cartCount").textContent = bn(count);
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
    var sub = subtotal();
    var msg = "🛒 নতুন অর্ডার — " + SITE.name + "\n\n" + lines.join("\n") +
      "\n\nসাবটোটাল: " + sub + "৳\nডেলিভারি (" + ship.label + "): " + ship.fee + "৳\nমোট: " + (sub + ship.fee) + "৳" +
      "\nপেমেন্ট: ক্যাশ অন ডেলিভারি\n\nনাম: " + name + "\nমোবাইল: " + phone + "\nঠিকানা: " + addr +
      (f.note.value.trim() ? "\nনোট: " + f.note.value.trim() : "");
    window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
    cart = []; save(); renderCart(); f.reset(); closeDrawer();
    alert("ধন্যবাদ! WhatsApp এ অর্ডারের মেসেজটি পাঠিয়ে দিন, আমরা শীঘ্রই কনফার্ম করব।");
  });

  renderTabs(); renderGrid(); renderCart();
})();
