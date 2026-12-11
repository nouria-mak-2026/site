const viewTitles = {
  dashboard: "Vue d’ensemble",
  chat: "Assistant IA",
  ideas: "Générateur d’idées",
  writing: "Assistant rédaction",
  summary: "Résumé de texte"
};

const navigation = [...document.querySelectorAll("[data-view]")];
const panels = [...document.querySelectorAll(".view-panel")];
const pageTitle = document.querySelector("#current-page");
const sidebar = document.querySelector("#sidebar");
const mobileMenu = document.querySelector(".mobile-menu");
const toast = document.querySelector("#toast");
let toastTimeout;

function showView(name) {
  if (!viewTitles[name]) return;
  panels.forEach((panel) => {
    const active = panel.id === `view-${name}`;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    const active = item.dataset.view === name;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  pageTitle.textContent = viewTitles[name];
  sidebar.classList.remove("open");
  mobileMenu.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-label", "Ouvrir la navigation");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navigation.forEach((control) => {
  control.addEventListener("click", (event) => {
    event.preventDefault();
    showView(control.dataset.view);
  });
});

mobileMenu.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-label", isOpen ? "Fermer la navigation" : "Ouvrir la navigation");
});

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copie indisponible");
    }
    notify("Copié dans le presse-papiers.");
  } catch {
    notify("La copie n’a pas fonctionné. Sélectionnez le texte pour le copier.");
  }
}

function resultShell(container, title) {
  container.replaceChildren();
  const content = document.createElement("div");
  content.className = "result-content";
  const header = document.createElement("div");
  header.className = "result-header";
  const label = document.createElement("span");
  label.textContent = title;
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "copy-button";
  copy.textContent = "Copier le résultat";
  header.append(label, copy);
  content.append(header);
  container.append(content);
  return { content, copy };
}

function attachCopy(button, getText) {
  button.addEventListener("click", () => copyText(getText()));
}

const ideaVariations = {
  variées: [
    (topic) => `Le point de départ — présenter « ${topic} » sous un angle simple et accessible.`,
    (topic) => `Le format inattendu — faire découvrir « ${topic} » à travers une histoire ou un exemple concret.`,
    (topic) => `La version collaborative — inviter votre public à contribuer à « ${topic} ».`,
    (topic) => `Le petit pas — imaginer une première expérimentation autour de « ${topic} ».`
  ],
  créatives: [
    (topic) => `Et si « ${topic} » devenait une expérience à vivre plutôt qu’un sujet à expliquer ?`,
    (topic) => `Raconter « ${topic} » à travers le regard d’un objet, d’un lieu ou d’un personnage.`,
    (topic) => `Créer un défi en plusieurs étapes qui mène à une découverte autour de « ${topic} ».`,
    (topic) => `Imaginer la version de « ${topic} » dans dix ans, puis remonter jusqu’à aujourd’hui.`
  ],
  pratiques: [
    (topic) => `Lister trois besoins concrets liés à « ${topic} », puis concevoir une réponse pour chacun.`,
    (topic) => `Créer une première version très simple de « ${topic} » et la faire tester par une personne.`,
    (topic) => `Transformer « ${topic} » en une série de petites étapes réalisables cette semaine.`,
    (topic) => `Repérer les ressources déjà disponibles pour faire avancer « ${topic} » sans complexifier le projet.`
  ],
  audacieuses: [
    (topic) => `À quoi ressemblerait « ${topic} » si aucune contrainte habituelle n’existait ?`,
    (topic) => `Fusionner « ${topic} » avec un univers totalement différent pour créer un concept inattendu.`,
    (topic) => `Prendre le contre-pied de l’approche classique de « ${topic} » et en faire votre signature.`,
    (topic) => `Lancer une version publique et imparfaite de « ${topic} », puis laisser les retours la transformer.`
  ]
};

document.querySelector("#ideas-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = document.querySelector("#ideas-topic").value.trim();
  if (!topic) return;
  const style = document.querySelector("#ideas-style").value;
  const ideas = ideaVariations[style].map((makeIdea) => makeIdea(topic));
  const result = resultShell(document.querySelector("#ideas-result"), "PISTES À EXPLORER");
  const list = document.createElement("ol");
  list.className = "idea-list";
  ideas.forEach((idea) => {
    const item = document.createElement("li");
    const marker = document.createElement("span");
    marker.textContent = "✳";
    const text = document.createElement("span");
    text.textContent = idea;
    item.append(marker, text);
    list.append(item);
  });
  result.content.append(list);
  attachCopy(result.copy, () => ideas.map((idea, index) => `${index + 1}. ${idea}`).join("\n"));
});

const formats = {
  message: "Message",
  publication: "Publication",
  email: "E-mail",
  introduction: "Introduction"
};
const tones = {
  naturel: "naturel et chaleureux",
  professionnel: "professionnel",
  convivial: "convivial",
  inspirant: "inspirant"
};

