import { initFond } from "./fond.js";
import { initMenu } from "./menu.js";
import { initEntete } from "./entete.js";
import { initMelange } from "./melange.js";
import { initThemes } from "./themes.js";
import { initProcessus } from "./processus.js";
import { initOnglets } from "./onglets.js";
import { initRetournes } from "./retourne.js";
import { initComposeur } from "./composeur.js";
import { initVisionneuse } from "./visionneuse.js";
import { initRevele } from "./revele.js";
import { initVideos } from "./video.js";
import { initMusique } from "./musique.js";
import { initCarrousels } from "./carrousel.js";
import { initFrises } from "./frise.js";

/*
 * Adresses sans « .html » : GitHub Pages sert « flashs » comme « flashs.html ».
 * Arrivé par une ancienne adresse (flashs.html, index.html), la barre
 * d'adresse montre la forme courte, sans recharger la page.
 */
if (/\.html$/.test(window.location.pathname) && !/\/404\.html$/.test(window.location.pathname)) {
  const court = window.location.pathname.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  history.replaceState(history.state, "", court + window.location.search + window.location.hash);
}

/*
 * Une page ouverte depuis le menu s'ouvre en haut : le menu repasse par
 * l'historique avant de partir (js/couche.js), et certains navigateurs
 * rendaient alors la position de la page quittée.
 */
let arriverEnHaut = false;
try {
  arriverEnHaut = window.sessionStorage.getItem("arriver-en-haut") === "1";
  window.sessionStorage.removeItem("arriver-en-haut");
} catch {
  // Stockage refusé : la page s'ouvre comme le navigateur le décide.
}
if (arriverEnHaut && !window.location.hash) {
  history.scrollRestoration = "manual";
  const enHaut = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  enHaut();
  document.addEventListener("DOMContentLoaded", enHaut);
  window.addEventListener("pageshow", enHaut, { once: true });
  window.addEventListener("load", () => {
    enHaut();
    requestAnimationFrame(() => {
      enHaut();
      history.scrollRestoration = "auto";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMelange();
  initThemes();
  initProcessus();
  initOnglets();
  initRetournes();
  initComposeur();
  initFond();
  initMenu();
  initEntete();
  initVisionneuse();
  initRevele();
  initVideos();
  initMusique();
  initCarrousels();
  initFrises();
});
