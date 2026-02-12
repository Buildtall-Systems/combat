export const NATIVE_W = 160;
export const NATIVE_H = 192;
export const FPS = 60;
export const TICK_S = 1 / FPS;
export const GAME_DURATION_FRAMES = 8160; // 2:16 at 60fps

export const TANK_W = 8;
export const TANK_H = 10;
export const TANK_SPEED = 1.0; // pixels per frame
export const TANK_ROTATION_SPEED = (Math.PI * 2) / 32; // 16 frames for half turn
export const MISSILE_SPEED = 3.0;
export const MISSILE_LIFETIME = 40; // frames
export const MISSILE_RADIUS = 1;
export const STUN_DURATION = 30; // frames

export const SCORE_Y = 4;
export const SCORE_MAX = 99;
export const PLAYFIELD_TOP = 20;

// TIA NTSC palette — 128 colors (luminance 0-14 even, 16 hues)
// Index = TIA register value (high nibble = hue, low nibble = luminance)
export const TIA_PALETTE = [
    "#000000",
    "#404040",
    "#6c6c6c",
    "#909090",
    "#b0b0b0",
    "#c8c8c8",
    "#dcdcdc",
    "#ececec", // $0x grayscale
    "#444400",
    "#646410",
    "#848424",
    "#a0a034",
    "#b8b840",
    "#d0d050",
    "#e8e85c",
    "#fcfc68", // $1x gold
    "#702800",
    "#844414",
    "#985c28",
    "#ac783c",
    "#bc8c4c",
    "#cca05c",
    "#dcb468",
    "#ecc878", // $2x orange
    "#841800",
    "#983418",
    "#ac5030",
    "#c06848",
    "#d0805c",
    "#e09470",
    "#eca880",
    "#fcbc94", // $3x red-orange
    "#880000",
    "#9c2020",
    "#b03c3c",
    "#c05858",
    "#d07070",
    "#e08888",
    "#eca0a0",
    "#fcb4b4", // $4x pink-red
    "#78005c",
    "#8c2074",
    "#a03c88",
    "#b0589c",
    "#c070b0",
    "#d084c0",
    "#dc9cd0",
    "#ecb0e0", // $5x purple
    "#480078",
    "#602090",
    "#783ca4",
    "#8c58b8",
    "#a070cc",
    "#b484dc",
    "#c49cec",
    "#d4b0fc", // $6x blue-purple
    "#140084",
    "#302098",
    "#4c3cac",
    "#6858c0",
    "#7c70d0",
    "#9488e0",
    "#a8a0ec",
    "#bcb4fc", // $7x blue
    "#000088",
    "#1c209c",
    "#3840b0",
    "#505cc0",
    "#6874d0",
    "#7c8ce0",
    "#90a4ec",
    "#a4b8fc", // $8x medium blue
    "#00187c",
    "#1c3890",
    "#3854a8",
    "#5070bc",
    "#6888cc",
    "#7c9cdc",
    "#90b4ec",
    "#a4c8fc", // $9x cyan-blue
    "#002c5c",
    "#1c4c78",
    "#386890",
    "#5084ac",
    "#689cc0",
    "#7cb4d4",
    "#90cce8",
    "#a4e0fc", // $ax cyan
    "#003c2c",
    "#1c5c48",
    "#387c64",
    "#509c80",
    "#68b494",
    "#7cd0ac",
    "#90e4c0",
    "#a4fcd4", // $bx blue-green
    "#003c00",
    "#205c20",
    "#407c40",
    "#5c9c5c",
    "#74b474",
    "#8cd08c",
    "#a4e4a4",
    "#b8fcb8", // $cx green
    "#143800",
    "#345c1c",
    "#507c38",
    "#6c9850",
    "#84b468",
    "#9ccc7c",
    "#b4e490",
    "#c8fca4", // $dx yellow-green
    "#2c3000",
    "#4c501c",
    "#687034",
    "#848c4c",
    "#9ca864",
    "#b4c078",
    "#ccd488",
    "#e0ec9c", // $ex olive
    "#442800",
    "#644818",
    "#846830",
    "#a08444",
    "#b89c58",
    "#d0b46c",
    "#e8cc7c",
    "#fce08c", // $fx tan
];

// Named color constants (TIA register values)
export const COLOR = {
    BLACK: 0x00,
    WHITE: 0x0e,
    BLUE: 0x86,
    ORANGE: 0x48,
    GREEN: 0xc6,
    SKY_BLUE: 0x86,
};

// Convert TIA register value to palette index
export function tiaColor(register) {
    const hue = (register >> 4) & 0x0f;
    const lum = (register >> 1) & 0x07;
    return TIA_PALETTE[hue * 8 + lum];
}

// Vehicle types
export const VEHICLE = {
    TANK: "tank",
    BIPLANE: "biplane",
    JET: "jet",
};

// Missile types
export const MISSILE_TYPE = {
    STRAIGHT: "straight",
    GUIDED: "guided",
    PONG: "pong",
    MACHINE_GUN: "machinegun",
};

