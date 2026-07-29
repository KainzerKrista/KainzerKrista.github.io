var character;
var cameraX = 0;
var cameraY = 0;

// Set Images


function startGame() {
    character = new component(30, 30, "red", 50, 200);
    gameArea.start();
}

var gameArea = {
    canvas: document.createElement("canvas"),
    start: function () {
        this.canvas.id = "canvas";
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGame, 20);

        // Character Controller
        window.addEventListener("keydown", function (e) {
            gameArea.keys = gameArea.keys || {};
            gameArea.keys[e.key] = true;
        });

        window.addEventListener("keyup", function (e) {
            gameArea.keys[e.key] = false;
        });
    },
    clear: function () {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
};

function component(width, height, color, x, y) {
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
    this.speedX = 0;
    this.speedY = 0;

    this.update = function () {
        const ctx = gameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x - cameraX, this.y - cameraY, this.width, this.height);
    };

    this.newPos = function () {
        this.x += this.speedX;
        this.y += this.speedY;
    };
}

function updateGame() {
    gameArea.clear();

    // Character Speed
    character.speedX = 0;
    character.speedY = 0;

    // Character Movement
    if (gameArea.keys && gameArea.keys["ArrowUp"]) {
        character.speedY = -2;
    }
    if (gameArea.keys && gameArea.keys["ArrowDown"]) {
        character.speedY = 2;
    }
    if (gameArea.keys && gameArea.keys["ArrowLeft"]) {
        character.speedX = -2;
    }
    if (gameArea.keys && gameArea.keys["ArrowRight"]) {
        character.speedX = 2;
    }

    character.newPos();

    // Set Camera to follow Character
    cameraX = character.x - 10; //TODO: Set this to middle of canvas
    cameraY = character.y - 10; //TODO: Set this to middle of canvas

    character.update();
}

window.onload = startGame();