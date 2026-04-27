// ===========================
//  VOYAGER — Travel Planner
//  app.js
// ===========================

// ─── DATA ───────────────────────────────────────────────────────────────────

const DESTINATIONS = [
  {
    id: 1,
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    filter: "asia",
    tagline: "Ancient temples, bamboo groves, and timeless elegance.",
    description: "Kyoto was Japan's imperial capital for over a millennium. Today it preserves more than 1,600 Buddhist temples, 400 Shinto shrines, and some of Japan's most celebrated gardens. Geisha culture still thrives in the Gion district, and seasonal beauty — cherry blossoms in spring, crimson maples in autumn — draws visitors year-round.",
    badge: "Cultural",
    bestTime: "Mar–May",
    budget: "$$",
    duration: "4–7 days",
    highlights: [
      "Wander the vermillion gates of Fushimi Inari at dawn",
      "Stroll through the Arashiyama bamboo grove",
      "Experience an authentic tea ceremony in Gion",
      "Visit Kinkaku-ji, the golden pavilion",
      "Take the Philosopher's Path in spring bloom"
    ],
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80"
  },
  {
    id: 2,
    name: "Patagonia",
    country: "Chile & Argentina",
    region: "Americas",
    filter: "americas",
    tagline: "Raw wilderness at the edge of the Earth.",
    description: "Patagonia is one of the planet's last great wild places — a vast, wind-swept plateau of glaciers, turquoise lakes, soaring granite peaks, and roaming wildlife. Torres del Paine National Park is the jewel, with trekking routes that redefine 'epic'. The landscape shifts constantly from steppe to forest to ice.",
    badge: "Adventure",
    bestTime: "Nov–Mar",
    budget: "$$$",
    duration: "7–14 days",
    highlights: [
      "Trek the W Circuit in Torres del Paine",
      "Hike onto the Perito Moreno Glacier",
      "Spot condors, guanacos and pumas in the wild",
      "Sail through the fjords of the Chilean coast",
      "Camp under skies with zero light pollution"
    ],
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80"
  },
  {
    id: 3,
    name: "Marrakech",
    country: "Morocco",
    region: "Africa",
    filter: "africa",
    tagline: "Labyrinthine souks, minarets, and spice-laden air.",
    description: "Marrakech is a city of sensory overload in the best possible way. The medina — a UNESCO World Heritage site — is a maze of narrow alleyways lined with artisan workshops, hammams, and hidden riads. The Djemaa el-Fna square transforms each evening into a sprawling open-air theatre of storytellers, musicians, and food stalls.",
    badge: "Cultural",
    bestTime: "Mar–May",
    budget: "$$",
    duration: "3–5 days",
    highlights: [
      "Get lost in the ancient medina souks",
      "Visit the stunning Bahia Palace gardens",
      "Experience a traditional hammam ritual",
      "Taste lamb tagine and fresh msemen bread",
      "Take a day trip to the Atlas Mountains"
    ],
    img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80"
  },
  {
    id: 4,
    name: "Amalfi Coast",
    country: "Italy",
    region: "Europe",
    filter: "europe",
    tagline: "Clifftop villages plunging into cobalt waters.",
    description: "The Amalfi Coast is one of Italy's most dramatic stretches of Mediterranean shoreline — pastel-coloured villages cling to near-vertical cliffs, terraced lemon groves perfume the air, and ferries dart between impossibly picturesque harbours. Ravello, Positano and Amalfi itself each offer their own distinct character.",
    badge: "Scenic",
    bestTime: "May–Jun",
    budget: "$$$",
    duration: "4–7 days",
    highlights: [
      "Walk the famous Path of the Gods trail",
      "Take a boat to the emerald Grotta dello Smeraldo",
      "Watch the sunset over Positano from a terrace",
      "Eat fresh catch-of-the-day at a harbour trattoria",
      "Explore the ancient ruins of Pompeii nearby"
    ],
    img: "https://images.unsplash.com/photo-1612698093158-e07ac200d44e?w=800&q=80"
  },
  {
    id: 5,
    name: "Luang Prabang",
    country: "Laos",
    region: "Asia",
    filter: "asia",
    tagline: "Sacred monks, slow rivers, and colonial serenity.",
    description: "Luang Prabang sits at the confluence of the Mekong and Nam Khan rivers, a UNESCO-listed town of gilded temples, French colonial villas, and profound Buddhist traditions. Each morning, hundreds of saffron-robed monks conduct the alms-giving ceremony in near silence. The pace here is slow, intentional, and deeply restorative.",
    badge: "Cultural",
    bestTime: "Oct–Mar",
    budget: "$",
    duration: "3–5 days",
    highlights: [
      "Witness the tak bat alms-giving ceremony at dawn",
      "Climb Phousi Hill for panoramic sunset views",
      "Cruise the Mekong to the Pak Ou caves",
      "Visit the Kuang Si waterfalls and turquoise pools",
      "Browse the vibrant night market on the main road"
    ],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
  },
  {
    id: 6,
    name: "Iceland",
    country: "Iceland",
    region: "Europe",
    filter: "europe",
    tagline: "Volcanic landscapes, geysers, and aurora nights.",
    description: "Iceland is a geological theatre on a grand scale — glaciers calving into black sand beaches, geysers erupting with clockwork precision, lava fields stretching to every horizon. In winter, the northern lights dance overhead. In summer, the midnight sun means 24 hours of exploration. The Golden Circle alone justifies the trip.",
    badge: "Adventure",
    bestTime: "Jun–Aug",
    budget: "$$$",
    duration: "7–10 days",
    highlights: [
      "Chase the northern lights from a glass-roofed cabin",
      "Snorkel between tectonic plates at Silfra",
      "Walk on the Vatnajökull glacier",
      "Bathe in the steaming Blue Lagoon",
      "Drive the dramatic Ring Road around the island"
    ],
    img: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=800&q=80"
  },
  {
    id: 7,
    name: "Havana",
    country: "Cuba",
    region: "Americas",
    filter: "americas",
    tagline: "Vintage cars, salsa rhythms, and faded grandeur.",
    description: "Havana is a city frozen in amber and reinventing itself simultaneously. Its historic core — Old Havana — is a UNESCO-listed showcase of Spanish colonial architecture, crumbling mansions, baroque cathedrals, and lively plazas. Classic American cars from the 1950s cruise the Malecón seafront while live salsa spills from every doorway.",
    badge: "Cultural",
    bestTime: "Dec–Apr",
    budget: "$",
    duration: "4–6 days",
    highlights: [
      "Stroll the Malecón at golden hour",
      "Sip a mojito at Hemingway's La Bodeguita del Medio",
      "Take a classic car tour of Old Havana",
      "Watch a Buena Vista Social Club performance",
      "Visit the colourful street art of Callejón de Hamel"
    ],
    img: "https://images.unsplash.com/photo-1569831880762-8dc40a0c93e2?w=800&q=80"
  },
  {
    id: 8,
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    filter: "europe",
    tagline: "Whitewashed cliffs above a volcanic caldera.",
    description: "Santorini's silhouette — white cubic houses crowned with blue domes perched on the rim of an ancient volcanic caldera — is one of the world's most recognisable images. And yet the reality exceeds the expectation. The sunsets from Oia are genuinely transcendent, the local Assyrtiko wine is world-class, and the black and red sand beaches are unlike anywhere else.",
    badge: "Scenic",
    bestTime: "May–Oct",
    budget: "$$$",
    duration: "4–6 days",
    highlights: [
      "Watch the legendary sunset from Oia village",
      "Swim at the volcanic black sand beach of Perissa",
      "Take a catamaran cruise around the caldera",
      "Wine taste at a cliffside vineyard in Pyrgos",
      "Explore the ancient ruins of Akrotiri"
    ],
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80"
  },
  {
    id: 9,
    name: "New Zealand",
    country: "New Zealand",
    region: "Oceania",
    filter: "oceania",
    tagline: "Fjords, hobbit holes, and Māori culture.",
    description: "New Zealand packs extraordinary geographic diversity into two islands — snow-capped volcanoes, glaciers that meet the sea, deep fjords, rolling pastoral hills, and black sand surf beaches. Queenstown is the adventure capital of the Southern Hemisphere; Milford Sound is one of the world's most awe-inspiring places; and the Māori culture adds profound depth to any visit.",
    badge: "Adventure",
    bestTime: "Dec–Feb",
    budget: "$$$",
    duration: "10–21 days",
    highlights: [
      "Cruise through the majesty of Milford Sound",
      "Bungee jump from the Kawarau Bridge in Queenstown",
      "Hike the Tongariro Alpine Crossing",
      "Attend a haka performance and learn Māori culture",
      "Stargaze in the UNESCO-dark-sky reserve of Aoraki"
    ],
    img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80"
  },
  {
    id: 10,
    name: "Ethiopia",
    country: "Ethiopia",
    region: "Africa",
    filter: "africa",
    tagline: "Ancient kingdoms, rock-hewn churches, and the Simien peaks.",
    description: "Ethiopia is Africa's oldest independent nation — a civilisation that predates most others. The rock-hewn churches of Lalibela were carved from solid stone in the 12th century and remain active pilgrimage sites. The Danakil Depression is one of the hottest and most alien landscapes on Earth. Addis Ababa pulses with coffee culture and contemporary art.",
    badge: "Adventure",
    bestTime: "Oct–Mar",
    budget: "$$",
    duration: "10–14 days",
    highlights: [
      "Explore the medieval rock-hewn churches of Lalibela",
      "Trek through the dramatic Simien Mountains",
      "Walk across the surreal Danakil Depression salt flats",
      "Attend a traditional Ethiopian coffee ceremony",
      "Visit the ancient obelisks of Aksum"
    ],
    img: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=800&q=80"
  },
  {
    id: 11,
    name: "Rajasthan",
    country: "India",
    region: "Asia",
    filter: "asia",
    tagline: "Maharaja palaces, desert dunes, and vivid bazaars.",
    description: "Rajasthan is India's most theatrically beautiful state — a sweep of golden desert punctuated by fairy-tale forts and opulent palaces built by the Rajput maharajas. Jaipur's pink city walls, Udaipur's lake palaces, Jodhpur's blue medina, and the camel dunes of Jaisalmer each offer a completely different spectacle.",
    badge: "Cultural",
    bestTime: "Oct–Mar",
    budget: "$$",
    duration: "7–14 days",
    highlights: [
      "Explore the amber fort at sunrise above Jaipur",
      "Spend a night in the sand dunes near Jaisalmer",
      "Take a boat to the Lake Palace of Udaipur",
      "Browse the chaotic bazaars of the old cities",
      "Watch folk dancers perform by firelight in the desert"
    ],
    img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80"
  },
  {
    id: 12,
    name: "Norwegian Fjords",
    country: "Norway",
    region: "Europe",
    filter: "europe",
    tagline: "Deep fjords, stave churches, and Viking heritage.",
    description: "Norway's fjord country is an argument for the sublime — water a thousand metres deep carved by glaciers, flanked by vertical walls of rock and pine, with waterfalls threading down from high plateaus. The Geirangerfjord and Nærøyfjord are UNESCO World Heritage sites. Small villages cling to the edges of this dramatic world with quiet Scandinavian dignity.",
    badge: "Scenic",
    bestTime: "Jun–Sep",
    budget: "$$$",
    duration: "7–12 days",
    highlights: [
      "Cruise through the Geirangerfjord at dusk",
      "Hike to Preikestolen — Pulpit Rock — for vertiginous views",
      "Cycle the Rallarvegen across high mountain passes",
      "Explore Bergen's colourful Bryggen wharf district",
      "Spot puffins and seabirds along the Atlantic coast"
    ],
    img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80"
  }
];

