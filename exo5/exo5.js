// Variable qui retient l'état du thème
// false = clair   /   true = sombre
let estSombre = false;

function basculerTheme() {

  // ÉTAPE 1 — Inverser l'état
  // !false = true  /  !true = false
  estSombre = !estSombre;

  // ÉTAPE 2 — Récupérer la balise <html>
  const html = document.documentElement;

  // ÉTAPE 3 — Récupérer les éléments à modifier
  const icone = document.getElementById("icone");
  const titre = document.getElementById("titre");
  const btn   = document.getElementById("btn");

  if (estSombre) {

    // ── MODE SOMBRE ──
    html.setAttribute("data-theme", "sombre");
    icone.textContent = "🌙";
    titre.textContent = "Thème actuel : Sombre";
    btn.textContent   = "☀️ Passer en mode clair";

  } else {

    // ── MODE CLAIR ──
    html.setAttribute("data-theme", "clair");
    icone.textContent = "☀️";
    titre.textContent = "Thème actuel : Clair";
    btn.textContent   = "🌙 Passer en mode sombre";

  }
}