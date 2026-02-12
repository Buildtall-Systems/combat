import { Graphics } from "./vendor/pixi.min.mjs";
import { TANK_W, TANK_H, tiaColor, COLOR } from "./constants.js";

// Tank body bitmap (8x10): 1=filled, 0=empty
// Facing right (angle=0). Rotated procedurally.
const TANK_BITMAP = [
    [0, 0, 1, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0],
];

export function createTankSprite(playerIndex) {
    const color = playerIndex === 0 ? tiaColor(COLOR.BLUE) : tiaColor(COLOR.ORANGE);
    const g = new Graphics();

    for (let row = 0; row < TANK_H; row++) {
        for (let col = 0; col < TANK_W; col++) {
            if (TANK_BITMAP[row][col]) {
                g.rect(col - TANK_W / 2, row - TANK_H / 2, 1, 1);
            }
        }
    }
    g.fill({ color });

    return g;
}

export function createMissileSprite(playerIndex) {
    const color = playerIndex === 0 ? tiaColor(COLOR.BLUE) : tiaColor(COLOR.ORANGE);
    const g = new Graphics();
    g.rect(-1, -1, 2, 2);
    g.fill({ color });
    return g;
}

export function updateTankRotation(sprite, angle) {
    sprite.rotation = angle;
}
