
const score = parseInt(localStorage.getItem("score")) || 0;
const total = 2; 

const scoreBox = document.getElementById("scoreBox");


let message = "";
if(score === total){
  message = "🌟 Bravo ! Tu as réussi parfaitement ! Ton geste pour la planète est merveilleux ! 🌱";
} else if(score === total - 1){
  message = "👏 Bien joué ! Mais un petit effort pour devenir un vrai EcoHéros !";
} else {
  message = "😅 Ce n'est pas encore ça… Ne t’inquiète pas, tu peux toujours t'améliorer !";
}


scoreBox.innerHTML = `
  <div class="score">${score}/${total}</div>
  <div class="message">${message}</div>
`;


document.getElementById("prevBtn").onclick = () => {
  window.location.href = "../foret/jeu.html";
};

document.getElementById("nextBtn").onclick = () => {

  document.body.style.backgroundImage = "url('wedidit.png')";
  
  
  document.body.style.display = "flex";
  document.body.style.justifyContent = "center"; 
  document.body.style.alignItems = "flex-end";   
  document.body.style.height = "100vh";
  document.body.style.margin = "0";

  
  const container = document.getElementById("scoreContainer");
  container.innerHTML = `
    <div class="final-message">
      <h1>Merci d'avoir joué ! 🌟</h1>
      <div class="buttons">
        <button id="quitBtn">Quitter</button>
        <button id="backBtn">⬅️ Précédent</button>
      </div>
    </div>
  `;

 
  document.getElementById("quitBtn").onclick = () => {
    window.location.href = "../login/login.html";
  };
  document.getElementById("backBtn").onclick = () => {
    window.location.href = "../foret/foret.html";
  };
};


document.getElementById("mapBtn").onclick = () => {
  window.location.href = "../map/map.html";
};