const TIPS = [
  { icon: "✦", text: "Book accommodation 3–6 months ahead for peak season travel." },
  { icon: "✦", text: "Always keep a digital and physical copy of your passport and travel insurance." },
  { icon: "✦", text: "Notify your bank before travelling abroad to avoid card blocks." },
  { icon: "✦", text: "Learn 5 words in the local language — locals appreciate the effort." },
  { icon: "✦", text: "Pack a portable battery pack — your phone is your lifeline abroad." }
];

// ─── STATE ───────────────────────────────────────────────────────────────────

let state = {
  activeTab: "explore",
  filter: "all",
  search: "",
  itinerary: [],       // [{ id, title, date, destinations: [destId, ...] }]
  addedToItinerary: new Set(),
  openDestId: null
};

let dayIdCounter = 1;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function getFilteredDestinations() {
  return DESTINATIONS.filter(d => {
    const matchFilter = state.filter === "all" || d.filter === state.filter;
    const matchSearch =
      !state.search ||
      d.name.toLowerCase().includes(state.search) ||
      d.country.toLowerCase().includes(state.search) ||
      d.region.toLowerCase().includes(state.search);
    return matchFilter && matchSearch;
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

function updateTripCount() {
  const total = state.itinerary.reduce(
    (acc, day) => acc + day.destinations.length, 0
  );
  document.getElementById("trip-count").textContent = state.itinerary.length;
}

function updateSummary() {
  const days = state.itinerary.length;
  const allDestIds = state.itinerary.flatMap(d => d.destinations);
  const uniqueDests = [...new Set(allDestIds)];
  const countries = new Set(
    uniqueDests.map(id => DESTINATIONS.find(d => d.id === id)?.country).filter(Boolean)
  );

  document.getElementById("stat-days").textContent = days;
  document.getElementById("stat-destinations").textContent = uniqueDests.length;
  document.getElementById("stat-countries").textContent = countries.size;

  const listEl = document.getElementById("summary-dest-list");
  listEl.innerHTML = uniqueDests.map(id => {
    const dest = DESTINATIONS.find(d => d.id === id);
    return dest ? `<span class="summary-dest-tag">✦ ${dest.name}</span>` : "";
  }).join("");

  updateTripCount();
}

// ─── RENDER: DESTINATIONS ────────────────────────────────────────────────────

function renderDestinations() {
  const grid = document.getElementById("destinations-grid");
  const filtered = getFilteredDestinations();
  document.getElementById("results-num").textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">No destinations match your search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((d, i) => {
    const added = state.addedToItinerary.has(d.id);
    return `
      <div class="dest-card" data-id="${d.id}" style="animation-delay: ${i * 0.05}s">
        <div class="dest-card-img">
          <div class="dest-card-img-inner" style="background-image: url('${d.img}')"></div>
        </div>
        <div class="dest-card-body">
          <div class="dest-card-meta">
            <span class="dest-region">${d.region}</span>
            <span class="dest-badge">${d.badge}</span>
          </div>
          <h3 class="dest-name">${d.name}</h3>
          <p class="dest-tagline">${d.tagline}</p>
          <div class="dest-card-footer">
            <div class="dest-stat">
              <strong>${d.country}</strong> · Best: ${d.bestTime}
            </div>
            <button class="btn-add-small ${added ? "added" : ""}" data-id="${d.id}" data-action="quick-add">
              ${added ? "✓ Added" : "+ Add"}
            </button>
          </div>
        </div>
      </div>`;
  }).join("");

  // Card click → modal
  grid.querySelectorAll(".dest-card").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.dataset.action === "quick-add") return;
      openModal(parseInt(card.dataset.id));
    });
  });

  // Quick-add buttons
  grid.querySelectorAll("[data-action='quick-add']").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      quickAdd(parseInt(btn.dataset.id));
    });
  });
}

