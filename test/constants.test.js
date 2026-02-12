import { describe, expect, it } from "bun:test";
import { VARIATIONS, TIA_PALETTE, tiaColor, COLOR, VEHICLE, MISSILE_TYPE } from "../js/constants.js";

describe("VARIATIONS", () => {
    it("has 27 game variations (index 0 is null)", () => {
        expect(VARIATIONS).toHaveLength(28);
        expect(VARIATIONS[0]).toBeNull();
    });

    it("games 1-9 are tanks", () => {
        for (let i = 1; i <= 9; i++) {
            expect(VARIATIONS[i].vehicle).toBe(VEHICLE.TANK);
            expect(VARIATIONS[i].invisible).toBe(false);
        }
    });

    it("games 10-14 are invisible tanks", () => {
        for (let i = 10; i <= 14; i++) {
            expect(VARIATIONS[i].vehicle).toBe(VEHICLE.TANK);
            expect(VARIATIONS[i].invisible).toBe(true);
        }
    });

    it("games 15-20 are biplanes", () => {
        for (let i = 15; i <= 20; i++) {
            expect(VARIATIONS[i].vehicle).toBe(VEHICLE.BIPLANE);
        }
    });

    it("games 21-27 are jets", () => {
        for (let i = 21; i <= 27; i++) {
            expect(VARIATIONS[i].vehicle).toBe(VEHICLE.JET);
        }
    });

    it("each variation has required fields", () => {
        for (let i = 1; i <= 27; i++) {
            const v = VARIATIONS[i];
            expect(v.game).toBe(i);
            expect(v.vehicle).toBeDefined();
            expect(v.playfield).toBeDefined();
            expect(v.missile).toBeDefined();
            expect(v.scoring).toBeDefined();
            expect(v.formation).toBeDefined();
            expect(v.name).toBeDefined();
        }
    });
});

describe("TIA_PALETTE", () => {
    it("has 128 colors", () => {
        expect(TIA_PALETTE).toHaveLength(128);
    });

    it("all entries are valid hex color strings", () => {
        for (const color of TIA_PALETTE) {
            expect(color).toMatch(/^#[0-9a-f]{6}$/);
        }
    });
});

describe("tiaColor", () => {
    it("returns black for $00", () => {
        expect(tiaColor(0x00)).toBe("#000000");
    });

    it("returns white-ish for $0E", () => {
        expect(tiaColor(0x0e)).toBe("#ececec");
    });
});
