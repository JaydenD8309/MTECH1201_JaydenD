
// OTT GO! hit ditection var.
 const laneX= [100, 250, 400];
 const hitY = 400;
 const speed = 180;
 const travelMs = ((hitY - 100) / speed) * 1000;
 const missWindowMs = 300;
 const hitWindowMs = 300;
 const songCharts = {
  songHJ: [
    //very beginning riff
  {lane: 0, hitAt: 7500, holdMs: 0},
  {lane: 1, hitAt: 7700, holdMs: 0},
  {lane: 0, hitAt: 7900, holdMs: 0},
  {lane: 1, hitAt: 8100, holdMs: 0},
  {lane: 0, hitAt: 8300, holdMs: 0},
  {lane: 1, hitAt: 8500, holdMs: 0},
  {lane: 0, hitAt: 8700, holdMs: 0},
  {lane: 1, hitAt: 8900, holdMs: 0},
  {lane: 1, hitAt: 9200, holdMs: 0},
  {lane: 2, hitAt: 9400, holdMs: 0},
  {lane: 1, hitAt: 9600, holdMs: 0},
  {lane: 2, hitAt: 9800, holdMs: 0},
  {lane: 1, hitAt: 10000, holdMs: 0},
  {lane: 2, hitAt: 10200, holdMs: 0},
  {lane: 1, hitAt: 10400, holdMs: 0},
  {lane: 2, hitAt: 10600, holdMs: 0},
  {lane: 2, hitAt: 10950, holdMs: 0},
  {lane: 0, hitAt: 11150, holdMs: 0},
  {lane: 2, hitAt: 11350, holdMs: 0},
  {lane: 0, hitAt: 11550, holdMs: 0},
  {lane: 2, hitAt: 11750, holdMs: 0},
  {lane: 0, hitAt: 11950, holdMs: 0},
  {lane: 2, hitAt: 12150, holdMs: 0},
  {lane: 0, hitAt: 12350, holdMs: 0},
  {lane: 2, hitAt: 12550, holdMs: 0},
  {lane: 0, hitAt: 12750, holdMs: 0},
  {lane: 2, hitAt: 12950, holdMs: 0},
  {lane: 0, hitAt: 13150, holdMs: 0},
  {lane: 2, hitAt: 13350, holdMs: 0},
  {lane: 0, hitAt: 13550, holdMs: 0},
  {lane: 2, hitAt: 13750, holdMs: 0},
  {lane: 0, hitAt: 13950, holdMs: 0},
  //Start of the Chorus(hello hello juliet)
  {lane: 1, hitAt: 14700, holdMs: 0},
  {lane: 2, hitAt: 14900, holdMs: 350},
  {lane: 1, hitAt: 15400, holdMs: 0},
  {lane: 2, hitAt: 15600, holdMs: 350},
  {lane: 0, hitAt: 16400, holdMs: 350},
  {lane: 1, hitAt: 16700, holdMs: 350},
  {lane: 2, hitAt: 17000, holdMs: 1650},
  //Hello hello hel loooo
  {lane: 1, hitAt: 21700, holdMs: 0},
  {lane: 2, hitAt: 21900, holdMs: 350},
  {lane: 1, hitAt: 22500, holdMs: 0},
  {lane: 2, hitAt: 22700, holdMs: 350},
  {lane: 1, hitAt: 23300, holdMs: 350},
  {lane: 2, hitAt: 23800, holdMs: 2250},
  //chorus 2
  {lane: 1, hitAt: 28800, holdMs: 0},
  {lane: 2, hitAt: 29000, holdMs: 350},
  {lane: 1, hitAt: 29500, holdMs: 0},
  {lane: 2, hitAt: 29700, holdMs: 350},
  {lane: 0, hitAt: 30500, holdMs: 350},
  {lane: 1, hitAt: 30800, holdMs: 350},
  {lane: 2, hitAt: 31100, holdMs: 1650},
  //mini riff
  {lane: 0, hitAt: 32000, holdMs: 0},
  {lane: 1, hitAt: 32300, holdMs: 350},
  {lane: 0, hitAt: 32600, holdMs: 350},
  {lane: 1, hitAt: 32900, holdMs: 350},
  {lane:1, hitAt: 33200, holdMs: 0},
  {lane: 0, hitAt: 33400, holdMs: 350},
  {lane: 1, hitAt: 33700, holdMs: 350},
  {lane: 2, hitAt: 34000, holdMs: 350},
  //I know the things I shouldve said
  {lane: 0, hitAt: 35800, holdMs: 0},
  {lane: 1, hitAt: 36000, holdMs: 0},
  {lane: 0, hitAt: 36500, holdMs: 0},
  {lane: 1, hitAt: 36700, holdMs: 0},
  {lane: 0, hitAt: 37400, holdMs: 0},
  {lane: 1, hitAt: 37600, holdMs: 0},
  {lane: 2, hitAt: 37800, holdMs: 0},
  {lane: 2, hitAt: 38000, holdMs: 1650},
   {lane: 0, hitAt: 38900, holdMs: 0},
  {lane: 1, hitAt: 39200, holdMs: 350},
  {lane: 0, hitAt: 39500, holdMs: 350},
  {lane: 1, hitAt: 39800, holdMs: 350},
  {lane:1, hitAt: 40100, holdMs: 0},
  {lane: 0, hitAt: 40300, holdMs: 350},
  {lane: 1, hitAt: 40600, holdMs: 350},
  {lane: 2, hitAt: 40900, holdMs: 350},
  //chorus 3
  {lane: 1, hitAt: 42600, holdMs: 0},
  {lane: 2, hitAt: 42800, holdMs: 350},
  {lane: 1, hitAt: 43300, holdMs: 0},
  {lane: 2, hitAt: 43500, holdMs: 350},
  {lane: 0, hitAt: 44300, holdMs: 350},
  {lane: 1, hitAt: 44600, holdMs: 350},
  {lane: 2, hitAt: 44900, holdMs: 1650},
  //I know I know I know
  {lane: 0, hitAt: 49400, holdMs: 0},
  {lane: 1, hitAt: 49600, holdMs: 0},
  {lane: 0, hitAt: 50100, holdMs: 0},
  {lane: 1, hitAt: 50300, holdMs: 0},
  {lane: 0, hitAt: 51200, holdMs: 0},
  {lane: 1, hitAt: 51500, holdMs: 2500},
  //verse 1
  {lane: 0, hitAt: 56000, holdMs: 0},
  {lane: 1, hitAt: 56600, holdMs: 0},
  {lane: 2, hitAt: 56900, holdMs: 0},
  {lane: 1, hitAt: 57600, holdMs: 0},
  {lane: 2, hitAt: 57900, holdMs: 0},
  {lane: 0, hitAt: 59000, holdMs: 0},
  {lane: 2, hitAt: 59700, holdMs: 0},
  {lane: 1, hitAt: 61000, holdMs: 0},
  {lane: 0, hitAt: 61300, holdMs: 0},
  {lane: 1, hitAt: 63000, holdMs: 0},
  {lane: 0, hitAt: 63700, holdMs: 0},
  {lane: 1, hitAt: 64000, holdMs: 0},
  {lane: 1, hitAt: 64500, holdMs: 0},
  {lane: 2, hitAt: 64700, holdMs: 0},
  {lane: 1, hitAt: 66000, holdMs: 0},
  {lane: 2, hitAt: 66300, holdMs: 0},
  {lane: 1, hitAt: 67800, holdMs: 0},
  {lane: 0, hitAt: 68100, holdMs: 500},
  //we
  {lane: 0, hitAt: 70000, holdMs: 0},
  {lane: 1, hitAt: 70700, holdMs: 0},
  {lane: 2, hitAt: 71000, holdMs: 0},
  {lane: 2, hitAt: 71400, holdMs: 0},
  {lane: 1, hitAt: 71800, holdMs: 0},
  {lane: 0, hitAt: 73100, holdMs: 0},
  {lane: 1, hitAt: 73600, holdMs: 0},
  {lane: 1, hitAt: 74500, holdMs: 0},
  {lane: 0, hitAt: 74800, holdMs: 500},
  //till I lose it all, and then procede
  {lane: 1, hitAt: 76300, holdMs: 0},
  {lane: 1, hitAt: 77500, holdMs: 0},
  {lane: 2, hitAt: 77900, holdMs: 0},
  {lane: 1, hitAt: 78400, holdMs: 0},
  {lane: 0, hitAt: 78800, holdMs: 0},
  {lane: 0, hitAt: 80000, holdMs: 0},
  {lane: 1, hitAt: 80400, holdMs: 0},
  {lane: 0, hitAt: 81100, holdMs: 0},
  {lane: 1, hitAt: 81600, holdMs: 500},
  

  {lane: 1, hitAt: 100000, holdMs: 1000},
  {lane: 2, hitAt: 100000, holdMs: 500},
 ]
};
 let chart= songCharts.songHJ
 const laneKeys = [65, 83, 68];
 let songStartTime;
 let songTime = 0;
 let nextNote = 0;
 let activeNotes = [];
 let score=1;
 let gameState="menu";
 let HJ;
 