// ─── QUICK ADD ───────────────────────────────────────────────────────────────

function quickAdd(destId) {
  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest) return;

  if (state.itinerary.length === 0) {
    // Auto-create a first day
    addDay(`Arrive in ${dest.name}`, "");
  }

  // Add to first day that doesn't already have this destination
  const targetDay = state.itinerary.find(day => !day.destinations.includes(destId));
  if (!targetDay) {
    showToast(`${dest.name} is already in all days!`);
    return;
  }

  targetDay.destinations.push(destId);
  state.addedToItinerary.add(destId);
  renderDestinations();
  renderItinerary();
  updateSummary();
  showToast(`✦ ${dest.name} added to your itinerary`);
}

// ─── MODAL ───────────────────────────────────────────────────────────────────

function openModal(destId) {
  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest) return;
  state.openDestId = destId;

  document.getElementById("modal-hero-img").style.backgroundImage = `url('${dest.img}')`;
  document.getElementById("modal-region").textContent = dest.region;
  document.getElementById("modal-badge").textContent = dest.badge;
  document.getElementById("modal-title").textContent = dest.name;
  document.getElementById("modal-desc").textContent = dest.description;
  document.getElementById("modal-facts").innerHTML = `
    <div class="modal-fact"><span class="modal-fact-val">${dest.bestTime}</span><span class="modal-fact-key">Best Time</span></div>
    <div class="modal-fact"><span class="modal-fact-val">${dest.budget}</span><span class="modal-fact-key">Budget</span></div>
    <div class="modal-fact"><span class="modal-fact-val">${dest.duration}</span><span class="modal-fact-key">Duration</span></div>
  `;
  document.getElementById("modal-highlights-list").innerHTML =
    dest.highlights.map(h => `<li>${h}</li>`).join("");

  const addBtn = document.getElementById("modal-add-btn");
  addBtn.textContent = state.addedToItinerary.has(destId) ? "✓ In Your Itinerary" : "+ Add to Itinerary";

  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.body.style.overflow = "";
  state.openDestId = null;
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-backdrop").addEventListener("click", e => {
  if (e.target === document.getElementById("modal-backdrop")) closeModal();
});

