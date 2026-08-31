var gameState = 0;
var frame = 0;
var framerate = 10

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const joystix = new FontFace('JoyStix', 'url(assets/fonts/joystix-monospace.otf)');

const background = new Image();

var mouse = {x: 0, y:0};
var mousePressed = false;

canvas.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

canvas.addEventListener("mousedown", () => {
    mousePressed = true;
    console.log(mousePressed, gameState);
})

canvas.addEventListener("mouseup", () => {
    mousePressed = false;
})

function randomNumber(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  // The maximum is inclusive and the minimum is inclusive
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1)) + minCeiled;
}


function createCanvas(w, h, source) {
    // ctx.fillStyle = color;
    // ctx.fillRect(0, 0, 1728, 972);
    ctx.drawImage(
        background,
        0,0, w,h,
        0,0, w,h
    );

    background.src = source;
}

function loadGameState(value) {
    switch (value) {
        case 0:
            //main menu
            mainMenuSetup();
            break;

        case 1:
            //game
            game_setup();
            break;
    }
}

function run_loop (value) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    switch (value) {
        case 0:
            //main menu
            createCanvas(1920, 1080, 'assets/sprites/(1)SplashScreenArt.png');
            mainMenuDraw();
            break;

        case 1:
            //game
            createCanvas(3072, 2400, "assets/sprites/1CrowDecoFixed.png");
            game_draw();
            break;
    }
}

async function play() {
    loadGameState(gameState);
    
    while(gameState >= 0) {
        await delay(framerate);
        frame++;
        run_loop(gameState);
    }
}

joystix.load().then(function(loadedFont) {
    // 3. Add the loaded font to the document registry so Canvas can access it
    document.fonts.add(loadedFont);
    
    console.log("Font loaded successfully! Launching game...");
    play(); // Initialize your game loop here
}).catch(function(error) {
    console.error("Failed to load font:", error);
});