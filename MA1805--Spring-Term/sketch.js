let ambience;

function preload() {
  // Loading the  sound
  ambience = loadSound("Space Ambience.mp3");
}

function setup() {
  createCanvas(1400, 1000, WEBGL);
  angleMode(DEGREES);
}

function draw() {
  background(0);
  orbitControl();

  // SPHERES 
  noStroke();
  fill(255);

  push();
  translate(-600, 0, 0); // left
  sphere(10);
  pop();

  push();
  translate(0, 0, 0); ///  centre
  sphere(10);
  pop();

  push();
  translate(600, 0, 0); // right
  sphere(10);
  pop();

  // LINE
  stroke(255);
  strokeWeight(3);
  line(-1000, 0, 0, 1000, 0, 0);
}

// Sound
function mousePressed() {
  if (!ambience.isPlaying()) {
    ambience.loop();
  }

  // Links to new html/.js pages in the spheres

  // left sphere
  if (dist(mouseX, mouseY, width/2 - 600, height/2) < 30) {
    window.location.href = "1st.html";
  }

  // center sphere
  if (dist(mouseX, mouseY, width/2, height/2) < 30) {
    window.location.href = "2nd.html";
  }

  // right sphere
  if (dist(mouseX, mouseY, width/2 + 600, height/2) < 30) {
    window.location.href = "3rd.html";
  }
}