document.getElementById("modal-add-btn").addEventListener("click", () => {
  if (state.openDestId) {
    quickAdd(state.openDestId);
    closeModal();
  }
});

// ─── ITINERARY ───────────────────────────────────────────────────────────────

function addDay(title, date) {
  const id = dayIdCounter++;
  state.itinerary.push({
    id,
    title: title || `Day ${state.itinerary.length + 1}`,
    date: date || "",
    destinations: []
  });
  renderItinerary();
  updateSummary();
}

function removeDay(dayId) {
  const day = state.itinerary.find(d => d.id === dayId);
  if (day) {
    // Remove dest badges only if no other day has it
    day.destinations.forEach(destId => {
      const stillUsed = state.itinerary.some(
        d => d.id !== dayId && d.destinations.includes(destId)
      );
      if (!stillUsed) state.addedToItinerary.delete(destId);
    });
  }
  state.itinerary = state.itinerary.filter(d => d.id !== dayId);
  renderItinerary();
  renderDestinations();
  updateSummary();
}

function addDestToDay(dayId, destId) {
  const day = state.itinerary.find(d => d.id === dayId);
  if (!day || day.destinations.includes(destId)) {
    showToast("Already added to this day!");
    return;
  }
  day.destinations.push(destId);
  state.addedToItinerary.add(destId);
  renderItinerary();
  renderDestinations();
  updateSummary();
  const dest = DESTINATIONS.find(d => d.id === destId);
  showToast(`✦ ${dest.name} added`);
}

