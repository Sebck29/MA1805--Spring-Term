let words = ["WHY", "DID", "I", "LEAVE", "THIS", "SO", "LATE?!"];
let index = 0;

let nextButton;

function setup() {
  createCanvas(windowWidth, windowHeight); // full screen
  textAlign(CENTER, CENTER);
  textSize(64);
  fill(255);

  // The  button
  nextButton = createButton("Next");
  nextButton.position(20, 20);
  nextButton.mousePressed(nextWord);
}

function draw() {
  background(0);

 
  text(words[index], width / 2, height / 2);


}



function nextWord() {
  if (index < words.length - 1) {
    index++;
  }
}

/// Also allow to clicking anywhere
function mousePressed() {
  nextWord();
}


