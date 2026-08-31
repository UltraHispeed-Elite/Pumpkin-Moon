var start_button;

var playedSound = false;

function mainMenuSetup() {
    start_button = new Button(250, 550, 390, 160, "start");
}

function mainMenuDraw() {
    start_button.draw();
    if(mouse.x >= start_button.x-(start_button.w/2) && mouse.x <= start_button.x+(start_button.w/2) && mouse.y >= start_button.y-(start_button.h/2) && mouse.y <= start_button.y+(start_button.h/2)){
        if(playedSound === false) {
            menu_hover.currentTime = 0;
            menu_hover.play();
            playedSound = true;
        }

        if(mousePressed === true) {
            start_button.isPressed = true;
            start_button.start_game();
        }

        start_button.isHovered = true;

    }else {
        playedSound = false;
        start_button.isHovered = false;
    }
    
}