function removeDestFromDay(dayId, destId) {
  const day = state.itinerary.find(d => d.id === dayId);
  if (!day) return;
  day.destinations = day.destinations.filter(id => id !== destId);
  const stillUsed = state.itinerary.some(d => d.destinations.includes(destId));
  if (!stillUsed) state.addedToItinerary.delete(destId);
  renderItinerary();
  renderDestinations();
  updateSummary();
}

function renderItinerary() {
  const list = document.getElementById("itinerary-list");
  const empty = document.getElementById("empty-state");

  if (state.itinerary.length === 0) {
    list.innerHTML = "";
    list.appendChild(empty);
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  const destOptions = DESTINATIONS.map(d =>
    `<option value="${d.id}">${d.name} — ${d.country}</option>`
  ).join("");

  list.innerHTML = state.itinerary.map((day, index) => {
    const chips = day.destinations.map(destId => {
      const dest = DESTINATIONS.find(d => d.id === destId);
      return dest ? `
        <span class="dest-chip">
          ${dest.name}
          <button class="dest-chip-remove" data-day="${day.id}" data-dest="${destId}" title="Remove">×</button>
        </span>` : "";
    }).join("");

    return `
      <div class="itinerary-day">
        <div class="itinerary-day-header">
          <div class="day-number">${index + 1}</div>
          <div class="day-title">${day.title}</div>
          ${day.date ? `<div class="day-date">${formatDate(day.date)}</div>` : ""}
          <button class="day-delete" data-day="${day.id}" title="Remove day">✕</button>
        </div>
        <div class="itinerary-day-destinations">
          ${chips || '<span style="font-size:0.8rem;color:var(--text-muted);">No destinations yet — add below</span>'}
        </div>
        <div class="day-add-dest">
          <select class="day-dest-select" data-day="${day.id}">
            <option value="">+ Add a destination to this day…</option>
            ${destOptions}
          </select>
        </div>
      </div>`;
  }).join("");

  // Events
  list.querySelectorAll(".day-delete").forEach(btn =>
    btn.addEventListener("click", () => removeDay(parseInt(btn.dataset.day)))
  );

  list.querySelectorAll(".dest-chip-remove").forEach(btn =>
    btn.addEventListener("click", () =>
      removeDestFromDay(parseInt(btn.dataset.day), parseInt(btn.dataset.dest))
    )
  );

  list.querySelectorAll(".day-dest-select").forEach(sel =>
    sel.addEventListener("change", () => {
      if (!sel.value) return;
      addDestToDay(parseInt(sel.dataset.day), parseInt(sel.value));
      sel.value = "";
    })
  );
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-GB", {
      weekday: "short", month: "short", day: "numeric"
    });
  } catch { return dateStr; }
}

