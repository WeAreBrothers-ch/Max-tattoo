/**
 * Révélations au défilement. Seuls les éléments encore sous l'écran au
 * chargement sont cachés, puis dévoilés en entrant dans la vue : ce qui est
 * déjà visible ne clignote pas, et rien n'est caché sans script.
 * Une image n'est dévoilée qu'une fois chargée (ou au plus tard après
 * REVELE_ATTENTE_MS), pour ne jamais découvrir un cadre vide.
 * Les éléments qui entrent ensemble se suivent de près (--delai).
 * Les grandes phrases (data-revele="mots") apparaissent mot à mot.
 */

const REVELE_PAS_MS = 90;
const REVELE_PAS_MAX = 5;
const REVELE_ATTENTE_MS = window.matchMedia("(max-width: 767px)").matches ? 700 : 1200;

export function initRevele() {
  const elements = Array.from(document.querySelectorAll("[data-revele]"));
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (elements.length === 0 || reduit || !("IntersectionObserver" in window)) {
    return;
  }

  /**
   * @param {Element} element
   * @param {number} rang
   */
  function reveler(element, rang) {
    if (!element.classList.contains("a-reveler") || element.classList.contains("est-revele") || element.hasAttribute("data-revele-attente")) {
      return;
    }
    observateur.unobserve(element);
    element.setAttribute("data-revele-attente", "");
    if (element instanceof HTMLElement) {
      element.style.setProperty("--delai", `${Math.min(rang, REVELE_PAS_MAX) * REVELE_PAS_MS}ms`);
    }
    imagesPretes(element).then(() => {
      element.removeAttribute("data-revele-attente");
      element.classList.add("est-revele");
    });
  }

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees
        .filter((entree) => entree.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entree, rang) => reveler(entree.target, rang));
    },
    { rootMargin: "0px 0px -6% 0px" }
  );

  const basEcran = window.innerHeight;
  elements.forEach((element) => {
    if (element.getBoundingClientRect().top > basEcran) {
      if (element instanceof HTMLElement && element.dataset.revele === "mots") {
        decouperMots(element);
      }
      element.classList.add("a-reveler");
      observateur.observe(element);
    }
  });
}

/**
 * @param {Element} element
 * @returns {Promise<void>} résolue quand les images de l'élément sont décodées
 */
function imagesPretes(element) {
  const enAttente = Array.from(element.querySelectorAll("img")).filter((image) => !image.complete);
  if (enAttente.length === 0) {
    return Promise.resolve();
  }
  // Les images « lazy » d'une carte encore hors de la rangée ne partiraient jamais seules.
  enAttente.forEach((image) => {
    image.loading = "eager";
  });
  const chargees = Promise.all(
    enAttente.map(
      (image) =>
        new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        })
    )
  );
  const delai = new Promise((resolve) => window.setTimeout(resolve, REVELE_ATTENTE_MS));
  return Promise.race([chargees, delai]).then(() => undefined);
}

/**
 * Coupe le texte d'un élément en mots (<span class="mot">), numérotés (--i)
 * pour sortir du flou l'un après l'autre. Les espaces restent des espaces
 * entre les mots : la phrase se coupe aux mêmes endroits et se lit pareil ;
 * l'espace insécable reste collé à son mot.
 * @param {HTMLElement} element
 */
function decouperMots(element) {
  const marcheur = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  /** @type {Text[]} */
  const textes = [];
  while (marcheur.nextNode()) {
    textes.push(/** @type {Text} */ (marcheur.currentNode));
  }
  let rang = 0;
  textes.forEach((texte) => {
    const fragment = document.createDocumentFragment();
    (texte.textContent || "").split(/([ \t\n\r]+)/).forEach((morceau) => {
      if (morceau === "") {
        return;
      }
      if (/^[ \t\n\r]+$/.test(morceau)) {
        fragment.append(" ");
        return;
      }
      const mot = document.createElement("span");
      mot.className = "mot";
      mot.style.setProperty("--i", String(rang));
      mot.textContent = morceau;
      fragment.append(mot);
      rang += 1;
    });
    texte.replaceWith(fragment);
  });
}
