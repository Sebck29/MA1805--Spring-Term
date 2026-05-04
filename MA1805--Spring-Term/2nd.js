let tileMap = [];
let tilesX = 10;
let tilesY = 10;
let tileSize = 50;


// I though I should use something from the lectures so I have made an attempt at some Tilemap art, 
// a smiley face I tried last time aswell
function setup() {
    createCanvas(500, 500);

    let tileID = 0
    for (let tileX = 0; tileX < tilesX; tileX++) {
        tileMap[tileX] = [];
        for (let tileY = 0; tileY < tilesY; tileY++) {
            tileMap[tileX][tileY] = new Tile(tileX, tileY, tileSize, tileID);
            tileID++;
        }
    }



    createSmileyface(); // the face
}

function draw() {
    background(0);

    for (let tileX = 0; tileX < tilesX; tileX++) {
        for (let tileY = 0; tileY < tilesY; tileY++) {
            tileMap[tileX][tileY].display();
        }
    }
}

function createSmileyface() {
    // Eyes
    tileMap[3][3].fillColor = "red";
    tileMap[6][3].fillColor = "red";

    //  The  Mouth
    tileMap[2][6].fillColor = "red";
    tileMap[3][7].fillColor = "red";
    tileMap[4][7].fillColor = "red";
    tileMap[5][7].fillColor = "red";
    tileMap[6][7].fillColor = "red";
    tileMap[7][6].fillColor = "red";
}




class Tile {
    constructor(tileX, tileY, tileSize, tileID) {
        this.tileX = tileX;
        this.tileY = tileY;
        this.xPos = tileX * tileSize;
        this.yPos = tileY * tileSize;
        this.tileSize = tileSize;
        this.tileID = tileID;

        this.fillColor = "white"; 
    } // All of the white tiles

    display() {
        stroke("white");
        fill(this.fillColor);
        rect(this.xPos, this.yPos, this.tileSize, this.tileSize);
    }
}