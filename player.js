class Character {
    constructor (x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.moving = {
            left: false,
            right: false,
            up: false,
            down: false
        };
        this.direction = "down";

        this.sprite = new Image();

        this.frameWidth = 100;
        this.frameHeight = 160;

        this.col = 2;
        this.row = 0;

        this.isAttacking = false;
        this.range = 200;
        this.isAttacked = false;
        this.health = 5;
    }

    draw() {
        if(this.health > 0) {
        if(this.isAttacking === true) {
            this.walk_cycle();
        }

        if(this.col >= 4) {
            this.col = 0;

            if(this.isAttacking === true) {
                this.row++
            }
        }

        if(this.row >= 2 && this.isAttacking === true) {
            this.row = 0;
            this.isAttacking = false;
        }

        let sx = this.col * this.frameWidth;
        let sy = this.row * this.frameHeight;

        ctx.drawImage(
            this.sprite, 
            sx, sy, this.frameWidth, this.frameHeight,
            this.x-(this.w/2), this.y-(this.h/2), this.frameWidth, this.frameHeight
        );

        this.sprite.src = this.facing();
    }
    }

    walk_cycle() {
        let speed = 10;

        if(this.isAttacking === true) {
            speed = 5;
        }

        if (frame % speed === 0) {
            this.col++
        }
    }

    facing() {
        if(this.direction === "down") {
            if(this.isAttacking === true) {
                return 'assets/sprites/MC-Swing-Down.png'
            }else {
                return 'assets/sprites/MC-WalkForward-SpriteSheet.png';
            }
        }else if(this.direction === "right") {
             if(this.isAttacking === true) {
                return 'assets/sprites/MC-Swing-Right.png'
            }else {
                return 'assets/sprites/MC-WalkRight-SpriteSheet.png';
            }
        }else if(this.direction === "up") {
             if(this.isAttacking === true) {
                return 'assets/sprites/MC-Swing-Up.png'
            }else {
                return 'assets/sprites/MC-WalkUp-SpriteSheet.png';
            }
        }else if(this.direction === "left") {
             if(this.isAttacking === true) {
                return 'assets/sprites/MC-Swing-Left.png'
            }else {
                return 'assets/sprites/MC-WalkLeft-SpriteSheet.png';
            }
        }
    }

    movement() {
        if(this.isAttacking === false) {
            if(keyDown('w')) {
                this.moving.up = true;
                this.moving.left = false;
                this.moving.down = false;
                this.moving.right = false;
            }else if(keyDown('a')) {
                this.moving.left = true;
                this.moving.up = false;
                this.moving.down = false;
                this.moving.right = false;
            }else if(keyDown('s')) {
                this.moving.down = true;
                this.moving.left = false;
                this.moving.up = false;
                this.moving.right = false;
            }else if(keyDown('d')) {
                this.moving.right = true;
                this.moving.left = false;
                this.moving.down = false;
                this.moving.up = false;
            }
            
            if(keyUp('w')) {
                this.moving.up = false;
            }else if(keyUp('a')) {
                this.moving.left = false;
            }else if(keyUp('s')) {
                this.moving.down = false;
            }else if(keyUp('d')) {
                this.moving.right = false;
            }

            if(this.moving.up === true) {
            this.y -= 5;
            this.walk_cycle();
            this.direction = "up";
            }else if(this.moving.left === true) {
                this.x -= 5;
                this.walk_cycle();
                this.direction = "left";
            }else if(this.moving.down === true) {
                this.y += 5;
                this.walk_cycle();
                this.direction = "down";
            }else if(this.moving.right === true) {
                this.x += 5;
                this.walk_cycle();
                this.direction = "right";
            }else {
                if(this.isAttacking === false) {
                    this.col = 0;
                }

                console.log(this.moving)
                this.x = this.x
                this.y = this.y;
            }
        }
    }

    combat() {
        if(keyUp('Enter')) {
            this.isAttacking = true;
        }
    }
}