function preload(){
  HJ = loadSound("HJ.mp3");
}

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(40);

  if (gameState === "HelloJuliet") {
    HelloJuliet();
  } else {
    textSize(24);
    text("Click to start", 220, 300);
  }
}

function mousePressed() {
  if (gameState === "menu") {
    selectSong("songHJ");
    gameState = "HelloJuliet";
  }
}

function keyPressed(){
  const lane = laneKeys.indexOf(keyCode);
  if (lane === -1) return;

  const noteIndex = activeNotes.findIndex(note => note.lane === lane && !note.isBeingHeld &&  Math.abs(songTime - note.hitAt) <= hitWindowMs);
  if (noteIndex === -1) return;
  const note = activeNotes[noteIndex];
  if(note.holdMs === 0) {
    activeNotes.splice(noteIndex, 1);
    score++;
  } else {
    note.isBeingHeld = true;
  }
}

function selectSong(songName) {
  chart = songCharts[songName];
  nextNote = 0;
  activeNotes = [];
  score = 0;
  HJ.stop();
  HJ.play();
  songStartTime = millis();
}

//First Song: Hello Juliet by Clarion
function HelloJuliet() {
  songTime = millis() - songStartTime;


  // Hit markers
  fill(255, 100);
  rect(laneX[0], hitY, 50, 50);
  rect(laneX[1], hitY, 50, 50);
  rect(laneX[2], hitY, 50, 50);

  textSize(20);
  text("Score: " + score, 10, 30);
  text("Time: " + Math.floor(songTime / 1000), 10, 60);

  // Add each note when it is close enough to appear
  while (
    nextNote < chart.length &&
    chart[nextNote].hitAt - songTime <= travelMs
  ) {
    activeNotes.push({ ...chart[nextNote], isBeingHeld: false });
    nextNote++;
  }

  for (let i = activeNotes.length - 1; i >= 0; i--) {
    const note = activeNotes[i];
    const y = hitY - ((note.hitAt - songTime) / 1000) * speed;
    const height = note.holdMs > 0
      ? (note.holdMs / 1000) * speed
      : 50;

    fill("red");
    const drawY = note.holdMs > 0 ? y - height : y;
    rect(laneX[note.lane], drawY, 50, height);

    if (note.holdMs > 0 && note.isBeingHeld) {
      const holdEnd = note.hitAt + note.holdMs;

      if (!keyIsDown(laneKeys[note.lane]) && songTime < holdEnd) {
        print("MISS");
        activeNotes.splice(i, 1);
        continue;
      }

      if (songTime >= holdEnd) {
        score++;
        activeNotes.splice(i, 1);
        continue;
      }
    }

    if (songTime >= note.hitAt + note.holdMs + missWindowMs) {
      activeNotes.splice(i, 1);
    }
  }
}

//drums or some sort of symbol for the tiles.
//different speeds for songs/tiles.
//add more color/make more visually appealing.
//tile press reactivity.
