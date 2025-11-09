// Confetti setup
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];
const colors = ["#00c6ff", "#0072ff", "#26d0ce", "#1a2980", "#6dd5fa"];

function createConfetti() {
  for (let i = 0; i < 200; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 4 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach(p => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    ctx.restore();
  });
}

function updateConfetti() {
  confettiPieces.forEach(p => {
    p.y += p.speed;
    p.rotation += p.rotationSpeed;
    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
  });
}

function animate() {
  drawConfetti();
  updateConfetti();
  requestAnimationFrame(animate);
}

// Button event
document.getElementById("celebrate-btn").addEventListener("click", () => {
  const sound = document.getElementById("yay-sound");
  sound.play();
  createConfetti();
  animate();
  document.getElementById("celebrate-btn").innerText = "🎉 Let's Go! 🎉";
  document.getElementById("celebrate-btn").disabled = true;
});
