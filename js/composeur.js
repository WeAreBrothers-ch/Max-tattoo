/**
 * Rendez-vous : on choisit d'abord le canal (WhatsApp, Instagram, e-mail), soit
 * dans les trois grandes cartes du haut, soit dans la barre d'envoi : les deux
 * restent synchronisées. Le canal change le formulaire (l'e-mail demande une
 * adresse de réponse, Instagram un compte), l'aperçu du message, le texte du
 * bouton et ce qui s'ouvre à l'envoi :
 *   - WhatsApp : https://wa.me/<numéro>?text=… (texte déjà écrit) ;
 *   - e-mail : mailto: avec objet et texte déjà écrits ;
 *   - Instagram : le message est copié, puis la messagerie du compte s'ouvre
 *     (Instagram ne prend pas de texte dans un lien).
 * « Autre endroit… » et « Autre taille… » font apparaître une ligne libre ;
 * choisir un projet personnel ouvre le champ de l'idée.
 * Arrivée depuis la page Flashs (?flash=dague-et-roses) : ce flash est déjà
 * choisi. Les coordonnées sont celles des liens de la page, une fois
 * complétés (voir le README). Sans script, le formulaire reste caché, les
 * trois cartes restent de simples liens et la liste de ce qu'il faut écrire
 * le remplace.
 */

const CANAUX = {
  whatsapp: {
    nom: "WhatsApp",
    libelle: "Envoyer sur WhatsApp",
    note: "WhatsApp s'ouvre avec le message déjà écrit\u00a0: il ne reste qu'à l'envoyer.",
    chapeau: "Remplissez le formulaire\u00a0: le message part sur WhatsApp, déjà rédigé. Une photo de l'emplacement aide.",
  },
  instagram: {
    nom: "Instagram",
    libelle: "Envoyer sur Instagram",
    note: "Le message est copié et la conversation s'ouvre\u00a0: il suffit de le coller et d'envoyer.",
    chapeau: "Remplissez le formulaire\u00a0: le message est copié, vous le collez dans la conversation Instagram.",
  },
  "e-mail": {
    nom: "E-mail",
    libelle: "Envoyer par e-mail",
    note: "Votre messagerie s'ouvre avec le message déjà écrit\u00a0: il ne reste qu'à l'envoyer.",
    chapeau: "Remplissez le formulaire\u00a0: l'e-mail est déjà rédigé, avec votre adresse pour la réponse.",
  },
};


const ESPACE = " ";
const AUTRE = "__autre";