document.querySelector("#writing-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const intention = document.querySelector("#writing-topic").value.trim();
  if (!intention) return;
  const format = document.querySelector("#writing-format").value;
  const tone = document.querySelector("#writing-tone").value;
  const salutation = format === "email" ? "Bonjour," : format === "publication" ? "Une nouvelle idée à partager ✨" : "Bonjour !";
  const draft = `${salutation}\n\n${intention}\n\nJ’aimerais beaucoup avoir votre avis. N’hésitez pas à me répondre pour que nous puissions en discuter.\n\nÀ bientôt !`;
  const result = resultShell(document.querySelector("#writing-result"), `${formats[format].toUpperCase()} · TON ${tones[tone].toUpperCase()}`);
  const text = document.createElement("p");
  text.className = "draft-text";
  text.textContent = draft;
  result.content.append(text);
  attachCopy(result.copy, () => draft);
});

function splitSentences(text) {
  return text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((sentence) => sentence.trim()).filter(Boolean) ?? [];
}

function summarize(text) {
  const sentences = splitSentences(text);
  if (sentences.length <= 2) {
    return { overview: text.trim(), points: sentences.slice(0, 3) };
  }
  const words = text.toLocaleLowerCase("fr").match(/[a-zà-öø-ÿ]{4,}/gi) ?? [];
  const ignored = new Set(["dans", "pour", "avec", "mais", "donc", "ainsi", "cette", "comme", "leur", "leurs", "être", "avoir", "plus", "aussi", "tout", "tous", "elles", "nous", "vous", "that", "this"]);
  const frequency = new Map();
  words.forEach((word) => {
    const normalized = word.toLocaleLowerCase("fr");
    if (!ignored.has(normalized)) frequency.set(normalized, (frequency.get(normalized) ?? 0) + 1);
  });
  const scored = sentences.map((sentence, index) => {
    const terms = sentence.toLocaleLowerCase("fr").match(/[a-zà-öø-ÿ]{4,}/gi) ?? [];
    const score = terms.reduce((sum, term) => sum + (frequency.get(term.toLocaleLowerCase("fr")) ?? 0), 0) / Math.max(terms.length, 1);
    return { sentence, index, score: score + (index === 0 ? .35 : 0) };
  });
  const count = Math.min(3, Math.max(1, Math.ceil(sentences.length * .3)));
  const selected = [...scored].sort((a, b) => b.score - a.score).slice(0, count).sort((a, b) => a.index - b.index);
  const points = selected.map(({ sentence }) => sentence);
  return { overview: points.join(" "), points };
}

const summaryInput = document.querySelector("#summary-input");
const characterCount = document.querySelector("#character-count");
summaryInput.addEventListener("input", () => {
  const count = summaryInput.value.length;
  characterCount.textContent = `${count} caractère${count > 1 ? "s" : ""}`;
});

document.querySelector("#summary-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const source = summaryInput.value.trim();
  if (!source) return;
  const summary = summarize(source);
  const result = resultShell(document.querySelector("#summary-result"), "SYNTHÈSE");
  const overview = document.createElement("p");
  overview.className = "summary-copy";
  overview.textContent = summary.overview;
  const pointsTitle = document.createElement("h3");
  pointsTitle.className = "key-points-title";
  pointsTitle.textContent = "POINTS À RETENIR";
  const list = document.createElement("ul");
  list.className = "summary-points";
  summary.points.forEach((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    list.append(item);
  });
  result.content.append(overview, pointsTitle, list);
  attachCopy(result.copy, () => `Résumé\n${summary.overview}\n\nPoints à retenir\n${summary.points.map((point) => `• ${point}`).join("\n")}`);
});

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender === "user" ? "user-message" : "assistant-message"}`;
  if (sender !== "user") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = "✦";
    message.append(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  const time = document.createElement("time");
  time.textContent = "À l’instant";
  bubble.append(paragraph, time);
  message.append(bubble);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getDemoReply(message) {
  const lower = message.toLocaleLowerCase("fr");
  if (/(idée|inspir|créatif|imaginer)/.test(lower)) {
    return "Pour faire émerger une idée, essayez de changer un seul paramètre : le public, le format ou le point de vue. Quelle est la première contrainte que vous aimeriez laisser de côté ?";
  }
  if (/(écri|rédig|texte|mail|message)/.test(lower)) {
    return "Commençons par clarifier trois choses : à qui vous vous adressez, ce que vous voulez lui faire comprendre et le ton qui vous ressemble. Quel est votre message principal ?";
  }
  if (/(résum|synth|essentiel)/.test(lower)) {
    return "Un bon résumé garde l’idée centrale, les faits utiles et la conclusion. Vous pouvez coller votre texte dans l’outil « Résumé de texte » pour en extraire les passages clés.";
  }
  if (/(organis|semaine|planning|priorit)/.test(lower)) {
    return "Une méthode simple : notez tout ce qui vous occupe, choisissez trois priorités réalistes, puis bloquez d’abord du temps pour elles. Qu’aimeriez-vous accomplir cette semaine ?";
  }
  return "C’est un bon point de départ. Pour avancer, pourriez-vous préciser le résultat que vous aimeriez obtenir ou la partie qui vous semble la plus difficile ?";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  addMessage(message, "user");
  chatInput.value = "";
  window.setTimeout(() => addMessage(getDemoReply(message), "assistant"), 450);
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

document.querySelectorAll(".prompt-chip").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.firstChild.textContent.trim();
    chatForm.requestSubmit();
  });
});
