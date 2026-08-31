var showCutscene = true;
var inShop = true;
var inConversation = true;
var gameWin = false;
var bossDead = false;

var sold;

var cutscene;

var player;

var random_coins;
var collected_coins;

var test_enemy;
var test_enemy2;
var test_enemy3;

var coin_count;

var enemies;

var waves;
var wave_started;

var items;
var rack;

var shopkeep;
var dialogue_box;

var set_text;

var dying_corpse;
var dying_col = 0;
var dying_row = 0;

const health_bar = new Image();

function game_setup() {
    player = new Character(1152, 864, 100, 160);

    coin_count = 0;
    collected_coins = 0;
    waves = 0;
    set_text = 1;
    wave_started = false;
    sold = false;

    cutscene = new Image();

    shopkeep = new Image();
    dialogue_box = new Image();
    rack = new Image()

    items = [
        {
            isSold: false,
            level: 1,
            img: new Image()
        },
        {
            isSold: false,
            level: 1,
            img: new Image()
        }
    ];

    random_coins = [];
    enemies = [];

    dying_corpse = new Image();


    // test_enemy = new Entity(400, 400, 100, 160, "pumpkin");
    // test_enemy2 = new Entity(400, 400, 100, 160, "rat");
    // test_enemy3 = new Entity(400, 400, 100, 160, "ghostie");

    music.play();

}

