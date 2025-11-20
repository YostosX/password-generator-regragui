// script.js
// Génère un mot de passe de 20 caractères contenant lettres, chiffres et spéciaux.
// La génération se fait uniquement au clic sur le bouton.

const passwordField = document.getElementById('passwordField');
const generateBtn = document.getElementById('generateBtn');

function getRandomInt(max) {
  // Utilise crypto si possible pour une meilleure entropie
  if (window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function shuffleArray(array) {
  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generatePassword() {
  const length = 20;

  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  const specials = '!@#$%^&*()-_=+[]{};:,.<>/?~';

  // S'assurer d'avoir au moins un caractère de chaque catégorie
  const required = [
    lower[getRandomInt(lower.length)],
    upper[getRandomInt(upper.length)],
    digits[getRandomInt(digits.length)],
    specials[getRandomInt(specials.length)]
  ];

  // Construire un pool complet pour compléter le mot de passe
  const allChars = lower + upper + digits + specials;

  const remainingCount = length - required.length;
  const result = required.slice(); // copie des obligatoires

  for (let i = 0; i < remainingCount; i++) {
    result.push(allChars[getRandomInt(allChars.length)]);
  }

  // Mélanger pour ne pas laisser les requis en début
  shuffleArray(result);

  return result.join('');
}

// Éviter la génération automatique : génération uniquement au clic
generateBtn.addEventListener('click', () => {
  const pwd = generatePassword();
  passwordField.value = pwd;
});