// Scoring rules
export const SCORING = {
    DIRECT: "direct",
    BILLIARD: "billiard",
};

// Playfield types
export const PLAYFIELD = {
    OPEN: "open",
    EASY_MAZE: "easy",
    COMPLEX_MAZE: "complex",
    CLOUDS: "clouds",
    OPEN_SKY: "opensky",
};

// Formation types
export const FORMATION = {
    ONE_V_ONE: "1v1",
    TWO_V_TWO: "2v2",
    BOMBER_V_THREE: "bomber",
};

// All 27 game variations
export const VARIATIONS = [
    null, // index 0 unused, games are 1-indexed
    // Tank games (1-9)
    {
        game: 1,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank — Open Field, Guided Missile",
    },
    {
        game: 2,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank — Easy Maze, Guided Missile",
    },
    {
        game: 3,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank — Open Field, Straight Missile",
    },
    {
        game: 4,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank — Easy Maze, Straight Missile",
    },
    {
        game: 5,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.COMPLEX_MAZE,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank — Complex Maze, Guided Missile",
    },
    {
        game: 6,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank-Pong — Open Field, Direct Hit",
    },
    {
        game: 7,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank-Pong — Easy Maze, Direct Hit",
    },
    {
        game: 8,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.BILLIARD,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank-Pong — Open Field, Billiard Hit",
    },
    {
        game: 9,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.BILLIARD,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Tank-Pong — Easy Maze, Billiard Hit",
    },
    // Invisible Tank games (10-14)
    {
        game: 10,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: true,
        formation: FORMATION.ONE_V_ONE,
        name: "Invisible Tank — Open Field, Guided",
    },
    {
        game: 11,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: true,
        formation: FORMATION.ONE_V_ONE,
        name: "Invisible Tank — Easy Maze, Guided",
    },
    {
        game: 12,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.DIRECT,
        invisible: true,
        formation: FORMATION.ONE_V_ONE,
        name: "Invisible Tank — Easy Maze, Pong Direct",
    },
    {
        game: 13,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.OPEN,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.BILLIARD,
        invisible: true,
        formation: FORMATION.ONE_V_ONE,
        name: "Invisible Tank — Open Field, Pong Billiard",
    },
    {
        game: 14,
        vehicle: VEHICLE.TANK,
        playfield: PLAYFIELD.EASY_MAZE,
        missile: MISSILE_TYPE.PONG,
        scoring: SCORING.BILLIARD,
        invisible: true,
        formation: FORMATION.ONE_V_ONE,
        name: "Invisible Tank — Easy Maze, Pong Billiard",
    },
    // Biplane games (15-20)
    {
        game: 15,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.CLOUDS,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Bi-Plane — Clouds, Guided Missile",
    },
    {
        game: 16,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.CLOUDS,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Bi-Plane — Clouds, Straight Missile",
    },
    {
        game: 17,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.CLOUDS,
        missile: MISSILE_TYPE.MACHINE_GUN,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Bi-Plane — Clouds, Machine Gun",
    },
    {
        game: 18,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.MACHINE_GUN,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Bi-Plane — Open Sky, Machine Gun",
    },
    {
        game: 19,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.TWO_V_TWO,
        name: "Bi-Plane — Open Sky, Guided, 2v2",
    },
    {
        game: 20,
        vehicle: VEHICLE.BIPLANE,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.BOMBER_V_THREE,
        name: "Bi-Plane — Bomber vs 3 Fighters",
    },
    // Jet games (21-27)
    {
        game: 21,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Jet — Open Sky, Guided Missile",
    },
    {
        game: 22,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Jet — Open Sky, Straight Missile",
    },
    {
        game: 23,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.CLOUDS,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Jet — Clouds, Guided Missile",
    },
    {
        game: 24,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.CLOUDS,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.ONE_V_ONE,
        name: "Jet — Clouds, Straight Missile",
    },
    {
        game: 25,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.TWO_V_TWO,
        name: "Jet — Open Sky, Guided, 2v2",
    },
    {
        game: 26,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.GUIDED,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.BOMBER_V_THREE,
        name: "Jet — Bomber vs 3 Fighters",
    },
    {
        game: 27,
        vehicle: VEHICLE.JET,
        playfield: PLAYFIELD.OPEN_SKY,
        missile: MISSILE_TYPE.STRAIGHT,
        scoring: SCORING.DIRECT,
        invisible: false,
        formation: FORMATION.TWO_V_TWO,
        name: "Jet — Open Sky, Straight, 2v2",
    },
];

// Player spawn positions (for tank mode, open field)
export const SPAWN = {
    P0: { x: 40, y: 96, angle: 0 },
    P1: { x: 120, y: 96, angle: Math.PI },
};

// TIA audio constants
export const TIA_CLOCK = 31440; // Hz
export const AUDC_TANK = 0x02;
export const AUDC_BIPLANE = 0x03;
export const AUDC_JET = 0x08;
export const AUDF_TANK = 0x1d;
export const AUDF_BIPLANE = 0x05;
export const AUDF_JET = 0x00;
export const AUDV_ENGINE = 0x08;
