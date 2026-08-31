class Token_Entity {
    constructor (x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.sprite = new Image();

        this.isCollected = false;

        this.frameWidth = 96;
        this.frameHeight = 96;

        this.col = 0;
        this.row = 0;
    }

    draw() {
        if(this.isCollected === false) {
            // ctx.fillStyle = this.color;
            // ctx.fillRect(this.x, this.y, this.w, this.h);

            if (frame % 10 === 0) {
                this.col++;
            }

            if(this.col >= 5) {
                this.col = 0;
                this.row++
            }

            if(this.row >= 2) {
                this.row = 0;
            }
            
            let sx = this.col * this.frameWidth;
            let sy = this.row * this.frameHeight;

            ctx.drawImage(
                this.sprite, 
                sx, sy, this.frameWidth, this.frameHeight,
                this.x-(this.w/2), this.y-(this.h/2), this.frameWidth, this.frameHeight
            );


            this.sprite.src = 'assets/sprites/Chocolate-Coin-SpriteSheet.png';
        }
    }

    destroy() {
        this.isCollected = true;
    }
}