var screen = 0;
var score = 0;

var truck;
var bg;

let serviceIcons = [];
let icon;

function preload() {
  truck = loadImage('truck.png');
  bg = loadImage('bg.jpg');

  // Load 23 service icons
  for (let i = 1; i <= 23; i++) {
    serviceIcons.push(loadImage('data' + i + '.png'));
  }
}

function setup() {
  createCanvas(600, 401);

  icon = new ServiceIcon();
}

function draw() {
  if (screen == 0) {
    startScreen();
  } else if (screen == 1) {
    gameOn();
  } else if (screen == 2) {
    endScreen();
  }
}

// -------------------- SCREENS --------------------

function startScreen() {
  imageMode(CORNER);
  background(0);
  image(bg, 0, 0, 600, 401);

  fill(0);
  textAlign(CENTER);
  textSize(35);
  text('Lost? Find Our Service Icons!', width / 2, height / 2);
  textSize(25);
  text('click to start', width / 2, height / 2 + 50);

  reset();
}

function gameOn() {
  imageMode(CENTER);
  image(bg, width / 2, height / 2, 600, 401);

  textSize(15);
  fill(0);
  text("score = " + score, 50, 20);

  image(truck, mouseX, height - 50, 100.5, 64.5);

  icon.update();
  icon.display();
  icon.checkCollision();
}

// -------------------- ICON CLASS --------------------

class ServiceIcon {
  constructor() {
    this.reset();
    this.y = random(-200, 0);
  }

  update() {
    this.y += this.speed;

    // MISS CONDITION → GAME OVER
    if (this.y > height) {
      screen = 2;
    }
  }

  reset() {
  this.x = random(20, width - 20);
  this.y = random(-200, -50);
  this.icon = random(serviceIcons);

  // smoother difficulty ramp
  this.speed = 2 + (score * 0.5)
}

  display() {
    image(this.icon, this.x, this.y, 60, 60);
  }

  checkCollision() {
    if (
      this.y > height - 80 &&
      this.x > mouseX - 35 &&
      this.x < mouseX + 35
    ) {
      score += 1;
      this.reset();
    }
  }
}

// -------------------- END SCREEN --------------------

function endScreen() {
  imageMode(CORNER);
  background(0, 39, 80);

  textAlign(CENTER);
  textSize(25);
  fill(255);

  text('GAME OVER', width / 2, height / 2 - 25);
  text("SCORE = " + score, width / 2, height / 2 + 30);
  text('click to play again', width / 2, height / 2 + 60);
}

// -------------------- CONTROLS --------------------

function reset() {
  score = 0;
  icon = new ServiceIcon();
}

function mousePressed() {
  if (screen == 0) {
    screen = 1;
  } else if (screen == 2) {
    reset();
    icon = new ServiceIcon(); // IMPORTANT FIX
    screen = 1;
  }
}