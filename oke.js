document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("playBtn");
  const instrBtn = document.getElementById("instructionBtn");
  const modal = document.getElementById("instructionModal");
  const closeBtn = document.querySelector(".close");
  const home = document.getElementById("home");
  const game = document.getElementById("game");
  const gameArea = document.getElementById("gameArea");
  
  let score = 0;

  
  instrBtn.onclick = () => modal.style.display = "block";
  closeBtn.onclick = () => modal.style.display = "none";
  window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

 
  playBtn.onclick = () => {
    const user = document.getElementById("username").value;
    const gun = document.querySelector('input[name="gun"]:checked').value;
    const targetImg = document.querySelector('input[name="target"]:checked').value;

    if (!user) return alert("Masukkan namamu dulu!");

    home.classList.add("hidden");
    game.classList.remove("hidden");

    score = 0;
    document.getElementById("score").textContent = score;
    document.getElementById("selectedGun").src = gun;
    gameArea.innerHTML = ""; 

    spawnTarget(targetImg);
  };

  function spawnTarget(imgSrc) {
    const target = document.createElement("img");
    target.src = imgSrc;
    target.className = "target";

    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 250) + 50;
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;

    target.onclick = (e) => {
      score += 10;
      document.getElementById("score").textContent = score;

      
      const boom = document.createElement("img");
      boom.src = "boom.jpg";
      boom.className = "boom";
      boom.style.left = target.style.left;
      boom.style.top = target.style.top;
      gameArea.appendChild(boom);
      setTimeout(() => boom.remove(), 400);

      target.remove();
      spawnTarget(imgSrc);
    };
    gameArea.appendChild(target);
  }

  document.getElementById("quitBtn").onclick = () => {
    game.classList.add("hidden");
    home.classList.remove("hidden");
  };
});