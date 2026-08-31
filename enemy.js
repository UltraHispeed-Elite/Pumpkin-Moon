class Entity {
    constructor (x, y, w, h, type) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.type = type;

        this.health = randomNumber(3, 5);
        this.isAttacked = false;
        this.speed_variation = Math.random(0.5, 1);

        this.isAlive = true;

        this.sprite = new Image();

        this.frameWidth = 100;
        this.frameHeight = 160;

        this.col = 0;
        this.row = 0;
        this.range = 50;

        this.velX = 0;
        this.velY = 0;
    }

    draw() {
        // ctx.fillStyle = this.color;
        // ctx.fillRect(this.x, this.y, this.w, this.h);
        if(this.health === 0) {
            this.isAlive = false;
        }

        if(this.isAlive === true) {
            if (frame % 10 === 0) {
                this.col++;
            }

            if(this.type === "ghostie") {
                if(this.col >= 3) {
                    this.col = 0;
                    this.row++
                }

                if(this.row >= 2) {
                    this.row = 0;
                }
            }else if(this.type === "rat") {
                if(this.row != 1) {
                    if(this.col >= 4) {
                        this.col = 0;
                        this.row++
                    }
                }else {
                    if(this.col >= 3) {
                        this.col = 0;
                        this.row++;
                    }
                }

                if(this.row >= 2) {
                    this.row = 0;
                }
            }else if(this.type === "pumpkin"){
                this.row = 0;
                this.col = 0;
            }else if(this.type === "boss") {
                this.frameWidth = 200;
                this.frameHeight = 260;

                if(this.col >= 2) {
                    this.col = 0;
                    this.row++;
                }

                if(this.row >= 2) {
                    this.row = 0;
                }
            }
            
            let sx = this.col * this.frameWidth;
            let sy = this.row * this.frameHeight;

            ctx.drawImage(
                this.sprite, 
                sx, sy, this.frameWidth, this.frameHeight,
                this.x-(this.w/2), this.y-(this.h/2), this.frameWidth, this.frameHeight
            );

            if(this.isAttacked === true) {
                this.col = 0;
                this.row = 0;
                this.sprite.src = this.enemyType(this.type, "attacked");
            }else {
                this.sprite.src = this.enemyType(this.type, "normal");
            }
        }
    }

    moveTowards(target) {
        if(target.health > 0) {
            if(this.isAttacked === false) {
                let enemySpeed = 0;

                if(this.type === "ghostie") {
                    enemySpeed = 1;
                }else if(this.type === "rat") {
                    enemySpeed = 0.5;
                }else if(this.type === "pumpkin") {
                    enemySpeed = 0;
                }else if(this.type === "boss") {
                    enemySpeed = 2;
                }

                if(this.type != "pumpkin") {
                    enemySpeed += this.speed_variation;
                }

                if(target.x >= this.x) {
                    this.x += enemySpeed;
                    this.velX = 1;
                }else {
                    this.x -= enemySpeed;
                    this.velX = -1;
                }

                if(target.y >= this.y) {
                    this.y += enemySpeed;
                    this.velY = 1;
                }else {
                    this.y -= enemySpeed;
                    this.velY = -1;
                }
            }
        }
    }

    enemyType(type, animation) {
        if(type === "ghostie") {
            if(animation === "attacked") {
                return 'assets/sprites/Ghostie-OnHit.png';
            }else {
                return 'assets/sprites/Ghostie-Movement-Spritesheet.png';
            }
        }else if(type === "rat") {
            if(animation === "attacked") {
                return 'assets/sprites/Rat-OnHit.png';
            }else {
                return 'assets/sprites/Rat-Movement.png';
            }
        }else if(type === "pumpkin") {
            if(animation === "attacked") {
                return 'assets/sprites/Pumpkin-OnHit.png';
            }else {
                return 'assets/sprites/Punkin(1).png';
            }
        }else if(type === "boss") {
            if(animation === "attacked") {
                return 'assets/sprites/Boss-OnHit.png';
            }else {
                return 'assets/sprites/Boss-Walk.png';
            }
        }
    }
}