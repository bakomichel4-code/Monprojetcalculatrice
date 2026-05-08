const ecran = document.getElementById("ecran");
const boutons = document.querySelectorAll(".btn");
const message = document.getElementById("Message");

const themeToggle = document.getElementById("theme-toggie");
const iconMoon = document.querySelector(".icon-moon");
const iconSun = document.querySelector(".icon-sun");
const body = document.body;
const calculatrice = document.getElementById("dark");

// Ajouter valeur
function ajouter(valeur) {
  ecran.value += valeur;
}

// Effacer
function effacer() {
  ecran.value = "";
  message.textContent = "";
}

// Supprimer
function supprimer() {
  ecran.value = ecran.value.slice(0, -1);
}

// Calcul
function calculer() {
  try {
    if (ecran.value.trim() === "") {
      message.textContent = "Veuillez saisir une opération";
      return;
    }

    const resultat = eval(ecran.value);
    ecran.value = resultat;
    message.textContent = "";
  } catch {
    message.textContent = "Expression invalide";
  }
}

// Gestion des boutons
boutons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const valeur = btn.dataset.value;

    if (valeur === "AC") {
      effacer();
    } else if (valeur === "DEL") {
      supprimer();
    } else if (valeur === "=") {
      calculer();
    } else {
      ajouter(valeur);
    }
  });
});

// Mode sombre / clair
themeToggle.addEventListener("click", () => {
  iconMoon.classList.toggle("hidden");
  iconSun.classList.toggle("hidden");

  body.classList.toggle("dark");
  body.classList.toggle("light");

  calculatrice.classList.toggle("dark");
  calculatrice.classList.toggle("light");
});
