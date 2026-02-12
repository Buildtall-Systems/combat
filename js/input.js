const keys = {};

export function initInput() {
    window.addEventListener("keydown", (e) => {
        keys[e.code] = true;
    });
    window.addEventListener("keyup", (e) => {
        keys[e.code] = false;
    });
}

export function isDown(code) {
    return keys[code] === true;
}

export function getPlayerInput(playerIndex) {
    if (playerIndex === 0) {
        return {
            forward: isDown("KeyW"),
            left: isDown("KeyA"),
            right: isDown("KeyD"),
            fire: isDown("KeyS") || isDown("Space"),
        };
    }
    return {
        forward: isDown("ArrowUp"),
        left: isDown("ArrowLeft"),
        right: isDown("ArrowRight"),
        fire: isDown("ArrowDown") || isDown("Enter"),
    };
}

export function clearKeys() {
    for (const key of Object.keys(keys)) {
        keys[key] = false;
    }
}
