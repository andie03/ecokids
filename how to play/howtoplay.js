
const params = new URLSearchParams(window.location.search);
const name = params.get("name") || "Ami(e)";
document.getElementById("nameDisplay").textContent = name;


const instructions = [
  "Observe la scène:\nRegarde ce qui se passe autour de toi 👀",
  "Choisis la bonne action!\nPour chaque situation, à toi de choisir ce qui aide la nature 🌿",
  "Chaque bon geste te fait gagner des ⭐ Points Nature!",
  "Si tu fais un mauvais choix, la planète devient triste 😢🌍",
  "Ton but:\nGarder la Terre propre, verte et heureuse 🌍"
];

const images = ["play.png", "play2.png", "play3.png", "terre.png", "play4.png"];


const positions = [
  { top: "10%", left: "60%", transform: "translate(0,0)", width: "38%" },  
  { top: "70%", left: "60%", transform: "translate(0,-50%)", width: "38%" },
  { top: "70%", left: "10%", transform: "translate(0,-50%)", width: "38%" },
  { top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "50%" },
  { top: "50%", left: "65%", transform: "translate(-50%,-50%)", width: "45%" } 
];


let index = 0;
const instructionText = document.getElementById("instructionText");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const secretText = document.getElementById("secretText");


function setBodyBackground(imgUrl) {
  document.body.style.setProperty('--bg', `url('${imgUrl}')`);
}


function updatePosition() {
  const box = document.querySelector(".instruction-box");
  box.style.top = positions[index].top;
  box.style.left = positions[index].left;
  box.style.transform = positions[index].transform;
  box.style.width = positions[index].width;
}


function updateInstruction() {
  instructionText.innerHTML = instructions[index].replace(/\n/g, "<br>");
  setBodyBackground(images[index]);
  updatePosition();

  prevBtn.classList.toggle("hidden", index === 0);
  nextBtn.textContent = index === instructions.length - 1 ? "J’y vais 🌱" : "D'accord";
  secretText.classList.toggle("hidden", index !== instructions.length - 1);
}


nextBtn.addEventListener("click", () => {
  if (index < instructions.length - 1) {
    index++;
    updateInstruction();
  } else {
    window.location.href = "../map/map.html";
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateInstruction();
  }
});


updateInstruction();