// ─── ADD DAY BUTTON ──────────────────────────────────────────────────────────

document.getElementById("add-day-btn").addEventListener("click", () => {
  const title = document.getElementById("day-title-input").value.trim();
  const date = document.getElementById("day-date-input").value;
  addDay(title, date);
  document.getElementById("day-title-input").value = "";
  document.getElementById("day-date-input").value = "";
  showToast("✦ Day added to your itinerary");
});

document.getElementById("day-title-input").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("add-day-btn").click();
});

// ─── TABS ────────────────────────────────────────────────────────────────────

function switchTab(tab) {
  state.activeTab = tab;
  document.getElementById("explore-section").classList.toggle("hidden", tab !== "explore");
  document.getElementById("planner-section").classList.toggle("hidden", tab !== "planner");
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.tab === tab);
  });
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    switchTab(link.dataset.tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// ─── FILTERS & SEARCH ────────────────────────────────────────────────────────

document.querySelectorAll(".pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    state.filter = pill.dataset.filter;
    renderDestinations();
  });
});

document.getElementById("search-input").addEventListener("input", e => {
  state.search = e.target.value.toLowerCase().trim();
  renderDestinations();
});

// ─── EXPORT ──────────────────────────────────────────────────────────────────

document.getElementById("export-btn").addEventListener("click", () => {
  if (state.itinerary.length === 0) {
    showToast("Your itinerary is empty — add some days first!");
    return;
  }

  let text = "VOYAGER — MY TRAVEL ITINERARY\n";
  text += "=".repeat(40) + "\n\n";

  state.itinerary.forEach((day, i) => {
    text += `DAY ${i + 1}: ${day.title}`;
    if (day.date) text += ` (${formatDate(day.date)})`;
    text += "\n";

    if (day.destinations.length === 0) {
      text += "  — No destinations yet\n";
    } else {
      day.destinations.forEach(destId => {
        const dest = DESTINATIONS.find(d => d.id === destId);
        if (dest) text += `  • ${dest.name}, ${dest.country}\n`;
      });
    }
    text += "\n";
  });

  const allDestIds = [...new Set(state.itinerary.flatMap(d => d.destinations))];
  const countries = new Set(
    allDestIds.map(id => DESTINATIONS.find(d => d.id === id)?.country).filter(Boolean)
  );

  text += "=".repeat(40) + "\n";
  text += `TOTAL: ${state.itinerary.length} days · ${allDestIds.length} destinations · ${countries.size} countries\n`;
  text += "\nCreated with Voyager Travel Planner";

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "voyager-itinerary.txt";
  a.click();
  URL.revokeObjectURL(url);
  showToast("✦ Itinerary exported!");
});

// ─── CLEAR ALL ───────────────────────────────────────────────────────────────

document.getElementById("clear-btn").addEventListener("click", () => {
  if (state.itinerary.length === 0) return;
  if (!confirm("Clear your entire itinerary? This cannot be undone.")) return;
  state.itinerary = [];
  state.addedToItinerary.clear();
  dayIdCounter = 1;
  renderItinerary();
  renderDestinations();
  updateSummary();
  showToast("Itinerary cleared.");
});

// ─── TIPS ────────────────────────────────────────────────────────────────────

function renderTips() {
  const list = document.getElementById("tips-list");
  list.innerHTML = TIPS.map(t =>
    `<li><span class="tip-icon">${t.icon}</span>${t.text}</li>`
  ).join("");
}

// ─── INIT ────────────────────────────────────────────────────────────────────

renderDestinations();
renderItinerary();
renderTips();
updateSummary();
