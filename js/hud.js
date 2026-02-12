import { Graphics } from "./vendor/pixi.min.mjs";
import { NATIVE_W, SCORE_Y, tiaColor, COLOR } from "./constants.js";
import { addToLayer, clearLayer } from "./renderer.js";

const TIMER_Y = SCORE_Y;

// 5x5 pixel font for digits 0-9 (each row is a 5-bit bitmask)
const DIGIT_FONT = [
    [0x1f, 0x11, 0x11, 0x11, 0x1f], // 0
    [0x04, 0x0c, 0x04, 0x04, 0x0e], // 1
    [0x1f, 0x01, 0x1f, 0x10, 0x1f], // 2
    [0x1f, 0x01, 0x0f, 0x01, 0x1f], // 3
    [0x11, 0x11, 0x1f, 0x01, 0x01], // 4
    [0x1f, 0x10, 0x1f, 0x01, 0x1f], // 5
    [0x1f, 0x10, 0x1f, 0x11, 0x1f], // 6
    [0x1f, 0x01, 0x02, 0x04, 0x04], // 7
    [0x1f, 0x11, 0x1f, 0x11, 0x1f], // 8
    [0x1f, 0x11, 0x1f, 0x01, 0x1f], // 9
];

function drawDigit(g, digit, x, y, color) {
    const pattern = DIGIT_FONT[digit];
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (pattern[row] & (0x10 >> col)) {
                g.rect(x + col, y + row * 2, 1, 2);
            }
        }
    }
    g.fill({ color });
}

function drawNumber(g, num, x, y, color) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    drawDigit(g, tens, x, y, color);
    drawDigit(g, ones, x + 7, y, color);
}

export function renderHud(state) {
    clearLayer("score");

    const g = new Graphics();

    drawNumber(g, state.players[0].score, 16, SCORE_Y, tiaColor(COLOR.BLUE));
    drawNumber(g, state.players[1].score, NATIVE_W - 30, SCORE_Y, tiaColor(COLOR.ORANGE));

    const framesLeft = Math.max(0, 8160 - state.frame);
    const totalSeconds = Math.ceil(framesLeft / 60);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    drawDigit(g, minutes, NATIVE_W / 2 - 10, TIMER_Y, tiaColor(COLOR.WHITE));
    drawDigit(g, Math.floor(seconds / 10), NATIVE_W / 2, TIMER_Y, tiaColor(COLOR.WHITE));
    drawDigit(g, seconds % 10, NATIVE_W / 2 + 7, TIMER_Y, tiaColor(COLOR.WHITE));

    addToLayer("score", g);
}
