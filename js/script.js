// =====================================================
// 1. MENU MOBILE (burger)
// =====================================================
const burger = document.getElementById("burger");
const mainNav = document.getElementById("main-nav");

burger.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

// Ferme le menu quand on clique sur un lien (mobile)
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

// =====================================================
// 2. ANNÉE DYNAMIQUE DANS LE FOOTER
// =====================================================
document.getElementById("year").textContent = new Date().getFullYear();

// =====================================================
// 3. VALIDATION DU FORMULAIRE DE CONTACT
// =====================================================
const form = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");

// Règles de validation pour chaque champ
const rules = {
  nom: (v) => v.trim().length >= 3 || "Le nom doit contenir au moins 3 caractères.",
  telephone: (v) => /^[0-9+ ]{8,15}$/.test(v.trim()) || "Numéro de téléphone invalide.",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Adresse email invalide.",
  message: (v) => v.trim().length >= 10 || "Le message doit contenir au moins 10 caractères.",
};

function validateField(input) {
  const rule = rules[input.name];
  if (!rule) return true;

  const result = rule(input.value);
  const group = input.closest(".form-group");
  const errorSpan = document.getElementById("err-" + input.name);

  if (result === true) {
    group.classList.remove("invalid");
    errorSpan.textContent = "";
    return true;
  } else {
    group.classList.add("invalid");
    errorSpan.textContent = result;
    return false;
  }
}

// Validation en direct pendant la saisie
Object.keys(rules).forEach((name) => {
  const input = form.elements[name];
  input.addEventListener("input", () => validateField(input));
});

// Validation à la soumission
form.addEventListener("submit", (e) => {
  e.preventDefault(); // empêche l'envoi réel (pas de back-end ici)

  let isValid = true;
  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    if (!validateField(input)) isValid = false;
  });

  if (isValid) {
    // Dans un vrai projet : on enverrait les données avec fetch() vers un script PHP.
    // Ici, on simule un envoi réussi.
    successMsg.textContent = "✅ Merci ! Votre message a bien été envoyé, nous vous recontacterons rapidement.";
    form.reset();

    setTimeout(() => { successMsg.textContent = ""; }, 5000);
  } else {
    successMsg.textContent = "";
  }
});
