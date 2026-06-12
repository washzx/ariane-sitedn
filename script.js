const button = document.getElementById("loveButton");
const surprise = document.getElementById("surprise");
const heart = document.getElementById("heart");
const heartsContainer = document.querySelector(".hearts-container");

button.addEventListener("click", () => {
  surprise.style.display = "block";
  criarExplosaoDeCoracoes();
});

heart.addEventListener("click", () => {
  heart.style.transform = "scale(1.5) rotate(15deg)";

  setTimeout(() => {
    heart.style.transform = "scale(1)";
  }, 300);

  criarExplosaoDeCoracoes();
});

function criarCoracao() {
  const coracao = document.createElement("div");
  coracao.classList.add("floating-heart");
  coracao.innerHTML = "❤️";

  coracao.style.left = Math.random() * 100 + "vw";
  coracao.style.fontSize = Math.random() * 20 + 18 + "px";

  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 6000);
}

function criarExplosaoDeCoracoes() {
  for (let i = 0; i < 20; i++) {
    setTimeout(criarCoracao, i * 100);
  }
}

setInterval(criarCoracao, 600);