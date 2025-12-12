

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// startposition of the poop emoji
let x = 150;
let y = 150;

// Movement speed
const speed = 3;

// checks what keys are pressed
const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// Game Loop
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function update() {
  if (keys["ArrowUp"])    y -= speed;
  if (keys["ArrowDown"])  y += speed;
  if (keys["ArrowLeft"])  x -= speed;
  if (keys["ArrowRight"]) x += speed;

  // Keeps poop inside the canvas
  x = Math.max(0, Math.min(canvas.width - 40, x));
  y = Math.max(40, Math.min(canvas.height, y));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "40px Arial";
  ctx.fillText("💩", x, y);
}

// Start the animation
loop();

canvas.addEventListener("mousedown", (e) => {
  const rect = canvas.getBoundingClientRect();

  // Get click position inside canvas
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  // centers click on the emoji
  x = clickX - 30; //
  y = clickY - 0;
});