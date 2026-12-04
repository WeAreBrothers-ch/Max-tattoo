/**
 * Processus : un seul cadre pour les quatre temps d'un dessin. Toucher un
 * temps (ou glisser l'image du doigt) découvre son image de bas en haut et
 * n'affiche que sa documentation ; le temps vit dans l'adresse (#encre…).
 * Sous l'image, une flèche ramène au temps précédent, un bouton mène au
 * suivant (puis au rendez-vous) ; les touches ← → font de même.
 * Les vidéos du cadre ne tournent que si le cadre est à l'écran.
 * Sans script, les quatre temps se suivent et le cadre montre le carnet.
 */

const GLISSE_SEUIL_PX = 40;

export function initProcessus() {
  const racine = document.querySelector("[data-processus]");
  const cadre = racine?.querySelector("[data-scene]");
  if (!(racine instanceof HTMLElement) || !(cadre instanceof HTMLElement)) {
    return;
  }
  const medias = Array.from(cadre.querySelectorAll("[data-media]"));
  const etapes = Array.from(racine.querySelectorAll("[data-etape]")).filter((etape) => etape instanceof HTMLElement);
  const navigation = Array.from(racine.querySelectorAll(".scene-etape"));
  const suite = racine.querySelector("[data-scene-suite]");
  const precedente = racine.querySelector("[data-scene-prec]");
  const suivante = racine.querySelector("[data-scene-suiv]");
  const suivanteNom = racine.querySelector("[data-scene-suiv-nom]");
  const titres = etapes.map((etape) => etape.querySelector("h2")?.textContent?.trim() || "");
  const RENDEZ_VOUS = "rendez-vous.html";
  const noms = etapes.map((etape) => etape.id);
  if (etapes.length === 0 || medias.length !== etapes.length) {
    return;
  }

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let courant = -1;
  let cadreVisible = false;

  racine.classList.add("processus-actif");
  if (suite instanceof HTMLElement) {
    suite.hidden = false;
  }
  medias.forEach((media) => {
    if (media instanceof HTMLVideoElement && reduit) {
      media.controls = true;
    }
  });

  function lireCourant() {
    medias.forEach((media, i) => {
      if (!(media instanceof HTMLVideoElement)) {
        return;
      }
      if (i === courant && cadreVisible && !reduit) {
        media.play().catch(() => undefined);
      } else {
        media.pause();
      }
    });
  }

  /**
   * @param {number} index
   * @param {{ adresse?: boolean, remonter?: boolean }} [options]
   */
  function montrer(index, { adresse = true, remonter = false } = {}) {
    if (index < 0 || index >= etapes.length || index === courant) {
      return;
    }
    const precedent = courant;
    courant = index;
    medias.forEach((media, i) => {
      media.classList.toggle("est-active", i === index);
      media.classList.toggle("etait-active", i === precedent);
      media.classList.toggle("retour", i === index && precedent > index);
    });
    etapes.forEach((etape, i) => {
      etape.hidden = i !== index;
      if (i !== index) {
        etape.querySelectorAll("video").forEach((video) => video.pause());
      }
    });
    navigation.forEach((lien, i) => {
      lien.classList.toggle("est-passee", i < index);
      if (i === index) {
        lien.setAttribute("aria-current", "step");
      } else {
        lien.removeAttribute("aria-current");
      }
    });
    majSuite(index);
    if (adresse) {
      history.replaceState(null, "", `#${noms[index]}`);
    }
    lireCourant();
    // Depuis le bas de la documentation : on remonte jusqu'au cadre (sous la barre, scroll-margin-top).
    if (remonter && racine.getBoundingClientRect().top < 0) {
      racine.scrollIntoView({ block: "start", behavior: reduit ? "auto" : "smooth" });
    }
  }

  /** La flèche et le bouton sous l'image disent où ils mènent. @param {number} index */
  function majSuite(index) {
    if (precedente instanceof HTMLAnchorElement) {
      const premier = index === 0;
      precedente.href = `#${noms[Math.max(0, index - 1)]}`;
      precedente.setAttribute("aria-label", premier ? "Étape précédente" : `Étape précédente\u00a0: ${titres[index - 1]}`);
      if (premier) {
        precedente.setAttribute("aria-disabled", "true");
        precedente.tabIndex = -1;
      } else {
        precedente.removeAttribute("aria-disabled");
        precedente.removeAttribute("tabindex");
      }
    }
    if (suivante instanceof HTMLAnchorElement) {
      const dernier = index === etapes.length - 1;
      suivante.href = dernier ? RENDEZ_VOUS : `#${noms[index + 1]}`;
      if (suivanteNom) {
        suivanteNom.textContent = dernier ? "Prendre rendez-vous" : `Étape suivante\u00a0: ${titres[index + 1]}`;
      }
    }
  }

  precedente?.addEventListener("click", (event) => {
    event.preventDefault();
    montrer(courant - 1, { remonter: true });
  });
  suivante?.addEventListener("click", (event) => {
    if (courant < etapes.length - 1) {
      event.preventDefault();
      montrer(courant + 1, { remonter: true });
    }
  });

  racine.querySelectorAll("[data-etape-lien]").forEach((lien) => {
    lien.addEventListener("click", (event) => {
      const index = noms.indexOf(lien.getAttribute("data-etape-lien") || "");
      if (index < 0) {
        return;
      }
      event.preventDefault();
      montrer(index, { remonter: !lien.classList.contains("scene-etape") });
    });
  });

  // Flèches du clavier, tant qu'on n'écrit pas dans un champ.
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) {
      return;
    }
    const cible = event.target;
    if (cible instanceof HTMLElement && cible.closest("input, textarea, select, dialog[open], [contenteditable]")) {
      return;
    }
    montrer(courant + (event.key === "ArrowRight" ? 1 : -1));
  });

  // Glisser l'image : vers la gauche, le temps suivant ; vers la droite, le précédent.
  /** @type {{ x: number, y: number } | null} */
  let depart = null;
  cadre.addEventListener("pointerdown", (event) => {
    depart = { x: event.clientX, y: event.clientY };
  });
  cadre.addEventListener("pointerup", (event) => {
    if (!depart) {
      return;
    }
    const dx = event.clientX - depart.x;
    const dy = event.clientY - depart.y;
    depart = null;
    if (Math.abs(dx) > GLISSE_SEUIL_PX && Math.abs(dx) > Math.abs(dy)) {
      montrer(courant + (dx < 0 ? 1 : -1));
    }
  });
  cadre.addEventListener("pointercancel", () => {
    depart = null;
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entree]) => {
      cadreVisible = entree.isIntersecting;
      lireCourant();
    }).observe(cadre);
  } else {
    cadreVisible = true;
  }

  window.addEventListener("hashchange", () => {
    const index = noms.indexOf(decodeURIComponent(window.location.hash.slice(1)));
    if (index >= 0) {
      montrer(index, { adresse: false });
    }
  });

  const demande = noms.indexOf(decodeURIComponent(window.location.hash.slice(1)));
  montrer(Math.max(0, demande), { adresse: false });
  // Arrivée sur un temps précis : la page s'ouvre sur le cadre, pas au milieu du texte.
  if (demande >= 0) {
    requestAnimationFrame(() => {
      racine.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
}
