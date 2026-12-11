const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const modal = document.querySelector(".modal");
const form = document.querySelector("#appointment-form");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector("input").focus();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Demande envoyée ✓";
  button.disabled = true;
  setTimeout(() => {
    modal.hidden = true;
    document.body.style.overflow = "";
    form.reset();
    button.textContent = "Demander un rendez-vous";
    button.disabled = false;
  }, 1400);
});

const conditionData = {
  general: {
    title: "Maladies générales",
    count: "8 pathologies",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Grippe", "Virale", "G"],
      ["COVID-19", "Virale", "C"],
      ["Fatigue", "Diagnostique", "F"],
      ["Anémie", "Sang", "A"],
      ["Diabète", "Métabolique", "D"],
      ["Hypertension", "Cardiaque", "H"],
      ["Migraine", "Neurologique", "M"],
      ["Infections", "Bactériennes", "I"]
    ]
  },
  heart: {
    title: "Maladies cardiovasculaires",
    count: "7 pathologies",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Arythmie", "Rythme cardiaque", "A"],
      ["Insuffisance cardiaque", "Cardiologie", "I"],
      ["Angine de poitrine", "Douleur thoracique", "A"],
      ["Artériosclérose", "Artères", "A"],
      ["Cholestérol", "Équilibre lipidique", "C"],
      ["Varices", "Veines", "V"],
      ["Hypotension", "Pression basse", "H"]
    ]
  },
  children: {
    title: "Maladies infantiles",
    count: "9 pathologies",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Fièvre", "Pédiatrie", "F"],
      ["Otite", "Oreille", "O"],
      ["Bronchiolite", "Voies respiratoires", "B"],
      ["Asthme", "Respiration", "A"],
      ["Rougeole", "Virale", "R"],
      ["Varicelle", "Virale", "V"],
      ["Gastro-entérite", "Digestive", "G"],
      ["Dermatite atopique", "Peau", "D"],
      ["Coliques", "Nourrisson", "C"]
    ]
  },
  skin: {
    title: "Maladies de la peau",
    count: "8 pathologies",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Eczéma", "Dermatite", "E"],
      ["Psoriasis", "Chronique", "P"],
      ["Acné", "Période hormonale", "A"],
      ["Rougeurs", "Inflammation", "R"],
      ["Mycose", "Fongique", "M"],
      ["Urticaire", "Allergique", "U"],
      ["Mélanome", "Dépistage", "M"],
      ["Cicatrices", "Réparation", "C"]
    ]
  },
  sensory: {
    title: "Vue, oreilles et gorge",
    count: "9 pathologies",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Myopie", "Vision", "M"],
      ["Astigmatisme", "Vision", "A"],
      ["Cataracte", "Cristallin", "C"],
      ["Glaucome", "Pression oculaire", "G"],
      ["Conjonctivite", "Œil", "C"],
      ["Sinusite", "Sinus", "S"],
      ["Angine", "Gorge", "A"],
      ["Surdité", "Audition", "S"],
      ["Vertiges", "Équilibre", "V"]
    ]
  },
  women: {
    title: "Santé féminine",
    count: "8 pathologies",
    image: "https://images.unsplash.com/photo-1599447332412-6bc6830c815a?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Endométriose", "Pelvienne", "E"],
      ["Fibromes", "Utérus", "F"],
      ["Kystes", "Ovariens", "K"],
      ["Déséquilibres hormonaux", "Endocrinologie", "D"],
      ["Grossesse à risque", "Suivi obstétrical", "G"],
      ["Méno-pauses", "Hormonal", "M"],
      ["Infections vaginales", "Gynécologie", "I"],
      ["Dépistage HPV", "Prévention", "D"]
    ]
  },
  bones: {
    title: "Corps, articulations et muscles",
    count: "9 pathologies",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
    items: [
      ["Arthrose", "Articulations", "A"],
      ["Arthrite", "Inflammation", "A"],
      ["Tendinite", "Tendon", "T"],
      ["Entorse", "Ligament", "E"],
      ["Sciatique", "Nerf sciatique", "S"],
      ["Lombalgie", "Dos", "L"],
      ["Ostéoporose", "Os", "O"],
      ["Scoliose", "Colonne", "S"],
      ["Douleur musculaire", "Muscles", "D"]
    ]
  }
};

const conditionTabs = document.querySelectorAll(".condition-tab");
const conditionList = document.querySelector("#condition-list");
const conditionTitle = document.querySelector("#condition-title");
const conditionCount = document.querySelector("#condition-count");
const conditionImage = document.querySelector("#condition-image");
const conditionPlay = document.querySelector("#condition-play");

function renderConditions(key) {
  const category = conditionData[key];
  conditionTitle.textContent = category.title;
  conditionCount.textContent = category.count;
  conditionImage.src = category.image;
  conditionImage.alt = category.title;
  conditionList.innerHTML = category.items.map(([name, detail, initial]) => `
    <button class="condition-item" type="button" data-specialty="${key}" aria-label="Prendre rendez-vous pour ${name}">
      <span>${initial}</span>
      <div><strong>${name}</strong><small>${detail}</small></div>
    </button>
  `).join("");

  conditionList.querySelectorAll(".condition-item").forEach((item) => {
    item.addEventListener("click", () => {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modal.querySelector("input").focus();
    });
  });
}

conditionTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    conditionTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderConditions(tab.dataset.condition);
  });
});

conditionPlay.addEventListener("click", () => {
  conditionImage.style.transform = "scale(1.05)";
  setTimeout(() => { conditionImage.style.transform = ""; }, 700);
  const activeTab = document.querySelector(".condition-tab.active");
  const category = conditionData[activeTab.dataset.condition];
  conditionCount.textContent = `${category.items.length} pathologies affichées`;
});

document.querySelector("#condition-more").addEventListener("click", () => {
  const activeTab = document.querySelector(".condition-tab.active");
  renderConditions(activeTab.dataset.condition);
  document.querySelector(".condition-browser").scrollIntoView({ behavior: "smooth", block: "center" });
});

renderConditions("general");
