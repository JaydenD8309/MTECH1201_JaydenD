//Midterm One Piece map
let imgL;
let imgWP;
let imgLG;
let imgD;
let imgA;
let imgJ;
let imgS;
let imgW7;
let imgSeaWater;
let imgMerryR;
let islandScenes = [];
let island = 0;
let boatX = 100;
let boatY = 400;
let traveling = false;
let gameState = "map";
let islandSceneFiles = [
  "PNGFolder/ReverseMIMG.png",
  "PNGFolder/WhiskyPeakIMG.png",
  "PNGFolder/Little_GardenIMG.png",
  "PNGFolder/DrumIslandIMG.png",
  "PNGFolder/AlabastaIMG.png",
  "PNGFolder/JayaIMG.png",
  "PNGFolder/SkypieaIMG.png",
  "PNGFolder/Water7IMG.png"
];
let islandStops = [
  { x: 100, y: 400 }, // Reverse Mountain
  { x: 285, y: 335 }, // Whisky Peak
  { x: 430, y: 350 }, // Little Garden
  { x: 495, y: 545 }, // Drum Island
  { x: 640, y: 350 }, // Arabasta
  { x: 725, y: 225 }, // Jaya
  { x: 825, y: 175 }, // Skypiea
  { x: 900, y: 450 }  // Water Seven
];

function preload(){
  imgL = loadImage("PNGFolder/ReverseMountain.png");
  imgWP = loadImage("PNGFolder/WhiskyPeak.png");
  imgLG = loadImage("PNGFolder/LittleGarden.png");
  imgD = loadImage("PNGFolder/DrumIsland.png");
  imgA = loadImage("PNGFolder/Arabasta.png");
  imgJ = loadImage("PNGFolder/Jaya.png");
  imgS = loadImage("PNGFolder/Skypiea.png");
  imgW7 = loadImage("PNGFolder/Water7.png");
  imgSeaWater = loadImage("PNGFolder/SeaW.png");
  imgMerryR = loadImage("PNGFolder/GoingMerry_NoBackgroundR.png");
  islandScenes = islandSceneFiles.map(file => loadImage(file));

}

function setup() {
  createCanvas(1000, 800);
}

//map-State0
function draw() {
  if (gameState === "islandScene") {
    background(0);
    image(islandScenes[island], 0, 0, width, height);
    return;
  }

  background(17, 128, 181);
  //sea water
  image(imgSeaWater, 0, 200, 1000, 400);

  //route between islands
  stroke(255, 220, 80);
  strokeWeight(3);
  for (let i = 0; i < islandStops.length - 1; i++) {
    line(
      islandStops[i].x,
      islandStops[i].y,
      islandStops[i + 1].x,
      islandStops[i + 1].y
    );
  }
  noStroke();

  //Laboon_Reverse mountain
  image(imgL, 0, 300, 200, 200);
  //whisky peak
  image(imgWP, 250, 300, 70, 70);
  //little garden
  image(imgLG, 400, 320, 60, 60);
  //drum island
  image(imgD, 450, 500, 90, 90);
  //arabasta
  image(imgA, 590, 300, 100, 100);
  //jaya skypiea
  image(imgJ, 700, 200, 50, 50);
  image(imgS, 750, 125, 150, 100);
  //Water Seven
  image(imgW7, 850, 400, 100, 100);

  //move the ship toward the selected island
  if (traveling) {
    let destination = islandStops[island];
    let dx = destination.x - boatX;
    let dy = destination.y - boatY;
    let distance = sqrt(dx * dx + dy * dy);
    let speed = 4;

    if (distance <= speed) {
      boatX = destination.x;
      boatY = destination.y;
      traveling = false;
    } else {
      boatX += (dx / distance) * speed;
      boatY += (dy / distance) * speed;
    }
  }

  image(imgMerryR, boatX - 35, boatY - 25, 70, 50);

}

function keyPressed() {
  if (gameState === "islandScene") {
    if (key.toLowerCase() === "e") {
      gameState = "map";
    }
    return false;
  }

  if (key.toLowerCase() === "e" && !traveling) {
    gameState = "islandScene";
    return false;
  }

  if (traveling) {
    return false;
  }

  if (keyCode === RIGHT_ARROW && island < islandStops.length - 1) {
    island++;
    traveling = true;
  } else if (keyCode === LEFT_ARROW && island > 0) {
    island--;
    traveling = true;
  }

  return false;
}
