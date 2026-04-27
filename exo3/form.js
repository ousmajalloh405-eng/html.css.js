function validerFormulaire() {
    // 1. Récupération des valeurs
    const nom = document.getElementById("nom").value;
    const age = document.getElementById("age").value;
    const pays = document.getElementById("pays").value;
    const comment = document.getElementById("comment").value;
    
    // Sexe (bouton radio)
    const sexe = document.querySelector('input[name="sexe"]:checked');
    
    // Loisirs (cases à cocher)
    const loisirs = document.querySelectorAll('input[name="loisir"]:checked');
    let listeLoisirs = [];
    loisirs.forEach((l) => listeLoisirs.push(l.value));

    // 2. Vérification des champs vides
    if (!nom || !age || !sexe || pays === "" || listeLoisirs.length === 0) {
        alert("Attention : Tous les champs sont obligatoires !");
        return; // On arrête tout si un champ manque
    }

    // 3. Affichage des données
    const affichage = `
        <h3>Données saisies :</h3>
        <p>Nom : ${nom}</p>
        <p>Âge : ${age}</p>
        <p>Sexe : ${sexe.value}</p>
        <p>Loisirs : ${listeLoisirs.join(", ")}</p>
        <p>Pays : ${pays}</p>
        <p>Commentaire : ${comment}</p>
    `;
    document.getElementById("resultat").innerHTML = affichage;
}