function game_draw() {
    if(showCutscene === false) {
        if(inShop === false) {
            if(bossDead === false) {
                if(inConversation === false) {
                    player.movement();
                    player.combat();
                }else {
                    ctx.drawImage(dialogue_box, canvas.width/4, 1300);
                    ctx.drawImage(shopkeep, 
                        0, 0, 192, 192,
                        100, 1300, 384, 384);
                    dialogue_box.src = 'assets/sprites/Textbox.png';
                    shopkeep.src = 'assets/sprites/WeaponShopKeeper.png'

                    ctx.font = "48px JoyStix"; 
                    ctx.fillStyle = "#000000";
                    ctx.textAlign = "center";
                
                    ctx.fillText(dialogue(set_text), (canvas.width/4)*2.25, 1400);

                    if(keyUp(" ")) {
                        menu_pause.currentTime = 0;
                        menu_pause.play();
                        set_text++;
                    }
                }
                
                startWave();

                ctx.font = "48px JoyStix"; 
                ctx.fillStyle = "#FFFFFF";
                ctx.textAlign = "center";

                ctx.fillText("Coins: "+coin_count, canvas.width / 10, 100);


                if(random_coins.length >= 1) {
                    for(let i = 0; i < random_coins.length; i++) {
                        random_coins[i].draw();
                    }
                } 

                for(let i = 0; i < random_coins.length; i++) {
                    coin_collection(random_coins[i], player);
                }

                for(let i = 0; i < enemies.length; i++) {
                    takeDamage(player, enemies[i]);
                    takePlayerDamage(enemies[i], player);

                    enemies[i].moveTowards(player);
                    enemies[i].draw();
                }

                drawBar();
                player.draw();

                if(player.health === 0) {
                    showCutscene = true;
                }

                if(waves < 3) {
                    if(collected_coins === 3*(1+waves)) {
                        inShop = true;
                        inConversation = true;
                    }
                }else {
                    if(enemies[0].health === 0) {
                        bossDead = true;
                    }
                }
            }else {
                show_over = false;
                if(frame % 5 === 0) {
                    dying_col++;

                    if(dying_col >= 6) {
                        dying_col = 0;
                        dying_row++
                    }

                    if(dying_row >= 3) {
                        dying_row = 0;
                        show_over = true;
                    }
                }

                let sx = dying_row * 200;
                let sy = dying_col * 260;

                ctx.drawImage(
                    dying_corpse, 
                    sx, sy, 200, 260,
                    enemies[0].x-(enemies[0].w/2), enemies[0].y-(enemies[0].h/2), 200, 260
                );

                dying_corpse.src = 'assets/sprites/Boss-Death.png';

                if(show_over === true) {
                    gameWin = true;
                    showCutscene = true;
                }
            }
        }else {
            ctx.fillStyle = "black";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.drawImage(rack, canvas.width/4, canvas.height/4);
            ctx.drawImage(items[0].img, canvas.width/3, canvas.height/3);
            ctx.drawImage(items[1].img, canvas.width/1.5, canvas.height/3);
            ctx.drawImage(shopkeep, 
                0, 0, 192, 192,
                100, 1300, 384, 384);

            rack.src = 'assets/sprites/ShopBacking.png';

            if(sold === false || items[0].level <= 3) {
                if(items[0].level > 2) {
                    items[0].img.src = "assets/sprites/SwordHay.png";
                }else if(items[0].level > 1) {
                    items[0].img.src = "assets/sprites/SwordMetal.png";
                } else {
                    items[0].img.src = 'assets/sprites/SwordWood.png'
                }
            }else {
                    items[0].img.src = "assets/sprites/SwordHay.png";
            }
           
            if(sold === false || items[1].level <= 3) {
                if(items[1].level > 2) {
                    items[1].img.src = "assets/sprites/ArmorPumpkin.png";
                }else if(items[1].level > 1) {
                    items[1].img.src = "assets/sprites/Armor-Metal.png";
                }else {
                    items[1].img.src = 'assets/sprites/ArmorWood.png';
                }
            }else {
                    items[1].img.src = "assets/sprites/ArmorPumpkin.png";
            }

            shopkeep.src = 'assets/sprites/WeaponShopKeeper.png';

            ctx.font = "48px JoyStix"; 
            ctx.fillStyle = "#000000";
            ctx.textAlign = "center";
            
            ctx.fillText("3 Coins", canvas.width/2.5, canvas.height/1.75);
            ctx.fillText ("3 Coins", canvas.width/1.40, canvas.height/1.75);

            if(inConversation === true) {
                ctx.drawImage(dialogue_box, canvas.width/4, 1300);
                dialogue_box.src = 'assets/sprites/Textbox.png';

                ctx.font = "48px JoyStix";    
                ctx.fillStyle = "#000000";
                ctx.textAlign = "center";
            
                ctx.fillText(dialogue(set_text), (canvas.width/4)*2.25, 1400);

                if(keyUp(" ")) {
                    menu_pause.currentTime = 0;
                    menu_pause.play();
                    set_text++;
                }
            }else {
                if(mouse.x >= (canvas.width/3) && mouse.x <= (canvas.width/3)+200 && mouse.y >= (canvas.height/3) && mouse.y <= (canvas.height/3)+340) {
                    ctx.strokeStyle = "orange";
                    ctx.lineWidth = 2;
                    ctx.strokeRect(canvas.width/3, canvas.height/3, 200, 340);
                    
                    if(mousePressed === true){
                        pickItem(0);
                        sold = true;
                    }
                }

                if(mouse.x >= (canvas.width/1.5) && mouse.x <= (canvas.width/1.5)+200 && mouse.y >= (canvas.height/3) && mouse.y <= (canvas.height/3)+340) {
                    ctx.strokeStyle = "orange";
                    ctx.lineWidth = 2;
                    ctx.strokeRect(canvas.width/1.5, canvas.height/3, 200, 340);
                    
                    if(mousePressed === true){
                        pickItem(1);
                        sold = true;
                    }
                }

                ctx.font = "48px JoyStix";    
                ctx.fillStyle = "#ffffff";
                ctx.textAlign = "center";
            
                ctx.fillText("Continue Game", canvas.width/2, canvas.height/1.5);

                if(mouse.x >= (canvas.width/2)-312 && mouse.x <= (canvas.width/2)+312 && mouse.y >= (canvas.height/1.5)-72 && mouse.y <= (canvas.height/1.5)+32) {
                    ctx.strokeStyle = "orange";
                    ctx.lineWidth = 2;
                    ctx.strokeRect((canvas.width/2)-312, (canvas.height/1.5)-32, 624, 48);

                    if(mousePressed === true) {
                        checkWave();
                        set_text++;
                        inShop = false;
                        sold = false;
                        player.x = 1152;
                        player.y = 864;
                        player.moving.left = false;
                        player.moving.right = false;
                        player.moving.up = false;
                        player.moving.down = false;
                    }
                }
            }
        }
    }else {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(cutscene, 216, 247);

        if(gameWin === true) {
            cutscene.src = "assets/sprites/(3)WinScreen.png";
        }else if(player.health === 0){
            cutscene.src = "assets/sprites/(2)LossScreen.png";
        }else {
        cutscene.src = 'assets/sprites/(2.5)Intro-Comic.png';
        }

        ctx.font = "48px JoyStix"; 
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";

        ctx.fillText("Press Space to Continue...", canvas.width / 2, 1500);

        if(keyUp(' ')) {
            if(gameWin === true || player.health === 0) {
                window.location.reload();
            }else {
                showCutscene = false;
            }
        }
    }
}

function takeDamage(attacker, attacked) {
    if(attacker.isAttacking === true) {
        if(attacked.x >= attacker.x-attacker.range && attacked.x <= attacker.x+attacker.range && attacked.y >= attacker.y-attacker.range && attacked.y <= attacker.y+attacker.range) {
            if(attacked.isAttacked === false) {
                attacked.isAttacked = true;
                attack.play();
                attacked.health -= 1;
                attacked.x -= 75*attacked.velX;
                attacked.y -= 75*attacked.velX;

                if(attacked.health === 0) {
                    random_coins.push(new Token_Entity(attacked.x, attacked.y, 96, 96));
                }
            }
        }
    }else {
        attacked.isAttacked = false;
    }
}

