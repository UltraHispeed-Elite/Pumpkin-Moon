class Button {
    constructor (x, y, w, h, type) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.type = type;

        this.button = new Image();

        this.frameWidth = 390;
        this.frameHeight = 160;

        this.isHovered = false;
        this.isPressed = false;
    }

    draw() {
       ctx.drawImage(
            this.button, 
            0, 0, this.frameWidth, this.frameHeight,
            this.x-(this.w/2), this.y-(this.h/2), this.frameWidth, this.frameHeight
        );
        this.button.src = this.buttonType();
    }

    buttonType() {
        if(this.type = "start") {
            if(this.isHovered === true) {
                return 'assets/sprites/Play-Button(2).png';
            }else {
                return 'assets/sprites/Play-Button(1).png';
            }
        }
    }

    start_game() {
        if(this.type === "start") {
            if(this.isPressed === true) {
                gameState = 1;
                play();
            }
        }
    }
}