export function initComposeur() {
  const form = document.querySelector("[data-formulaire]");
  if (!(form instanceof HTMLFormElement)) {
    return;
  }
  const objet = form.querySelector("[data-objet]");
  const idee = form.querySelector("[data-si-projet]");
  const champIdee = form.querySelector("#idee");
  if (!(objet instanceof HTMLSelectElement)) {
    return;
  }

  form.hidden = false;
  document.querySelector("[data-message-liste]")?.setAttribute("hidden", "");
  const apercu = document.querySelector("[data-apercu]");
  if (apercu instanceof HTMLElement) {
    apercu.hidden = false;
  }
  let canal = "whatsapp";

  const demande = new URLSearchParams(window.location.search).get("flash");
  const choisi = Array.from(objet.options).findIndex((option) => option.dataset.cle === demande);
  if (choisi >= 0) {
    objet.selectedIndex = choisi;
  }

  /** Affiche la ligne libre quand « autre » est choisi, et l'idée pour un projet. */
  function mettreAJour() {
    ["ou", "taille"].forEach((nom) => {
      const select = form.elements.namedItem(nom);
      const libre = form.elements.namedItem(`${nom}_libre`);
      if (select instanceof HTMLSelectElement && libre instanceof HTMLInputElement) {
        libre.hidden = select.value !== AUTRE;
        libre.required = select.value === AUTRE;
      }
    });
    const projet = !objet.selectedOptions[0]?.dataset.flash;
    if (idee instanceof HTMLElement) {
      idee.hidden = !projet;
    }
    if (champIdee instanceof HTMLTextAreaElement) {
      champIdee.required = projet;
    }
  }

  /** Le canal choisi : cartes du haut, barre d'envoi, champs, libellé et aperçu. */
  function choisir(nouveau) {
    if (!(nouveau in CANAUX)) {
      return;
    }
    canal = nouveau;
    const infos = CANAUX[canal];
    document.querySelectorAll("[data-canal]").forEach((element) => {
      element.setAttribute("aria-pressed", String(element.getAttribute("data-canal") === canal));
    });
    form.querySelectorAll("[data-si-canal]").forEach((champ) => {
      const actif = champ.getAttribute("data-si-canal") === canal;
      champ.toggleAttribute("hidden", !actif);
      const saisie = champ.querySelector("input");
      if (saisie instanceof HTMLInputElement) {
        saisie.required = actif && canal === "e-mail";
      }
    });
    const libelle = form.querySelector("[data-envoi-libelle]");
    if (libelle) {
      libelle.textContent = infos.libelle;
    }
    const note = form.querySelector("[data-envoi-note]");
    if (note) {
      note.textContent = infos.note;
    }
    const chapeau = document.querySelector("[data-chapeau]");
    if (chapeau) {
      chapeau.textContent = infos.chapeau;
    }
    const nomCanal = document.querySelector("[data-apercu-canal]");
    if (nomCanal) {
      nomCanal.textContent = infos.nom;
    }
    actualiserApercu();
  }

  function actualiserApercu() {
    const texte = document.querySelector("[data-apercu-texte]");
    const objet = document.querySelector("[data-apercu-objet]");
    if (texte) {
      texte.textContent = composer(form, canal);
    }
    if (objet instanceof HTMLElement) {
      objet.hidden = canal !== "e-mail";
      objet.textContent = `Objet\u00a0: ${objetMessage(form)}`;
    }
  }

  document.querySelectorAll("[data-canal]").forEach((element) => {
    element.addEventListener("click", (event) => {
      event.preventDefault();
      choisir(element.getAttribute("data-canal") ?? "");
      if (element.closest("[data-canaux]")) {
        document.getElementById("message")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
  form.addEventListener("input", actualiserApercu);

  form.addEventListener("change", (event) => {
    mettreAJour();
    actualiserApercu();
    const cible = event.target;
    if (!(cible instanceof HTMLSelectElement)) {
      return;
    }
    if (cible.value === AUTRE) {
      const libre = form.elements.namedItem(`${cible.name}_libre`);
      if (libre instanceof HTMLInputElement) {
        libre.focus();
      }
    } else if (cible === objet && champIdee instanceof HTMLTextAreaElement && !champIdee.closest("[hidden]")) {
      champIdee.focus();
    }
  });

  const note = form.querySelector("[data-envoi-note]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }
    const message = composer(form, canal);
    if (canal === "instagram") {
      const copie = await copier(message);
      if (note) {
        note.textContent = copie
          ? "Message copié\u00a0: collez-le dans la conversation Instagram qui vient de s'ouvrir."
          : "Copiez votre message ci-dessus, puis collez-le dans la conversation Instagram.";
      }
    }
    ouvrir(lienCanal(canal, message, objetMessage(form)));
  });

  mettreAJour();
  choisir("whatsapp");
}

/**
 * @param {HTMLFormElement} form
 * @param {string} canal
 * @returns {string} le message prêt à envoyer
 */
function composer(form, canal) {
  const donnees = new FormData(form);
  const valeur = (nom) => {
    const choix = String(donnees.get(nom) || "");
    return choix === AUTRE ? String(donnees.get(`${nom}_libre`) || "").trim() : choix;
  };
  const option = form.querySelector("[data-objet]")?.selectedOptions[0];
  const flash = option?.dataset.flash ?? "";
  const idee = String(donnees.get("idee") || "").trim();
  const mot = String(donnees.get("mot") || "").trim();
  const prenom = String(donnees.get("prenom") || "").trim();
  const jours = donnees.getAll("jours").map((jour) => `le ${jour}`);

  const lignes = [`Je voudrais ${donnees.get("objet")}, sur ${valeur("ou")}, ${valeur("taille")}.`];
  if (!flash && idee) {
    lignes.push(`L'idée${ESPACE}: ${fin(idee)}`);
  }
  if (mot) {
    lignes.push(fin(mot));
  }
  const courriel = String(donnees.get("courriel") || "").trim();
  const pseudo = String(donnees.get("pseudo") || "").trim();
  lignes.push(jours.length === 0 ? `Mes disponibilités${ESPACE}: à préciser.` : `Je suis disponible ${enumerer(jours)}.`);
  if (canal === "e-mail" && courriel) {
    lignes.push(`Vous pouvez me répondre à${ESPACE}: ${courriel}.`);
  }
  if (canal === "instagram" && pseudo) {
    lignes.push(`Mon compte Instagram${ESPACE}: ${pseudo.startsWith("@") ? pseudo : `@${pseudo}`}.`);
  }
  return `Bonjour Maxime,\n\n${lignes.join("\n")}\n\nMerci, à bientôt.\n${prenom}`.trim();
}

/**
 * Une phrase libre se termine par un point si l'auteur n'en a pas mis.
 * @param {string} texte
 * @returns {string}
 */
function fin(texte) {
  return /[.!?…»]$/.test(texte) ? texte : `${texte}.`;
}

/**
 * « le lundi », « le lundi et le jeudi », « le lundi, le mardi et le jeudi ».
 * @param {string[]} mots
 * @returns {string}
 */
function enumerer(mots) {
  return mots.length < 2 ? mots.join("") : `${mots.slice(0, -1).join(", ")} et ${mots[mots.length - 1]}`;
}

/**
 * @param {HTMLFormElement} form
 * @returns {string} l'objet de l'e-mail
 */
function objetMessage(form) {
  const option = form.querySelector("[data-objet]")?.selectedOptions[0];
  const flash = option?.dataset.flash;
  return flash ? `Demande de rendez-vous — ${flash}` : "Demande de rendez-vous — projet personnel";
}

/**
 * @param {string} canal whatsapp, instagram ou e-mail
 * @param {string} message
 * @param {string} objet
 * @returns {string} le lien du canal choisi, avec les coordonnées des liens de la page une fois complétés
 */
function lienCanal(canal, message, objet) {
  if (canal === "e-mail") {
    const lien = document.querySelector('a[data-a-completer="e-mail"]');
    const adresse = lien instanceof HTMLAnchorElement ? (lien.getAttribute("href") ?? "").replace(/^mailto:/, "").split("?")[0] : "";
    const destinataire = adresse && adresse !== "#" ? adresse : "";
    return `mailto:${destinataire}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(message)}`;
  }
  if (canal === "instagram") {
    const lien = document.querySelector('a[data-a-completer="instagram"]');
    const href = lien instanceof HTMLAnchorElement ? (lien.getAttribute("href") ?? "") : "";
    return href && href !== "#" ? href : "https://www.instagram.com/";
  }
  const lien = document.querySelector('a[data-a-completer="whatsapp"]');
  const numero = lien instanceof HTMLAnchorElement ? (lien.href.match(/wa\.me\/(\d+)/)?.[1] ?? "") : "";
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
}

/**
 * @param {string} lien
 */
function ouvrir(lien) {
  if (lien.startsWith("mailto:")) {
    window.location.assign(lien);
  } else if (!window.open(lien, "_blank", "noopener")) {
    window.location.assign(lien);
  }
}

/**
 * @param {string} texte
 * @returns {Promise<boolean>} vrai si le texte est dans le presse-papiers
 */
async function copier(texte) {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    return false;
  }
}
