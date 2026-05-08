const card = document.getElementById("card");
const flower = document.getElementById("flower");
const btn = document.getElementById("btn");

let floating = true;
let direction = 1;
let position = 0;

function animateCard() {
  position += 0.03 * direction;

  if (position > 8) direction = -1;
  if (position < 0) direction = 1;

  card.style.transform = `translateY(${position}px)`;

  requestAnimationFrame(animateCard);
}

animateCard();

function animateFlower() {
  flower.style.transform = "rotate(0deg) scale(1)";
  let angle = 0;
  let growing = true;

  function spin() {
    angle += 0.6;
    flower.style.transform = `rotate(${angle}deg) scale(${growing ? 1.08 : 1})`;

    if (angle >= 360) angle = 0;
    requestAnimationFrame(spin);
  }

  spin();
}

animateFlower();

btn.addEventListener("click", () => {
  for (let i = 0; i < 12; i++) {
    createHeart();
  }

  btn.textContent = "Você é incrível, mãe!";
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤";
  document.body.appendChild(heart);

  const x = window.innerWidth / 2;
  const y = window.innerHeight / 2;

  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;

  let posY = y;
  let posX = x;
  let size = 1;
  let opacity = 1;

  const angle = Math.random() * Math.PI * 2;
  const speedX = Math.cos(angle) * (1 + Math.random() * 2);
  const speedY = Math.sin(angle) * (1 + Math.random() * 2) - 2;

  function floatHeart() {
    posX += speedX;
    posY += speedY;
    size -= 0.01;
    opacity -= 0.01;

    heart.style.transform = `translate(${posX - x}px, ${posY - y}px) scale(${Math.max(size, 0)})`;
    heart.style.opacity = opacity;

    if (opacity > 0) {
      requestAnimationFrame(floatHeart);
    } else {
      heart.remove();
    }
  }

  floatHeart();
}