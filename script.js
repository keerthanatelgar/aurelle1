const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Change your images here (a link, or "images/name.jpg")
const WIKI = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const PHOTOS = {
  dropper: WIKI + "Dropper_with_vial.jpg?width=960",
  jar: WIKI + "Cosmetic_jar_with_light_pink_product_displayed_on_a_textured_background.jpg?width=960",
  pump: WIKI + "Black_cosmetic_plastic_bottle.jpg?width=960",
  tube: WIKI + "Skin_care_products_displayed_on_a_light_pink_background_with_a_spoonful_of_powder_near_jars.jpg?width=960",
  aloe: WIKI + "Cut_Aloe_Vera_Leaf.jpg?width=960",
  oat: WIKI + "Rolled_oats.jpg?width=960",
  honey: WIKI + "Honey_from_jar.jpg?width=960",
  rose: WIKI + "Pretty_Pink_Rose_Closeup.jpg?width=960"
};
const photo = (key, alt) =>
  `<span class="photo"><img src="${PHOTOS[key]}" alt="${alt}" onerror="this.remove()"></span>`;

const products = [
  ["Cloud Cleanser", "pump", "₹699", "A soft daily face wash.", "Massage onto damp skin, then rinse.", "Oat, Aloe vera"],
  ["Glow Drops", "dropper", "₹1,199", "A light everyday serum.", "Pat 2 to 3 drops onto clean skin.", "Niacinamide, Rose water"],
  ["Velvet Cream", "jar", "₹999", "A comforting moisturiser.", "Smooth over face and neck.", "Honey, Aloe vera"],
  ["Daylight Shield", "tube", "₹799", "A daytime sunscreen concept.", "Apply generously each morning and reapply.", "UV filters, Aloe vera"]
];

// 3D carousel
$("#ring").innerHTML = products.map(p => photo(p[1], p[0])).join("");
$$("#ring .photo").forEach((el, i) => el.style.setProperty("--a", i * 90 + "deg"));

// Collections
$("#products").innerHTML = products.map((p, i) =>
  `<a class="card" href="#product-${i}">${photo(p[1], p[0])}<h3>${p[0]}</h3><p>${p[2]}</p></a>`).join("");

// Orbiting ingredients
const ingredients = [
  ["Aloe vera", "aloe", "Soothing feel"],
  ["Oat", "oat", "Helps calm skin"],
  ["Honey", "honey", "Holds moisture"],
  ["Rose water", "rose", "Fresh, soft scent"]
];
ingredients.forEach((g, i) => {
  const b = document.createElement("button");
  b.className = "planet";
  b.setAttribute("aria-label", g[0]);
  b.style.setProperty("--a", i * 90 + "deg");
  b.innerHTML = photo(g[1], g[0]);
  b.onclick = () => $("#info").textContent = `${g[0]}: ${g[2]}`;
  $("#system").append(b);
});

// Ritual
const steps = [["Cleanse", "pump"], ["Treat", "dropper"], ["Moisturise", "jar"]];
$("#screen").innerHTML = steps.map(s => photo(s[1], s[0])).join("");
$("#steps").innerHTML = steps.map((s, i) =>
  `<div class="step"><h3>${i + 1}. ${s[0]}</h3><p>${products[i][3]}</p><i></i></div>`).join("");
let step = 0;
function showStep() {
  $$("#screen .photo").forEach((el, i) => el.classList.toggle("on", i === step));
  $$(".step").forEach((el, i) => el.classList.toggle("on", i === step));
}

// Reviews deck
let top3 = 0;
const shuffle = () => $$("#deck blockquote").forEach((el, i) => el.className = "p" + ((i + top3) % 3));

// Play / pause
let still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function setMotion() {
  document.body.classList.toggle("still", still);
  $("#motion").textContent = still ? "▶ Play animations" : "❚❚ Pause animations";
}
$("#motion").onclick = () => { still = !still; setMotion(); };

// Timers
const words = ["radiant", "calm", "fresh", "loved"];
let w = 0;
setInterval(() => { if (!still) $("#word").textContent = words[++w % words.length]; }, 2500);
setInterval(() => { if (!still) { step = (step + 1) % 3; showStep(); } }, 3500);
setInterval(() => { if (!still) { top3++; shuffle(); } }, 3000);

// Bubbles
for (let i = 0; i < 18; i++) {
  const b = document.createElement("i"), size = 10 + Math.random() * 45;
  b.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 12}s`;
  $("#bubbles").append(b);
}

// Pages
function route() {
  const [page, id] = (location.hash.slice(1) || "home").split("-");
  const target = $(`[data-page="${page}"]`) ? page : "home";
  $$(".page").forEach(p => p.hidden = p.dataset.page !== target);
  $$("nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + target));
  if (target === "product") {
    const p = products[id] || products[0];
    $("#detail").innerHTML = `${photo(p[1], p[0])}<div><h2>${p[0]}</h2><h3>${p[2]}</h3><p>${p[3]}</p>
      <h3>How to use</h3><p>${p[4]}</p><h3>Key ingredients</h3><p>${p[5]}</p>
      <a class="btn" href="#collections">Back to collection</a></div>`;
  }
  scrollTo(0, 0);
}
addEventListener("hashchange", () => {
  if (still) return route();
  const wipe = $("#wipe");
  wipe.classList.remove("go");
  wipe.offsetWidth; // restart the animation
  wipe.classList.add("go");
  setTimeout(route, 500);
});

$("#form").onsubmit = e => {
  e.preventDefault();
  $("#msg").textContent = "Demo form: your message was not sent. Connect a form service to receive messages.";
};

setMotion();
showStep();
shuffle();
route();