const scenes = [
  { 
    character: "profilcharbon.png",
    backgroundBefore: "charbon.png",
    question: "Tu as besoin de charbon et de meuble venant des forets. <br>Tu fais quoi?",
    choices: [
      { label: "Prendre le nécessaire", result: `
        <h2>Voilà!!!</h2>
        <p>Même si nous avons besoin d'arbre pour les meubles et les charbons, on ne dois prendre toute la foret mais juste prendre le nécessaire.</p>
        <p> Si non, c'est la SECHERESSE.</p>
        <p> N'oublie pas de replanter des arbres </p>
      `, isGood: true },
      { label: "Prendre tous les arbres", result: `
        <h2>Mauvais choix</h2>
        <p>Si tu fait ça, les arbres vont disparaître et il n'y aura plus de plui.</p>
        <p>La secheresse va s'abattre sur nous et nous mourrons tous de soif</p>
        <p><strong>Fait attention la prochaine fois</strong></p>
        `, isGood: false }
    ],
    backgroundAfter: "secheresse.png"
  },
  {
    character: "aufeu.png",
    backgroundBefore: "feu.png",
    question: "Tu vois que la foret est en train de bruler.<br> tu fais quoi?",
    choices: [
      { label: "Ignorer le feu", result: `
        <h2>Ce n'est pas la bonne chose à faire</h2>
        <p> Bruler et ne pas protéger cause la dispariton des animaux et la perte de leur maison!</p>
        
        `, isGood: false },
      { label: "Appeler les adultes", result: `
        <h2>Bon reflexe!</h2>
        <p>Il faut étteindre le feu pour qu'il ne detruit pas la foret</p>
        `, isGood: true }
    ],
    backgroundAfter: "flame.png"
  },
  
];

let currentScene = 0;
let score = 0;
let sceneChoices = Array(scenes.length).fill(null); 

function loadScene(index) {
  const scene = scenes[index];

 
  document.body.style.backgroundImage = `url('${scene.backgroundBefore}')`;
  document.getElementById("characterImage").src = scene.character;

 
  document.getElementById("question").innerHTML = scene.question;

  
  const container = document.getElementById("choicesContainer");
  container.innerHTML = "";
  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.label;
    btn.onclick = () => choose(choice);
    container.appendChild(btn);
  });

  
  document.querySelector(".game-container").classList.remove("hidden");
  document.getElementById("resultSection").classList.add("hidden");

  
  const topPrev = document.getElementById("prevQuestionTop");
  topPrev.onclick = () => {
    if (currentScene === 0) {
      window.location.href = "../map/map.html"; 
    } else {
    
      if(sceneChoices[currentScene-1]) score -= 1;
      sceneChoices[currentScene-1] = null;
      currentScene--;
      loadScene(currentScene);
    }
  };
}

function choose(choice) {
  const scene = scenes[currentScene];

  
  if(sceneChoices[currentScene] !== null){
    if(sceneChoices[currentScene]) score -= 1;
  }

  
  sceneChoices[currentScene] = choice.isGood;
  if(choice.isGood) score += 1;

  
  localStorage.setItem("score", score);

  
  document.body.style.backgroundImage = `url('${scene.backgroundAfter}')`;

  const result = document.getElementById("resultMessage");
  result.innerHTML = `
    ${choice.result}
    <div class="result-buttons">
      <button id="prevScene">⬅️ Précédent</button>
      <button id="nextScene">Suivant ➡️</button>
    </div>
  `;

  document.querySelector(".game-container").classList.add("hidden");
  document.getElementById("resultSection").classList.remove("hidden");

  document.getElementById("nextScene").onclick = () => {
    currentScene++;
    if(currentScene < scenes.length){
      loadScene(currentScene);
    } else {
      window.location.href = "../point foret/point.html";
    }
  };

  
  document.getElementById("prevScene").onclick = () => {
    loadScene(currentScene);
  };
}

window.onload = () => {
  loadScene(currentScene);
};

