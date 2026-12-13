timer= 60
let img;
let BigMouse;
let Cords = [];
let score = 0;
let music;

//preloads music and images before the game starts
function preload() {
  music = loadSound('BMusic.mp3');
img = loadImage('Paw.png');
BigMouse = loadImage('BigMouse.png');

}

 async function setup() {
  createCanvas(windowWidth, windowHeight); 
  //always put width before height so it fits the window size.
  describe("A window height and width pixel yellow canvas.");

  //hides cursor and replaces it with paw png
  noCursor();
  imageMode(CENTER);
 
  SpawnMouse();

  //sets music volume
  music.setVolume(0.5);
}

function draw() {
  background(249,241,217);


  textSize(40);
  fill(103,82,67);
  //position of timer
  text(timer, windowWidth/2, 60);

  //position of where the score is placed in top right
  textAlign(RIGHT);
  textSize(40);
  fill(103,82,67);
  text("Score: " + score, windowWidth - 30, 60);
  textAlign(LEFT);

  //instructions for the game in top left
  textAlign(LEFT);
textSize(50);
fill(103,82,67);
text("Try and click as many Mice \nas you can before the time runs out!", 20, 40);

  //ses frame rate, makes timer go down every second and spawns a mouse every second
  frameRate(30);
  if(frameCount % 30 == 0 && timer >0) {
    timer--;

     //spawns mouse
    SpawnMouse();
    
    
  }
  //makes mouse move across the screen
    for (let i = 0; i < Cords.length; i ++) {
      image(BigMouse, Cords[i].x, Cords[i].y, 1000, 1000);
      Cords[i].x -= 15 + 60-timer;

    }
    image(img, mouseX, mouseY, 64, 64);

    //displays game over text and final score when timer reaches 0
    if (timer == 0) {
      textSize(100);
      fill(103,82,67);
      textAlign(CENTER);
      text("Game Over!", windowWidth/2, windowHeight/2);
      textSize(50);
      text("Final Score: " + score, windowWidth/2, windowHeight/2 + 100);
      noLoop();
    }
  }

  function SpawnMouse() {

    Cords.push(createVector(random(windowWidth, windowWidth + 2), random(0, windowHeight)));

  }  
//removes the mouse when it is clicked
function mousePressed() {

  //plays the music when mouse is clicked
  if (!music.isPlaying()) {
    music.play();
  }

  for (let i = Cords.length - 1; i >= 0; i--) {

    let d = dist(mouseX, mouseY, Cords[i].x, Cords[i].y);

    if (d < 500) {
      score++;
      Cords.splice(i, 1);
    }

  }
}
