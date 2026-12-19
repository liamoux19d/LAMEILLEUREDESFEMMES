// 1. PERSONNALISE SON PRÉNOM
const PRENOM = "Camille";

document.getElementById("main-title").textContent = `Coucou ${PRENOM} ♥`;

// 2. MESSAGES ALÉATOIRES MIGNONS (bouton en haut)
const RANDOM_MESSAGES = [
  "Tu es ma personne préférée au monde, et de très loin.",
  "Juste un rappel : ton sourire rend littéralement toutes mes journées meilleures.",
  "Si j’étais à côté de toi là maintenant, je te ferais un énorme câlin.",
  "Merci d’être toi, vraiment. Change rien.",
  "J’ai tellement de chance de t’avoir dans ma vie.",
  "Même à distance ou après une grosse journée, penser à toi me fait direct sourire.",
  "Tu es encore plus incroyable que tu ne le crois.",
  "T’es ma petite étoile préférée.",
  "J’ai hâte de notre prochain moment ensemble (et de te voler des frites).",
  "Petit rappel gratuit : je t’adore à la folie.",
  "Si le bonheur avait une tête, ce serait sûrement la tienne quand tu rigoles.",
  "Envoie-moi un message dès que tu lis ça, j’ai envie de savoir comment tu vas."
];

