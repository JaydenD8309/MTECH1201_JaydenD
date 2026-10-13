//Jayden D.
//Beacon in The Night
//This is a sketch of the night sky, with a lantern that will slowly burn out the more the user clicks it.
//This ties into the theme which I am picking this semester which will be centered around space
//and the sky, and what we see when we look into it.
//Press the mouse and the lantern will begin to dim, the more you press the dimer it will become.
//Also if you press and hold the mouse you might see some small stars in the back.

//shrinking light var
let shrinkA = 400;
let shrinkB = 375;
let shrinkC = 325;
let tinyA = 10;
let teenyA = 20;
let tinyB = 5;
let teenyB = 10;

//cloud var
cloud1A = 100;
let cloud1B = 150;
let cloud1C = 200;
let cloud2A = 270;
let cloud2B = 300;
let cloud2C = 350;

//stars appering in the "Sky"
let starX = 0;
let starY = 0;
let StarW = 2;
let StarH = 2;

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(0);
  //Light from lantern
  noStroke();
  fill(201, 101, 15);
  ellipse(150,450,shrinkA,shrinkA);
  fill(231, 135, 24);
  ellipse(150,450,shrinkB,shrinkB);
  fill(243, 161, 52);
  ellipse(170,450,shrinkC,shrinkC);

  stroke("Black");
  strokeWeight(1);


  //Lantern Post  
  fill ("brown");
  rect(50, 300, 50, 300);

  //lantern
  fill ("grey");
  triangle(120, 370, 220, 370, 170, 320);
  rect(120, 400, 100, 100);
  rect(120, 360, 100, 100);
  

  fill(246, 225, 154);
  triangle(120, 400, 220, 400, 170, 350);
  fill(253, 237, 176);
  rect(120, 370, 100, 100);

  //lantern Light
  line(170, 450, 170, 470);
  fill(252, 225, 116);
  ellipse(170, 450, tinyA, teenyA);
  fill(252, 142, 1);
  ellipse(170, 454, tinyB, teenyB);
  

  //Lantern Arm
  fill("Brown");
  rect (100,320,140,20);

  //mooon
   fill(71, 70, 77, 175);
  ellipse(500, 100, 150, 150);
  fill(255, 255, 200);
  ellipse(500, 100, 100, 100);
 

  //clouds covering the moon
  noStroke();
  fill(200, 200, 200, 150);
  ellipse(480, 90, 80, 50);
  ellipse(520, 110, 100, 60);
  ellipse(500, 130, 90, 55);

  //clouds in the sky
  fill(200, 200, 200, 150);
  ellipse(cloud1A, 100, 80, 50);
  ellipse(cloud1B, 120, 100, 60);
  ellipse(cloud1C, 90, 90, 55);

  ellipse(cloud2A, 70, 80, 50);
  ellipse(cloud2B, 50, 100, 60);
  ellipse(cloud2C, 90, 90, 55);


  //clouds moving
    cloud1A = cloud1A + 0.4;
    cloud1B = cloud1B + 0.4;
    cloud1C = cloud1C + 0.4;
    cloud2A = cloud2A - 0.2;
    cloud2B = cloud2B - 0.2;
    cloud2C = cloud2C - 0.2;

  //stars
  fill(255, 255, 255);
  if (mouseIsPressed && shrinkA < 385) {
    let starX = random(600);
    let starY = random(600);
    let StarW = random(2, 5);
    let StarH = random(2, 5);
    ellipse(starX, starY, StarW, StarH);
  }
  

}
  //light burning out
  function mousePressed() {
    //shrinking light 
    shrinkA = shrinkA - 10;
    shrinkB = shrinkB - 10;
    shrinkC = shrinkC - 10;
    tinyA = tinyA - 0.303;
    teenyA = teenyA - 0.60;
    tinyB = tinyB - 0.15;
    teenyB = teenyB - 0.303;

    //moonlight
    moonlight = moonlight + 1;
  }

