var key_down;
var key_up;

window.addEventListener('keydown', event => {
    key_down = event.key;
})

window.addEventListener('keyup', event => {
    key_up = event.key;
})

function keyDown(pickKey) {
    key_up === "";
    if(pickKey === key_down) {
        return true
    }else {
        return false
    }
}

function keyUp(pickKey) {
    key_down = "";
    if(pickKey === key_up) {
        key_up = "";
        return true
    }else {
        return false
    }
}