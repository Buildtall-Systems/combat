import {
    NATIVE_W,
    NATIVE_H,
    TANK_W,
    TANK_H,
    TANK_SPEED,
    TANK_ROTATION_SPEED,
    MISSILE_SPEED,
    MISSILE_LIFETIME,
    MISSILE_RADIUS,
    STUN_DURATION,
    PLAYFIELD_TOP,
    SPAWN,
    SCORE_MAX,
    GAME_DURATION_FRAMES,
} from "./constants.js";

export function createGameState(variation) {
    return {
        variation,
        frame: 0,
        gameOver: false,
        players: [createPlayer(0), createPlayer(1)],
        missiles: [null, null],
    };
}

function createPlayer(index) {
    const spawn = index === 0 ? SPAWN.P0 : SPAWN.P1;
    return {
        x: spawn.x,
        y: spawn.y,
        angle: spawn.angle,
        score: 0,
        stunTimer: 0,
        visible: true,
    };
}

export function resetPlayers(state) {
    state.players[0] = createPlayer(0);
    state.players[1] = createPlayer(1);
    state.missiles = [null, null];
}

export function updatePhysics(state, inputs) {
    if (state.gameOver) return;

    state.frame++;
    if (state.frame >= GAME_DURATION_FRAMES) {
        state.gameOver = true;
        return;
    }

    for (let i = 0; i < 2; i++) {
        updatePlayer(state, i, inputs[i]);
    }

    for (let i = 0; i < 2; i++) {
        updateMissile(state, i);
    }

    checkMissileCollisions(state);
}

function updatePlayer(state, index, input) {
    const p = state.players[index];

    if (p.stunTimer > 0) {
        p.stunTimer--;
        return;
    }

    if (input.left) {
        p.angle -= TANK_ROTATION_SPEED;
    }
    if (input.right) {
        p.angle += TANK_ROTATION_SPEED;
    }

    if (input.forward) {
        const nx = p.x + Math.cos(p.angle) * TANK_SPEED;
        const ny = p.y + Math.sin(p.angle) * TANK_SPEED;

        const halfW = TANK_W / 2;
        const halfH = TANK_H / 2;
        const minX = halfW;
        const maxX = NATIVE_W - halfW;
        const minY = PLAYFIELD_TOP + halfH;
        const maxY = NATIVE_H - halfH;

        p.x = Math.max(minX, Math.min(maxX, nx));
        p.y = Math.max(minY, Math.min(maxY, ny));
    }

    if (input.fire && state.missiles[index] === null) {
        state.missiles[index] = {
            x: p.x + Math.cos(p.angle) * (TANK_W / 2 + 2),
            y: p.y + Math.sin(p.angle) * (TANK_H / 2 + 2),
            dx: Math.cos(p.angle) * MISSILE_SPEED,
            dy: Math.sin(p.angle) * MISSILE_SPEED,
            life: MISSILE_LIFETIME,
            bounced: false,
        };
    }
}

function updateMissile(state, index) {
    const m = state.missiles[index];
    if (!m) return;

    m.x += m.dx;
    m.y += m.dy;
    m.life--;

    if (m.life <= 0 || m.x < 0 || m.x > NATIVE_W || m.y < PLAYFIELD_TOP || m.y > NATIVE_H) {
        state.missiles[index] = null;
    }
}

function checkMissileCollisions(state) {
    for (let shooterIdx = 0; shooterIdx < 2; shooterIdx++) {
        const m = state.missiles[shooterIdx];
        if (!m) continue;

        const targetIdx = 1 - shooterIdx;
        const target = state.players[targetIdx];

        if (target.stunTimer > 0) continue;

        const dx = m.x - target.x;
        const dy = m.y - target.y;
        const hitRadius = TANK_W / 2 + MISSILE_RADIUS;

        if (dx * dx + dy * dy < hitRadius * hitRadius) {
            state.players[shooterIdx].score = Math.min(state.players[shooterIdx].score + 1, SCORE_MAX);
            target.stunTimer = STUN_DURATION;
            state.missiles[shooterIdx] = null;

            const knockbackAngle = Math.atan2(dy, dx);
            target.x += Math.cos(knockbackAngle) * 4;
            target.y += Math.sin(knockbackAngle) * 4;
        }
    }
}

export function getRemainingTime(state) {
    const framesLeft = Math.max(0, GAME_DURATION_FRAMES - state.frame);
    const totalSeconds = Math.ceil(framesLeft / 60);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return { minutes, seconds, framesLeft };
}
