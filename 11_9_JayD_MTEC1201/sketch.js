// ripple effect
let ripples = [];
let rippletime = 0;

function setup() {
  createCanvas(300, 300);
  noFill();
  stroke(0, 0, 255);
  strokeWeight(2);
}

function draw() {
  background(220);

  for (let i = ripples.length - 1; i >= 0; i--) {
    let ripple = ripples[i];
    ripple.radius += ripple.speed;
    ripple.alpha -= 4;

    if (ripple.alpha <= 0) {
      ripples.splice(i, 1);
    } else {
      stroke(0, 0, 255, ripple.alpha);
      ellipse(ripple.x, ripple.y, ripple.radius * 2);
    }
  }

  //Random ripples
  if (millis() - rippletime > 500) {
    ripples.push({
      x: random(width),
      y: random(height),
      radius: 2,
      speed: 1,
      alpha: 255
    });
    rippletime = millis();
  }

}

function mousePressed() {
  ripples.push({
    x: mouseX,
    y: mouseY,
    radius: 5,
    speed: 3,
    alpha: 255
  });
}