const score = parseInt(localStorage.getItem("score")) || 0;
const total = 3; 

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
  window.location.href = "../ville/jeu.html";
};
document.getElementById("nextBtn").onclick = () => {
  window.location.href = "../foret/jeu.html";
};
document.getElementById("mapBtn").onclick = () => {
  window.location.href = "../map/map.html";
};
