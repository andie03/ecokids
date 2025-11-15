const scenes = [
  { 
    character: "biscuit.png",
    backgroundBefore: "dechet.png",
    question: "Tu viens de finir ton paquet de biscuits.<br> La poubelle est encore loin. <br>Tu fais quoi avec l'embalage?",
    choices: [
      { label: "Jeter par terre", result: `
        <h2>Oups… 😢</h2>
        <p>Jeter les emballages par terre :</p>
        <ul>
          <li>donne envie aux autres de faire pareil,</li>
          <li>remplit la rue de déchets,</li>
          <li>et peut bloquer les canaux d’eau.</li>
        </ul>
        <p>Mais bonne nouvelle : la prochaine fois, tu peux choisir de protéger la nature ! 🌍✨</p>
      `, isGood: false },
      { label: "Mettre à la poubelle", result: `
        <h2>Super choix ! 🌱</h2>
        <p>Mettre ton déchet dans la poubelle, c’est aider les animaux, les plantes et ta ville.</p>
        <p>Chaque petit geste compte… et le tien fait une grande différence !</p>
      `, isGood: true }
    ],
    backgroundAfter: "resultatdechet.png"
  },
  {
    character: "pipi.png",
    backgroundBefore: "toilettes.png",
    question: "Tu as très envie de faire pipi.<br>Tu es sur la route.<br>Tu fais quoi?",
    choices: [
      { label: "Faire pipi sur le mur", result: `
        <h2>Oups… 😕</h2>
        <p>Faire pipi dans la rue pollue et n’est pas respectueux.</p>
      `, isGood: false },
      { label: "Chercher des toilettes", result: `
        <h2>Bien joué ! 🚽</h2>
        <p>Tu as choisi de te retenir un peu et de trouver des toilettes.</p>
      `, isGood: true }
    ],
    backgroundAfter: "beurk.png"
  },
  { 
    character: "eau.png",
    backgroundBefore: "evacuation.png",
    question: "Tu as un seau plein d'eau sale et de déchet.<br>Tu fais quoi ?",
    choices: [
      { label: "Jeter dans la cour", result: `
        <h2>D'accord</h2>
        <p>Jeter de l'eau sale pollue rivières et mer.</p>
      `, isGood: true },
      { label: "Jeter dans la dalle", result: `
        <h2>Attention !</h2>
        <p>Jeter de l'eau sale pollue rivières et mer.</p>
      `, isGood: false }
    ],
    backgroundAfter: "merpollue.png"
  },
];

let currentScene = 0;
let score = 0;
let sceneChoices = Array(scenes.length).fill(null); // mémoriser choix précédents

function loadScene(index) {
  const scene = scenes[index];

  // Changer background et personnage
  document.body.style.backgroundImage = `url('${scene.backgroundBefore}')`;
  document.getElementById("characterImage").src = scene.character;

  // Afficher question
  document.getElementById("question").innerHTML = scene.question;

  // Afficher choix
  const container = document.getElementById("choicesContainer");
  container.innerHTML = "";
  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.label;
    btn.onclick = () => choose(choice);
    container.appendChild(btn);
  });

  // Afficher scène de jeu, cacher résultat
  document.querySelector(".game-container").classList.remove("hidden");
  document.getElementById("resultSection").classList.add("hidden");

  // Bouton précédent en haut
  const topPrev = document.getElementById("prevQuestionTop");
  topPrev.onclick = () => {
    if (currentScene === 0) {
      window.location.href = "../map/map.html"; // première scène → map
    } else {
      // Si on revient en arrière, retirer le point du choix précédent
      if(sceneChoices[currentScene-1]) score -= 1;
      sceneChoices[currentScene-1] = null;
      currentScene--;
      loadScene(currentScene);
    }
  };
}

function choose(choice) {
  const scene = scenes[currentScene];

  // Retirer ancien point si déjà choisi
  if(sceneChoices[currentScene] !== null){
    if(sceneChoices[currentScene]) score -= 1;
  }

  // Mémoriser choix
  sceneChoices[currentScene] = choice.isGood;
  if(choice.isGood) score += 1;

  // Enregistrer score dans localStorage
  localStorage.setItem("score", score);

  // Changer background après choix
  document.body.style.backgroundImage = `url('${scene.backgroundAfter}')`;

  // Afficher résultat
  const result = document.getElementById("resultMessage");
  result.innerHTML = `
    ${choice.result}
    <div class="result-buttons">
      <button id="prevScene">⬅️ Précédent</button>
      <button id="nextScene">Suivant ➡️</button>
    </div>
  `;

  // Cacher scène initiale
  document.querySelector(".game-container").classList.add("hidden");
  document.getElementById("resultSection").classList.remove("hidden");

  // Bouton suivant
  document.getElementById("nextScene").onclick = () => {
    currentScene++;
    if(currentScene < scenes.length){
      loadScene(currentScene);
    } else {
      window.location.href = "../point ville/point.html";
    }
  };

  // Bouton précédent dans résultat → revenir à question
  document.getElementById("prevScene").onclick = () => {
    loadScene(currentScene);
  };
}

window.onload = () => {
  loadScene(currentScene);
};
