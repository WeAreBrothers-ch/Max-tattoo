/**
 * Carrousels : chaque rangée [data-carrousel] défile en glissant (le CSS
 * s'en charge, voir carrousel.css). Le script ajoute dessous un repère
 * « 1 / 4 » et, à la souris, des flèches. Sans lui, la rangée défile quand
 * même.
 */

export function initCarrousels() {
  document.querySelectorAll("[data-carrousel]").forEach((rangee) => {
    if (!(rangee instanceof HTMLElement)) {
      return;
    }
    const cartes = () => Array.from(rangee.children).filter((carte) => carte instanceof HTMLElement);
    if (cartes().length < 2) {
      return;
    }

    const commandes = document.createElement("div");
    commandes.className = "carrousel-commandes cap";
    commandes.innerHTML =
      '<span class="carrousel-compte" aria-hidden="true"></span>' +
      '<span class="carrousel-fleches">' +
      '<button class="carrousel-fleche" type="button" data-sens="-1" aria-label="Précédent"><span class="fleche fleche--gauche" aria-hidden="true">←</span></button>' +
      '<button class="carrousel-fleche" type="button" data-sens="1" aria-label="Suivant"><span class="fleche" aria-hidden="true">→</span></button>' +
      "</span>";
    rangee.after(commandes);

    const compte = /** @type {HTMLElement} */ (commandes.querySelector(".carrousel-compte"));
    const prec = /** @type {HTMLButtonElement} */ (commandes.querySelector('[data-sens="-1"]'));
    const suiv = /** @type {HTMLButtonElement} */ (commandes.querySelector('[data-sens="1"]'));

    function mettreAJour() {
      commandes.hidden = rangee.scrollWidth <= rangee.clientWidth + 4;
      const liste = cartes();
      const bord = rangee.getBoundingClientRect().left + (Number.parseFloat(getComputedStyle(rangee).paddingLeft) || 0);
      let courante = liste.findIndex((carte) => carte.getBoundingClientRect().left - bord > -carte.getBoundingClientRect().width / 2);
      if (courante < 0) {
        courante = liste.length - 1;
      }
      const fin = rangee.scrollLeft + rangee.clientWidth >= rangee.scrollWidth - 4;
      if (fin) {
        courante = liste.length - 1;
      }
      compte.textContent = `${courante + 1} / ${liste.length}`;
      prec.disabled = rangee.scrollLeft <= 4;
      suiv.disabled = fin;
    }

    commandes.addEventListener("click", (event) => {
      const bouton = event.target instanceof Element ? event.target.closest("[data-sens]") : null;
      if (!(bouton instanceof HTMLElement)) {
        return;
      }
      const pas = (cartes()[0]?.getBoundingClientRect().width ?? rangee.clientWidth) + 16;
      rangee.scrollBy({ left: Number(bouton.dataset.sens) * pas, behavior: "smooth" });
    });

    /*
     * À la souris et au pavé tactile, la rangée n'est pas un conteneur de
     * défilement natif (overflow caché) : la molette verticale ne s'y accroche
     * jamais, la page défile toujours. Seuls le glissement, les flèches et le
     * défilement franchement horizontal la déplacent. Au doigt, le défilement
     * natif (CSS) suffit.
     */
    const souris = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (souris) {
      rangee.classList.add("est-souris");
      let minuteur = 0;
      const caler = () => {
        const liste = cartes();
        const bord = rangee.getBoundingClientRect().left + (Number.parseFloat(getComputedStyle(rangee).paddingLeft) || 0);
        const proche = liste.reduce((meilleur, carte) =>
          Math.abs(carte.getBoundingClientRect().left - bord) < Math.abs(meilleur.getBoundingClientRect().left - bord) ? carte : meilleur
        );
        rangee.scrollBy({ left: proche.getBoundingClientRect().left - bord, behavior: "smooth" });
      };

      rangee.addEventListener(
        "wheel",
        (event) => {
          if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) {
            return;
          }
          event.preventDefault();
          rangee.scrollLeft += event.deltaX;
          window.clearTimeout(minuteur);
          minuteur = window.setTimeout(caler, 140);
        },
        { passive: false }
      );

      let depart = null;
      let tire = false;
      rangee.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) {
          return;
        }
        depart = { x: event.clientX, gauche: rangee.scrollLeft };
        tire = false;
      });
      window.addEventListener("pointermove", (event) => {
        if (!depart) {
          return;
        }
        const dx = event.clientX - depart.x;
        if (!tire && Math.abs(dx) > 6) {
          tire = true;
          rangee.classList.add("est-tire");
        }
        if (tire) {
          rangee.scrollLeft = depart.gauche - dx;
        }
      });
      const relacher = () => {
        if (!depart) {
          return;
        }
        depart = null;
        if (tire) {
          rangee.classList.remove("est-tire");
          caler();
          // Le relâchement ne doit pas ouvrir l'image sous la souris.
          rangee.dataset.apresGlisse = "1";
          window.setTimeout(() => delete rangee.dataset.apresGlisse, 60);
        }
        tire = false;
      };
      window.addEventListener("pointerup", relacher);
      window.addEventListener("pointercancel", relacher);
      rangee.addEventListener(
        "click",
        (event) => {
          if (rangee.dataset.apresGlisse) {
            event.preventDefault();
            event.stopPropagation();
          }
        },
        true
      );
      rangee.addEventListener("dragstart", (event) => event.preventDefault());
    }

    rangee.addEventListener("scroll", () => window.requestAnimationFrame(mettreAJour), { passive: true });
    window.addEventListener("resize", mettreAJour);
    mettreAJour();
  });
}
