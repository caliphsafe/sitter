const sitters = [
  {
    id: 1, name: "Maya R.", distance: "1.2 miles", rating: 4.98, reviews: 84, rate: 24, years: 7,
    available: "Available tonight", bio: "Early childhood educator who loves crafts, story time, and calm bedtime routines.",
    tags: ["CPR", "Infants", "Toddlers", "Pet friendly"], filters: ["tonight","instant","infants","toddlers","cpr","pet-friendly"],
    image: "assets/images/sitter-maya.svg"
  },
  {
    id: 2, name: "Jordan T.", distance: "2.4 miles", rating: 4.95, reviews: 61, rate: 22, years: 5,
    available: "Available this weekend", bio: "Reliable college student with after-school care experience and a clean driving record.",
    tags: ["Driver", "School age", "Homework", "Instant book"], filters: ["weekend","instant","school-age","driver"],
    image: "assets/images/sitter-jordan.svg"
  },
  {
    id: 3, name: "Sofia M.", distance: "3.1 miles", rating: 5.0, reviews: 47, rate: 28, years: 9,
    available: "Available tomorrow", bio: "Bilingual caregiver experienced with infants, twins, and overnight routines.",
    tags: ["Infants", "Spanish", "CPR", "Overnight"], filters: ["infants","cpr","multilingual"],
    image: "assets/images/sitter-sofia.svg"
  },
  {
    id: 4, name: "Alyssa K.", distance: "3.8 miles", rating: 4.92, reviews: 39, rate: 26, years: 6,
    available: "Available tonight", bio: "Special education paraprofessional with a patient, sensory-aware approach.",
    tags: ["Special needs", "CPR", "School age"], filters: ["tonight","special-needs","school-age","cpr"],
    image: "assets/images/sitter-alyssa.svg"
  },
  {
    id: 5, name: "Naomi D.", distance: "4.2 miles", rating: 4.89, reviews: 76, rate: 20, years: 4,
    available: "Available this weekend", bio: "Warm and energetic sitter who enjoys outdoor play, reading, and meal prep.",
    tags: ["Toddlers", "Pet friendly", "Meal prep"], filters: ["weekend","toddlers","pet-friendly"],
    image: "assets/images/sitter-naomi.svg"
  },
  {
    id: 6, name: "Chris B.", distance: "4.9 miles", rating: 4.96, reviews: 52, rate: 30, years: 10,
    available: "Instant booking", bio: "Youth coach and former camp counselor with transportation and first-aid training.",
    tags: ["Driver", "School age", "First aid", "Instant book"], filters: ["instant","school-age","driver"],
    image: "assets/images/sitter-chris.svg"
  }
];

const grid = document.getElementById("sitterGrid");
const count = document.getElementById("resultCount");
const search = document.getElementById("sitterSearch");
const checks = [...document.querySelectorAll(".filter-check")];
const rateRange = document.getElementById("rateRange");
const rateValue = document.getElementById("rateValue");
const sortSelect = document.getElementById("sortSelect");
const clearFilters = document.getElementById("clearFilters");

function renderSitters() {
  if (!grid) return;
  const active = checks.filter(c => c.checked).map(c => c.value);
  const maxRate = Number(rateRange?.value || 45);
  const query = (search?.value || "").trim().toLowerCase();

  let filtered = sitters.filter(s => {
    const haystack = `${s.name} ${s.bio} ${s.tags.join(" ")}`.toLowerCase();
    return s.rate <= maxRate &&
      (!query || haystack.includes(query)) &&
      active.every(f => s.filters.includes(f));
  });

  const sort = sortSelect?.value;
  if (sort === "rating") filtered.sort((a,b) => b.rating - a.rating);
  if (sort === "price-low") filtered.sort((a,b) => a.rate - b.rate);
  if (sort === "experience") filtered.sort((a,b) => b.years - a.years);

  count.textContent = `${filtered.length} sitter${filtered.length === 1 ? "" : "s"}`;
  grid.innerHTML = filtered.length ? filtered.map(s => `
    <article class="sitter-card">
      <div class="sitter-photo">
        <img src="${s.image}" alt="${s.name}, local babysitter" />
        <button class="favorite-button" aria-label="Save ${s.name}">♡</button>
        <span class="available-pill">${s.available}</span>
      </div>
      <div class="sitter-body">
        <div class="sitter-head">
          <div><div class="sitter-name">${s.name}</div><div class="location-line">${s.distance} · ${s.years} years experience</div></div>
          <div class="rating">★ ${s.rating}<br><span class="location-line">${s.reviews} reviews</span></div>
        </div>
        <p class="sitter-bio">${s.bio}</p>
        <div class="tag-row">${s.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="price-row"><div><strong>$${s.rate}</strong><span class="location-line"> / hour</span></div><a class="button button-primary small-button" href="booking.html?sitter=${s.id}">View & book</a></div>
      </div>
    </article>
  `).join("") : `<div class="empty-state"><h3>No exact matches yet</h3><p>Try removing one filter or increasing your maximum rate.</p></div>`;
}

[search, rateRange, sortSelect].forEach(el => el?.addEventListener("input", renderSitters));
checks.forEach(el => el.addEventListener("change", renderSitters));
rateRange?.addEventListener("input", () => rateValue.textContent = `$${rateRange.value}`);
clearFilters?.addEventListener("click", () => {
  checks.forEach(c => c.checked = false);
  if (search) search.value = "";
  if (rateRange) rateRange.value = 35;
  if (rateValue) rateValue.textContent = "$35";
  renderSitters();
});
document.querySelector(".menu-toggle")?.addEventListener("click", e => {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});
document.getElementById("heroSearch")?.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("sitters")?.scrollIntoView({behavior:"smooth"});
});

renderSitters();