// 3. TES CARTES "OUVRE QUAND..."
const CARDS = [
  {
    id: "ennui",
    icon: "🎲",
    title: "Si tu t’ennuies",
    desc: "Une blague nulle ou un mini-défi",
    type: "randomList",
    buttonLabel: "Une autre !",
    items: [
      "Blague : Quel est le comble pour un électricien ? De ne pas être au courant. (Oui, je sais, elle est nulle, mais j'espère que tu as souri.)",
      "Blague : Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau.",
      "Défi : Envoie-moi la 5e photo de ta galerie sans tricher.",
      "Idée : Va écouter ta chanson préférée à fond et danse 30 secondes, même si t'es toute seule.",
      "Défi : Réponds-moi juste avec 3 emojis qui résument ton humeur là maintenant."
    ]
  },
  {
    id: "quiz",
    icon: "🧠",
    title: "Mini-quiz de nous",
    desc: "Teste tes connaissances (attention c'est sérieux)",
    type: "quiz",
    questions: [
      {
        q: "Qui a toujours raison entre nous deux ?",
        options: ["Toi", "Moi", "Ça dépend du plat"],
        answer: 0,
        feedback: "Évidemment toi… (sauf pour choisir le film)."
      },
      {
        q: "Qu’est-ce que j’aime le plus chez toi ?",
        options: ["Ton sourire", "Ta façon d’être", "Tout, sans exception"],
        answer: 2,
        feedback: "Bonne réponse ! Tout, absolument tout."
      },
      {
        q: "Qu’est-ce qu’on fait quand on n'arrive pas à se décider pour manger ?",
        options: ["On choisit vite", "On débat 45 minutes", "On finit par prendre un truc classique"],
        answer: 1,
        feedback: "Le grand classique, mais j’adore même ces moments-là."
      }
    ]
  },
  {
    id: "longue-journee",
    icon: "🌙",
    title: "Si tu as eu une longue journée",
    desc: "Un petit mot réconfortant",
    type: "randomList",
    buttonLabel: "Un autre mot doux",
    items: [
      "Respire un bon coup. Tu as déjà survécu à toute cette journée, et je suis super fier de toi. Pose-toi, prends un truc chaud ou frais, et laisse le reste pour demain.",
      "Tu n’as pas besoin d’être parfaite tous les jours. Aujourd’hui tu as le droit de te reposer et de ne rien faire. Je t’envoie un câlin géant.",
      "Si je pouvais, je viendrais direct te faire un massage et te préparer ton plat préféré. En attendant, ferme les yeux 1 minute et pense à notre meilleur souvenir."
    ]
  },
  {
    id: "pourquoi",
    icon: "💗",
    title: "Pourquoi je t’adore",
    desc: "Un générateur de raisons infinies",
    type: "randomList",
    buttonLabel: "Une autre raison",
    items: [
      "Parce que tu as le plus beau sourire du monde.",
      "Parce que je peux être complètement moi-même avec toi.",
      "Parce que tu me fais rire même quand j'essaie de rester sérieux.",
      "Parce que tu es gentille, attentionnée et drôle en même temps.",
      "Parce que tous mes souvenirs préférés ont un point commun : toi.",
      "Parce que même les trucs banals deviennent cool quand on les fait ensemble."
    ]
  },
  {
    id: "faim",
    icon: "🍕",
    title: "Si tu as faim",
    desc: "Ouvre pour une urgence nourriture",
    type: "coupon",
    coupons: [
      "BON POUR : Un resto de ton choix (c'est moi qui régale, zéro débat).",
      "BON POUR : Un dessert ou un goûter livré/apporté dès que possible.",
      "BON POUR : Une soirée crêpes / pâtes / sushi, tu as le droit de veto sur tout."
    ]
  },
  {
    id: "manque",
    icon: "🥺",
    title: "Si je te manque",
    desc: "À ouvrir en cas d’urgence",
    type: "randomList",
    buttonLabel: "Encore un",
    items: [
      "Tu me manques encore plus, c’est mathématique. Appelle-moi ou envoie-moi un vocal, même pour raconter n’importe quoi.",
      "Ferme les yeux 5 secondes : je suis littéralement en train de penser à toi (ou à notre prochain voyage).",
      "Compte pas les jours tout de suite, envoie-moi plutôt un « t'es où ? » et on se raconte notre journée."
    ]
  },
  {
    id: "doute",
    icon: "✨",
    title: "Si tu doutes de toi",
    desc: "Petit boost de confiance",
    type: "randomList",
    buttonLabel: "Un autre boost",
    items: [
      "Regarde tout ce que tu as déjà réussi jusqu’ici. Tu es beaucoup plus forte et capable que ce que ta tête te raconte parfois.",
      "Je crois en toi à 1000%. Même quand tu hésites, moi je sais que tu vas gérer.",
      "Rappel : les gens qui comptent vraiment t’admirent pour qui tu es. Et moi le premier."
    ]
  },
  {
    id: "dors-pas",
    icon: "☁️",
    title: "Si tu n’arrives pas à dormir",
    desc: "Un peu de calme pour la nuit",
    type: "randomList",
    buttonLabel: "Autre message de nuit",
    items: [
      "Pose le téléphone juste après ce message, respire lentement 4 secondes, expire 6 secondes… Bonne nuit ma belle, fais de beaux rêves.",
      "Pense à ton endroit préféré dans le monde et imagine-nous là-bas au calme. À demain matin ♥",
      "Si ton cerveau tourne trop vite, note une chose dans ta tête que tu as aimée aujourd'hui. Dors bien."
    ]
  },
  {
    id: "bonus",
    icon: "🎟️",
    title: "Boîte à Bons Pour",
    desc: "Tes privilèges exclusifs",
    type: "coupon",
    coupons: [
      "BON POUR : Un massage de 20 minutes (garanti sans râler).",
      "BON POUR : Choisir le film / la série ce soir sans aucune négociation.",
      "BON POUR : Un câlin infini dès qu'on se voit."
    ]
  }
];

// --- LOGIQUE DU SITE (paquet mélangé sans répétition) ---

const randomQuoteEl = document.getElementById("random-quote");
const randomBtn = document.getElementById("random-btn");
const cardsGrid = document.getElementById("cards-grid");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalIcon = document.getElementById("modal-icon");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalActions = document.getElementById("modal-actions");

const decks = new WeakMap();

function pickRandom(arr) {
  if (!decks.has(arr) || decks.get(arr).length === 0) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    decks.set(arr, copy);
  }
  return decks.get(arr).pop();
}

// Bouton de message aléatoire en haut
function showRandomQuote() {
  const quote = pickRandom(RANDOM_MESSAGES);
  randomQuoteEl.style.opacity = "0";
  setTimeout(() => {
    randomQuoteEl.textContent = quote;
    randomQuoteEl.style.opacity = "1";
  }, 150);
}
randomBtn.addEventListener("click", showRandomQuote);