function takePlayerDamage(attacker, attacked) {
    if(attacker.health > 0) {
        if(attacked.x >= attacker.x-attacker.range && attacked.x <= attacker.x+attacker.range && attacked.y >= attacker.y-attacker.range && attacked.y <= attacker.y+attacker.range) {
            if(attacked.isAttacked === false) {
                attacked.isAttacked = true;

                if(attacker.type !== "pumpkin"){
                    attacked.health -= 1;
                }

                console.log(attacked.health);
                damaged.play();
                attacked.x += 50*attacker.velX;
                attacked.y += 50*attacker.velY;
                attacker.x -= 25*attacker.velX;
                attacker.y -= 25*attacker.velX;
            }
        }else {
            attacked.isAttacked = false;
        }
    }
}

function coin_collection(coin, collector) {
    if(coin.isCollected === false) {
        if(collector.x >= coin.x-(coin.w/2) && collector.x <= coin.x+(coin.w/2) && collector.y >= coin.y-(coin.h/2) && collector.y <= coin.y+(coin.h/2)) {
            coin_count += 1;
            collected_coins += 1;
            coined.play();
            console.log(coin_count);
            coin.destroy();
        }
    }
}

function startWave() {
    if(wave_started === false) {
        if(waves === 0) {
            waveOne(3);
        }else if(waves === 1) {
            waveTwo(6)
        }else if(waves === 2) {
            waveThree(9);
        }else if(waves === 3) {
            waveFour();
        }

        wave_started = true;
    }
}

function waveOne(enemy_count) {
    for(let i = 0; i < enemy_count; i++) {
        let newEnemy = new Entity(randomNumber(300, 2204), randomNumber(300,1628), 100, 160, "pumpkin");
        newEnemy.health = 1;
        console.log(newEnemy)
        enemies.push(newEnemy);
        console.log(enemies);
    }
}

function waveTwo(enemy_count) {
    for(let i = 0; i < enemy_count; i++) {
        let newEnemy = new Entity(randomNumber(300, 350), randomNumber(300,350), 100, 160, "rat")
        enemies.push(newEnemy);
    }
}

function waveThree(enemy_count) {
    for(let i = 0; i < enemy_count; i++) {
        let newEnemy = new Entity(randomNumber(2150, 2200), randomNumber(1750,1628), 100, 160, "ghostie")
        enemies.push(newEnemy);
    }
}

function waveFour() {
    let newEnemy = new Entity(randomNumber(300, 2204), randomNumber(300,1628), 200, 260, "boss");
    newEnemy.health = 8;
    enemies.push(newEnemy);
}

function checkWave() {
    let wave_over = false;

    for(let i = 0; i < enemies.length; i++) {
        if(enemies[i].health <= 0) {
            wave_over = true;
            continue;
        }else {
            wave_over = false;
            break;
        }
    }

    if(wave_over === true) {
        enemies.length = 0;
        waves++;
        collected_coins = 0;
        wave_started = false;
    }
}

function drawBar() {
    ctx.drawImage(
        health_bar,
        0,0,400,80,
        canvas.width-500,100,400,80
    );

    health_bar.src = 'assets/sprites/Candy Health Bar'+player.health+'.png';
}

function dialogue(text) {
    if(text === 1) {
        return "So your friends are missing?";
    }else if(text === 2) {
        return "Fine, I'll help you.";
    }else if(text === 3) {
        return "Let's head to...";
    }else if(text === 4) {
        return "The fields!";
    }else if(text === 5) {
        inShop = false;
        set_text++;
        return "...";
    }else if(text === 6) {
        return "Your job is to get coins out here";
    }else if(text === 7) {
        return "Use [WASD] to move around...";
    }else if(text === 8) {
        return "Use [ENTER] to hit things";
    }else if(text === 9) {
        return "The Candies you have keep you alive."
    }else if(text === 10) {
        return "Look for some pumpkins to smash...";
    }else if(text === 11) {
        return "The ones you're looking for...";
    }else if(text === 12) { 
        return "should have shadows underneath them.";
    }else if(text === 13) {
        inConversation = false;
        set_text++;
        return "Good Luck";
    }else if(text === 14) {
        return "Great!";
    }else if(text === 15) {
        return "Now use the coins to upgrade.";
    }else if(text === 16) {
        inConversation = false;
        return "...";
    }else if(text === 17) {
        return "You're doing great out there!";
    }else if(text === 18) {
        return "Keep up the great work";
    }else if(text === 19) {
        inConversation = false;
        return "...";
    }else if(text === 20) {
        return "You've made so much money!";
    }else if(text === 21) {
        return "Keep it up!";
    }else if(text === 22) {
        return "..."
    }else if(text === 23) {
        return "What do you mean no?";
    }else if(text === 24) {
        return "..."
    }else if(text === 25) {
        return "You want to see your friends again";
    }else if(text === 26) {
        return "Right?";
    }else if(text === 27) {
        return "...";
    }else if(text === 28) {
        return "I see..";
    }else if(text === 29) {
        return "I won't let them go...";
    }else if(text === 30) {
        return "Until I say you're done.";
    }else {
        inConversation = false;
        return "!!!";
    }
}

function pickItem(type) {
    if (coin_count >= 3) {
        items[type].level++;
        items[type].img.src = "assets/sprites/Sold out.png";
        coin_count -= 3;
    }
}