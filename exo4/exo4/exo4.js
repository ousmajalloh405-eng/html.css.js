const input = document.getElementById("monInput");
const btn = document.getElementById("btnAjouter");
const liste = document.getElementById("maListe");

btn.addEventListener("click", () => {
    if (input.value !== "") {
        const li = document.createElement("li");
        li.textContent = input.value;
        liste.appendChild(li);
        input.value = "";
    }
});