// Génération de la grille de cartes
CARDS.forEach((card) => {
  const el = document.createElement("button");
  el.className = "card";
  el.innerHTML = `
    <div class="card-icon">${card.icon}</div>
    <div class="card-title">${card.title}</div>
    <div class="card-desc">${card.desc}</div>
  `;
  el.addEventListener("click", () => openCard(card));
  cardsGrid.appendChild(el);
});

// Ouverture d'une carte dans la modale
function openCard(card) {
  modalIcon.textContent = card.icon;
  modalTitle.textContent = card.title;
  modalBody.innerHTML = "";
  modalActions.innerHTML = "";

  if (card.type === "randomList") {
    const p = document.createElement("p");
    p.textContent = pickRandom(card.items);
    modalBody.appendChild(p);

    const btn = document.createElement("button");
    btn.className = "btn-secondary";
    btn.textContent = card.buttonLabel || "Un autre";
    btn.addEventListener("click", () => {
      p.textContent = pickRandom(card.items);
    });
    modalActions.appendChild(btn);
  } else if (card.type === "coupon") {
    const box = document.createElement("div");
    box.className = "coupon-box";
    box.textContent = pickRandom(card.coupons);
    modalBody.appendChild(box);

    const hint = document.createElement("p");
    hint.style.fontSize = "0.85rem";
    hint.style.color = "#78656c";
    hint.style.marginTop = "10px";
    hint.textContent = "Fais une capture d'écran pour me le réclamer !";
    modalBody.appendChild(hint);

    const btn = document.createElement("button");
    btn.className = "btn-secondary";
    btn.textContent = "Tirer un autre bon";
    btn.addEventListener("click", () => {
      box.textContent = pickRandom(card.coupons);
    });
    modalActions.appendChild(btn);
  } else if (card.type === "quiz") {
    let qIndex = 0;
    const renderQuestion = () => {
      modalBody.innerHTML = "";
      modalActions.innerHTML = "";
      const item = card.questions[qIndex];
      const qEl = document.createElement("p");
      qEl.style.fontWeight = "700";
      qEl.textContent = item.q;
      modalBody.appendChild(qEl);

      const feedback = document.createElement("p");
      feedback.className = "quiz-feedback";

      item.options.forEach((opt, i) => {
        const b = document.createElement("button");
        b.className = "quiz-option";
        b.textContent = opt;
        b.addEventListener("click", () => {
          feedback.textContent =
            i === item.answer ? `✓ ${item.feedback}` : `Pas tout à fait ! ${item.feedback}`;
        });
        modalBody.appendChild(b);
      });
      modalBody.appendChild(feedback);

      const nextBtn = document.createElement("button");
      nextBtn.className = "btn-secondary";
      nextBtn.textContent =
        qIndex < card.questions.length - 1 ? "Question suivante" : "Recommencer";
      nextBtn.addEventListener("click", () => {
        qIndex = (qIndex + 1) % card.questions.length;
        renderQuestion();
      });
      modalActions.appendChild(nextBtn);
    };
    renderQuestion();
  }

  modalOverlay.classList.remove("hidden");
}

// --- LE BOUTON ULTIME ---
const ultimateBtn = document.getElementById("ultimate-btn");

if (ultimateBtn) {
  ultimateBtn.addEventListener("click", () => {
    modalIcon.textContent = "💌";
    modalTitle.textContent = "Le message ultime";
    modalBody.innerHTML = `
      <p style="font-size: 1.06rem; line-height: 1.75; margin-bottom: 14px;">
        Je suis vraiment trop content de t’avoir rencontrée.<br><br>
        J’ai tellement hâte de te voir à Paris… Franchement, ça va être incroyable, on va pouvoir faire plein de choses ensemble, profiter à fond et créer encore plein de beaux souvenirs.<br><br>
        Merci d’être toi, vraiment. J’ai trop de chance de t’avoir. ♥
      </p>
    `;
    modalActions.innerHTML = "";
    modalOverlay.classList.remove("hidden");
  });
}

// Fermeture de la modale
function closeModal() {
  modalOverlay.classList.add("hidden");
}
modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
