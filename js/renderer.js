import { Application, Container, Graphics, TextureStyle } from "./vendor/pixi.min.mjs";
import { NATIVE_W, NATIVE_H, tiaColor, COLOR } from "./constants.js";

let app = null;
const layers = {};
let canvasElement = null;

export async function initRenderer(canvas) {
    canvasElement = canvas;

    TextureStyle.defaultOptions.scaleMode = "nearest";

    app = new Application();
    await app.init({
        canvas: canvasElement,
        width: NATIVE_W,
        height: NATIVE_H,
        backgroundColor: tiaColor(COLOR.BLACK),
        antialias: false,
        resolution: 1,
        autoDensity: false,
        preference: "webgl",
        hello: false,
    });

    layers.background = new Container();
    layers.playfield = new Container();
    layers.vehicles = new Container();
    layers.missiles = new Container();
    layers.score = new Container();
    layers.overlay = new Container();

    app.stage.addChild(layers.background);
    app.stage.addChild(layers.playfield);
    app.stage.addChild(layers.vehicles);
    app.stage.addChild(layers.missiles);
    app.stage.addChild(layers.score);
    app.stage.addChild(layers.overlay);

    return { app, layers };
}

export function getApp() {
    return app;
}

export function getLayers() {
    return layers;
}

export function setBackgroundColor(tiaRegister) {
    if (app) {
        app.renderer.background.color = tiaColor(tiaRegister);
    }
}

export function clearLayer(layerName) {
    const layer = layers[layerName];
    if (layer) {
        layer.removeChildren();
    }
}

export function createGraphics() {
    return new Graphics();
}

export function addToLayer(layerName, displayObject) {
    const layer = layers[layerName];
    if (layer) {
        layer.addChild(displayObject);
    }
}

export function removeFromLayer(layerName, displayObject) {
    const layer = layers[layerName];
    if (layer) {
        layer.removeChild(displayObject);
    }
}
