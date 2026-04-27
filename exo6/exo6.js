// ===== DONNÉES =====
// On charge les données depuis localStorage
// Si rien n'existe encore, on met un tableau vide []
let users  = JSON.parse(localStorage.getItem("users")  || "[]");
let taches = JSON.parse(localStorage.getItem("taches") || "[]");

// ===== SAUVEGARDE =====
// On appelle cette fonction après chaque modification
function save() {
  localStorage.setItem("users",  JSON.stringify(users));
  localStorage.setItem("taches", JSON.stringify(taches));
}

// ===== INITIALES =====
// Prend le nom "Fatou Diallo" → retourne "FD"
function initiales(nom) {
  return nom.trim()
            .split(" ")
            .map(p => p[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();
}

// ===== CHANGER DE VUE =====
function switchView(v) {
  // Cacher toutes les vues
  document.querySelectorAll(".view")
          .forEach(el => el.classList.remove("active"));

  // Afficher la vue choisie
  document.getElementById("view-" + v).classList.add("active");

  // Mettre à jour les boutons de navigation
  document.querySelectorAll(".nav-tabs button")
          .forEach((b, i) => {
            b.classList.toggle("active",
              (v === "taches" && i === 0) ||
              (v === "utilisateurs" && i === 1)
            );
          });
}

// ===========================
//    GESTION UTILISATEURS
// ===========================

// Ajouter un utilisateur
function ajouterUser() {
  const nom  = document.getElementById("u-nom").value.trim();
  const role = document.getElementById("u-role").value.trim();

  if (!nom) return alert("Le nom est requis !");

  // Créer l'utilisateur et l'ajouter au tableau
  users.push({
    id: Date.now(),  // id unique basé sur le temps
    nom,
    role,
    archive: false
  });

  save();
  renderUsers();
  renderSelect();

  // Vider les champs
  document.getElementById("u-nom").value  = "";
  document.getElementById("u-role").value = "";
}

// Archiver / désarchiver un utilisateur
function archiverUser(id) {
  const u = users.find(u => u.id === id);
  if (u) {
    u.archive = !u.archive;
    save();
    renderUsers();
  }
}

// Supprimer un utilisateur et ses tâches
function supprimerUser(id) {
  users  = users.filter(u => u.id !== id);
  taches = taches.filter(t => t.userId !== id);
  save();
  renderUsers();
  renderSelect();
  renderTaches();
}

// Afficher les tâches d'un utilisateur
function voirTachesUser(id) {
  const u       = users.find(u => u.id === id);
  const section = document.getElementById("user-tasks-section");
  const list    = document.getElementById("user-task-list");

  document.getElementById("user-tasks-title")
          .textContent = "Tâches de " + u.nom;

  section.style.display = "block";

  const tachesUser = taches.filter(t => t.userId === id);

  list.innerHTML = tachesUser.length === 0
    ? '<div class="empty">Aucune tâche affectée.</div>'
    : tachesUser.map(t => taskHTML(t, false)).join("");
}

// Afficher la liste des utilisateurs
function renderUsers() {
  const list = document.getElementById("user-list");

  if (users.length === 0) {
    list.innerHTML = '<div class="empty">Aucun utilisateur.</div>';
    return;
  }

  list.innerHTML = users.map(u => `
    <div class="user-card ${u.archive ? 'archived' : ''}">
      <div class="avatar">${initiales(u.nom)}</div>
      <div class="user-info">
        <div class="name">${u.nom}</div>
        <div class="role">${u.role || 'Pas de rôle'}</div>
      </div>
      <div class="user-actions">
        <button class="icon-btn"
                onclick="voirTachesUser(${u.id})">📋</button>
        <button class="icon-btn"
                onclick="archiverUser(${u.id})">
          ${u.archive ? '🔄' : '📦'}
        </button>
        <button class="icon-btn"
                onclick="supprimerUser(${u.id})">🗑️</button>
      </div>
    </div>
  `).join("");
}

// Remplir le select avec les utilisateurs actifs
function renderSelect() {
  const sel = document.getElementById("t-user");
  sel.innerHTML =
    '<option value="">Affecter à...</option>' +
    users
      .filter(u => !u.archive)
      .map(u => `<option value="${u.id}">${u.nom}</option>`)
      .join("");
}

// ===========================
//      GESTION TÂCHES
// ===========================

// Ajouter une tâche
function ajouterTache() {
  const titre  = document.getElementById("t-titre").value.trim();
  const userId = parseInt(document.getElementById("t-user").value) || null;

  if (!titre) return alert("Le titre est requis !");

  taches.push({
    id: Date.now(),
    titre,
    userId,
    terminee: false
  });

  save();
  renderTaches();
  document.getElementById("t-titre").value = "";
}

// Marquer une tâche comme terminée ou non
function toggleTache(id) {
  const t = taches.find(t => t.id === id);
  if (t) {
    t.terminee = !t.terminee;
    save();
    renderTaches();
  }
}

// Supprimer une tâche
function supprimerTache(id) {
  taches = taches.filter(t => t.id !== id);
  save();
  renderTaches();
}

// Générer le HTML d'une tâche
function taskHTML(t, withDel = true) {
  const u = users.find(u => u.id === t.userId);

  return `
    <div class="task-card ${t.terminee ? 'terminee' : ''}">
      <div class="check ${t.terminee ? 'ok' : ''}"
           onclick="toggleTache(${t.id})">
        ${t.terminee ? '✓' : ''}
      </div>
      <span class="task-titre">${t.titre}</span>
      ${u ? `<span class="badge">${u.nom}</span>` : ''}
      ${withDel
        ? `<button class="del-btn"
                   onclick="supprimerTache(${t.id})">🗑️</button>`
        : ''}
    </div>
  `;
}

// Afficher toutes les tâches + stats
function renderTaches() {
  const list = document.getElementById("task-list");

  // Mettre à jour les stats
  document.getElementById("s-total").textContent = taches.length;
  document.getElementById("s-ok").textContent    = taches.filter(t => t.terminee).length;
  document.getElementById("s-enc").textContent   = taches.filter(t => !t.terminee).length;

  // Afficher les tâches
  list.innerHTML = taches.length === 0
    ? '<div class="empty">Aucune tâche.</div>'
    : taches.map(t => taskHTML(t)).join("");
}

// ===== INITIALISATION =====
// Au chargement de la page, on affiche tout
renderUsers();
renderSelect();
renderTaches();