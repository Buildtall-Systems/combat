import { VARIATIONS, TICK_S, COLOR } from "./constants.js";
import { initRenderer, getApp, clearLayer, addToLayer, setBackgroundColor } from "./renderer.js";
import { createTankSprite, createMissileSprite, updateTankRotation } from "./sprites.js";
import { createGameState, updatePhysics } from "./physics.js";
import { initInput, getPlayerInput } from "./input.js";
import { renderHud } from "./hud.js";
import { initAudio, playShot, playExplosion, stopAllSounds } from "./audio/sound-engine.js";

let gameState = null;
let currentVariation = 1;
const tankSprites = [null, null];
let gamePhase = "menu"; // menu | playing | gameover
let accumulator = 0;

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayMessage = document.getElementById("overlay-message");
const variationDisplay = document.getElementById("variation-display");

function showOverlay(title, message) {
    overlayTitle.textContent = title;
    overlayMessage.textContent = message;
    overlay.classList.remove("hidden");
}

function hideOverlay() {
    overlay.classList.add("hidden");
}

function updateVariationDisplay() {
    const v = VARIATIONS[currentVariation];
    variationDisplay.textContent = `Game ${v.game}: ${v.name}`;
}

async function init() {
    const canvas = document.getElementById("game-canvas");
    await initRenderer(canvas);
    initInput();

    tankSprites[0] = createTankSprite(0);
    tankSprites[1] = createTankSprite(1);
    addToLayer("vehicles", tankSprites[0]);
    addToLayer("vehicles", tankSprites[1]);

    updateVariationDisplay();
    showOverlay("COMBAT", "Press SPACE to start — Tab to change game");

    window.addEventListener("keydown", handleMenuKeys);

    const app = getApp();
    let lastTime = performance.now();
    app.ticker.add(() => {
        const now = performance.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;
        gameLoop(dt);
    });
}

function handleMenuKeys(e) {
    if (gamePhase === "menu" || gamePhase === "gameover") {
        if (e.code === "Space") {
            startGame();
        } else if (e.code === "Tab") {
            e.preventDefault();
            currentVariation = (currentVariation % 27) + 1;
            updateVariationDisplay();
        }
    }
}

function startGame() {
    const variation = VARIATIONS[currentVariation];
    gameState = createGameState(variation);
    gamePhase = "playing";
    accumulator = 0;

    setBackgroundColor(COLOR.BLACK);
    hideOverlay();

    try {
        initAudio();
    } catch (_) {
        // audio may fail without user gesture, that's ok
    }
}

function gameLoop(dt) {
    if (gamePhase !== "playing" || !gameState) return;

    accumulator += dt;
    const maxSteps = 4;
    let steps = 0;

    while (accumulator >= TICK_S && steps < maxSteps) {
        const inputs = [getPlayerInput(0), getPlayerInput(1)];

        const prevMissiles = [gameState.missiles[0], gameState.missiles[1]];
        const prevScores = [gameState.players[0].score, gameState.players[1].score];

        updatePhysics(gameState, inputs);

        for (let i = 0; i < 2; i++) {
            if (!prevMissiles[i] && gameState.missiles[i]) {
                playShot();
            }
            if (gameState.players[i].score > prevScores[i]) {
                playExplosion();
            }
        }

        accumulator -= TICK_S;
        steps++;
    }

    if (accumulator > TICK_S) {
        accumulator = 0;
    }

    renderGame();
    renderHud(gameState);

    if (gameState.gameOver) {
        gamePhase = "gameover";
        stopAllSounds();
        const s0 = gameState.players[0].score;
        const s1 = gameState.players[1].score;
        let result;
        if (s0 > s1) result = "Player 1 Wins!";
        else if (s1 > s0) result = "Player 2 Wins!";
        else result = "Draw!";
        showOverlay(result, `${s0} - ${s1} — Press SPACE to play again`);
    }
}

function renderGame() {
    for (let i = 0; i < 2; i++) {
        const p = gameState.players[i];
        const sprite = tankSprites[i];
        sprite.x = p.x;
        sprite.y = p.y;
        updateTankRotation(sprite, p.angle);
        sprite.visible = p.visible;
        sprite.alpha = p.stunTimer > 0 ? 0.5 : 1.0;
    }

    clearLayer("missiles");
    for (let i = 0; i < 2; i++) {
        const m = gameState.missiles[i];
        if (m) {
            const ms = createMissileSprite(i);
            ms.x = m.x;
            ms.y = m.y;
            addToLayer("missiles", ms);
        }
    }
}

init().catch(console.error);
