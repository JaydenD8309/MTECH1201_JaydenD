
//image variables
let img;
let state=0;
let img2;
//cloud variables
let cloud1x = 100;
let cloud1y = 500;
let cloud2x = 200;
let cloud2y = 450;
let cloud3x = 300;
let cloud3y = 500;

function preload() {
  img = loadImage('GoingMerry_NoBackground.png');
  img2 = loadImage('pic2.png');
}

function setup() {
  createCanvas(600, 600);
}

function cloud(x, y, size) {
  noStroke();
  fill(255);
  ellipse(x, y, size, size);
  ellipse(x + size * 0.5, y - size * 0.2, size * 0.8, size * 0.8);
  ellipse(x - size * 0.5, y - size * 0.2, size * 0.8, size * 0.8);
}

function draw() {
  background(137, 207, 240);

  //sea cloud 
  fill(224, 246, 255);
  ellipse(200, 550, 450, 400);

  //tiny static clouds
  cloud(400, 100, 30);
  cloud(200, 150, 40);
  cloud(500, 120, 35);

  //clouds moving
  cloud1x += 0.1;
  cloud1y -= 0.25;
  cloud2x -= 0.1;
  cloud2y -= 0.5;
  cloud3x += 0.1;
  cloud3y -= 0.3;
  cloud(cloud1x, cloud1y, 50);
  cloud(cloud2x, cloud2y, 60);
  cloud(cloud3x, cloud3y, 40);
  //cloud 1
  if ( cloud1y < -30) {
    cloud1y = 500;
    cloud1x = 100;
  }
  //cloud 2
  if ( cloud2y < -30) {
    cloud2y = 500;
    cloud2x = 200;
  }
  //cloud 3
  if ( cloud3y < -30) {
    cloud3y = 500;
    cloud3x = 300;
  }

  //strawhats ship
  image(img, 200, 300, 150, 150);

   // sun
  fill(255, 255, 0);
  ellipse(500, 240, 100, 100);
  
  cloud(500, 300, 90);

  if (state == 1){
    image(img2, 0, 0, 600,600);
  }


}

function mousePressed() {
  if (mouseY > 300 && mouseY < 450 && mouseX >200 && mouseX < 350){ 
  state = 1;
  }
}


