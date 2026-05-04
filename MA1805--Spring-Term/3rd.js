let playButton;
let video;

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(255);

    //  Play button
    playButton = createButton("Just press Play you won't get much");
    playButton.size(100, 50);
    playButton.position(width / 2 - 50, height / 2 - 50);
    playButton.mouseClicked(playVideo);

    //video
    video = createVideo("Normal Video.mp4");
    video.hide(); // //This SHOULD hide it i hope it does.
}

function draw() {
    background(0);
}

function playVideo() {
    // Hide button
    playButton.hide();

    // Resize video to fullscreen
    video.size(windowWidth, windowHeight);
    video.position(0, 0);

    video.show();
    video.play();
}