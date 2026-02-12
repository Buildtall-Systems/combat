import { describe, expect, it } from "bun:test";
import { createGameState, updatePhysics, getRemainingTime } from "../js/physics.js";
import { VARIATIONS, SPAWN, GAME_DURATION_FRAMES } from "../js/constants.js";

const noInput = { forward: false, left: false, right: false, fire: false };

describe("createGameState", () => {
    it("initializes with correct defaults", () => {
        const state = createGameState(VARIATIONS[1]);
        expect(state.frame).toBe(0);
        expect(state.gameOver).toBe(false);
        expect(state.players).toHaveLength(2);
        expect(state.players[0].x).toBe(SPAWN.P0.x);
        expect(state.players[1].x).toBe(SPAWN.P1.x);
        expect(state.players[0].score).toBe(0);
        expect(state.missiles).toEqual([null, null]);
    });
});

describe("updatePhysics", () => {
    it("advances frame counter", () => {
        const state = createGameState(VARIATIONS[1]);
        updatePhysics(state, [noInput, noInput]);
        expect(state.frame).toBe(1);
    });

    it("moves tank forward when forward is pressed", () => {
        const state = createGameState(VARIATIONS[1]);
        const startX = state.players[0].x;
        updatePhysics(state, [{ ...noInput, forward: true }, noInput]);
        expect(state.players[0].x).toBeGreaterThan(startX);
    });

    it("rotates tank when left/right is pressed", () => {
        const state = createGameState(VARIATIONS[1]);
        const startAngle = state.players[0].angle;
        updatePhysics(state, [{ ...noInput, left: true }, noInput]);
        expect(state.players[0].angle).toBeLessThan(startAngle);
    });

    it("fires missile when fire is pressed", () => {
        const state = createGameState(VARIATIONS[1]);
        updatePhysics(state, [{ ...noInput, fire: true }, noInput]);
        expect(state.missiles[0]).not.toBeNull();
        expect(state.missiles[1]).toBeNull();
    });

    it("only allows one missile per player", () => {
        const state = createGameState(VARIATIONS[1]);
        updatePhysics(state, [{ ...noInput, fire: true }, noInput]);
        expect(state.missiles[0]).not.toBeNull();
        const firstX = state.missiles[0].x;
        // Second fire while missile is alive does not create a new one
        updatePhysics(state, [{ ...noInput, fire: true }, noInput]);
        // Missile has moved from original spawn position
        expect(state.missiles[0]).not.toBeNull();
        expect(state.missiles[0].x).not.toBe(firstX);
    });

    it("removes missile after lifetime expires", () => {
        const state = createGameState(VARIATIONS[1]);
        updatePhysics(state, [{ ...noInput, fire: true }, noInput]);
        expect(state.missiles[0]).not.toBeNull();
        for (let i = 0; i < 50; i++) {
            updatePhysics(state, [noInput, noInput]);
        }
        expect(state.missiles[0]).toBeNull();
    });

    it("ends game after GAME_DURATION_FRAMES", () => {
        const state = createGameState(VARIATIONS[1]);
        for (let i = 0; i < GAME_DURATION_FRAMES; i++) {
            updatePhysics(state, [noInput, noInput]);
        }
        expect(state.gameOver).toBe(true);
    });
});

describe("getRemainingTime", () => {
    it("returns 2:16 at start", () => {
        const state = createGameState(VARIATIONS[1]);
        const time = getRemainingTime(state);
        expect(time.minutes).toBe(2);
        expect(time.seconds).toBe(16);
    });

    it("returns 0:00 at end", () => {
        const state = createGameState(VARIATIONS[1]);
        state.frame = GAME_DURATION_FRAMES;
        const time = getRemainingTime(state);
        expect(time.minutes).toBe(0);
        expect(time.seconds).toBe(0);
    });
});
