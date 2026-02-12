import { AUDC_TANK, AUDF_TANK, AUDV_ENGINE } from "../constants.js";

let audioCtx = null;
let tiaNode = null;
let initialized = false;
let shotTimeout = null;
let explosionTimeout = null;

export function initAudio() {
    if (initialized) return;

    audioCtx = new AudioContext();
    const workletUrl = new URL("./tia-processor.js", import.meta.url).href;

    audioCtx.audioWorklet
        .addModule(workletUrl)
        .then(() => {
            tiaNode = new AudioWorkletNode(audioCtx, "tia-processor");
            tiaNode.connect(audioCtx.destination);
            initialized = true;

            setChannel(0, AUDC_TANK, AUDF_TANK, AUDV_ENGINE);
            setChannel(1, AUDC_TANK, AUDF_TANK, AUDV_ENGINE);
        })
        .catch(() => {
            // AudioWorklet not supported or blocked
        });
}

function setChannel(channel, audc, audf, audv) {
    if (!tiaNode) return;
    tiaNode.port.postMessage({ channel, audc, audf, audv });
}

export function setEngineSound(channel, audc, audf, audv) {
    setChannel(channel, audc, audf, audv);
}

export function playShot() {
    if (!tiaNode) return;

    // Use channel 0 temporarily for shot sound
    setChannel(0, 0x08, 0x04, 0x0c);

    if (shotTimeout) clearTimeout(shotTimeout);
    shotTimeout = setTimeout(() => {
        setChannel(0, AUDC_TANK, AUDF_TANK, AUDV_ENGINE);
        shotTimeout = null;
    }, 100);
}

export function playExplosion() {
    if (!tiaNode) return;

    // Use channel 1 temporarily for explosion
    setChannel(1, 0x08, 0x0f, 0x0f);

    let frame = 0;
    const decay = () => {
        frame++;
        if (frame < 15) {
            const vol = Math.max(0, 0x0f - frame);
            const freq = Math.max(0, 0x0f - frame);
            setChannel(1, 0x08, freq, vol);
            if (explosionTimeout) clearTimeout(explosionTimeout);
            explosionTimeout = setTimeout(decay, 33);
        } else {
            setChannel(1, AUDC_TANK, AUDF_TANK, AUDV_ENGINE);
            explosionTimeout = null;
        }
    };
    if (explosionTimeout) clearTimeout(explosionTimeout);
    explosionTimeout = setTimeout(decay, 33);
}

export function stopAllSounds() {
    if (shotTimeout) {
        clearTimeout(shotTimeout);
        shotTimeout = null;
    }
    if (explosionTimeout) {
        clearTimeout(explosionTimeout);
        explosionTimeout = null;
    }
    setChannel(0, 0, 0, 0);
    setChannel(1, 0, 0, 0);
}
