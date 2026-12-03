'use strict';

const { Recorder } = require('../../package/renderer/kit/record');
const { COLOR, OVERLAY_COLORS } = require('../../package/renderer/theme');
const { positions } = require('../../package/data/shortcut-layout');
const { drawShortcutIcon } = require('../../package/renderer/shortcut-icons');
const { SIZE: OEM_SIZE } = require('./oe-icons');

const APP = 'pp-data-overlays';
const WIDTH = 2880;
const TOP = 840;
const HEIGHT = 120;
const FULL = [1055, 1200, 1540, 1685];
const BUTTON_W = 140;
const PRESS_MS = 950;
const HEAT_SPOTS = { 'driver.wheel': 20, 'driver.heat': 864, 'passenger.heat': 2486 };

function hitAreas(count, climate = {}) {
    const areas = positions(FULL, count).map((x, key) => ({ key, x: x + 4, y: 13, w: BUTTON_W - 8, h: HEIGHT - 26 }));
    for (const key of Object.keys(HEAT_SPOTS)) {
        if (climate[key] && climate[key].max > 0) {
            areas.push({ key, x: HEAT_SPOTS[key], y: 13, w: 120, h: HEIGHT - 26 });
        }
    }
    return areas;
}

function heatIcon(record, box, state, active, pictures) {
    if (!pictures) return;
    const { x, y, w } = box;
    const hot = OVERLAY_COLORS.strip.heat;
    if (active) record.roundRect(x, y, w, box.h, 16, OVERLAY_COLORS.strip.pressed);
    const center = x + w / 2 + 24;
    record.image(pictures[state.level > 0 ? 1 : 0], center - OEM_SIZE / 2, 55 - OEM_SIZE / 2, OEM_SIZE, OEM_SIZE);
    if (!state.level) return;
    const step = w / state.max;
    for (let level = 0; level < state.max; level++) {
        record.roundRect(x + level * step, 99, step - 3, 6, 2,
            level < state.level ? hot : OVERLAY_COLORS.strip.heatTrack);
    }
}

function paint(record, slots, areas, pressed, climate = {}, icons = {}, appIcons = []) {
    const accent = OVERLAY_COLORS.sections.Shortcuts;
    const tones = OVERLAY_COLORS.strip;
    record.reset();
    areas.forEach((box) => {
        const { x, y, w, h } = box;
        const active = box.key === pressed;
        if (typeof box.key === 'string') {
            heatIcon(record, box, climate[box.key], active, icons[box.key]);
            return;
        }
        const slot = slots[box.key];
        record.roundRect(x, y, w, h, 17, active ? tones.pressed : tones.tile);
        record.strokeRoundRect(x, y, w, h, 17, active ? 4 : 2, active ? accent : tones.border);
        const color = slot.missing ? COLOR.disabled : COLOR.text;
        const picture = appIcons[box.key];
        if (picture) {
            const scale = Math.min(1, 68 / Math.max(picture.w, picture.h));
            const iw = picture.w * scale, ih = picture.h * scale;
            record.image(picture, x + (w - iw) / 2, y + 41 - ih / 2, iw, ih);
        } else {
            drawShortcutIcon(record, slot.empty ? 'add' : slot.symbol || 'apps', x + w / 2, y + 44, color);
        }
    });
    return record;
}

function startStrip(gpu, onGesture, onStatus, clock = Date.now) {
    const record = new Recorder(WIDTH, HEIGHT);
    let bootUntil = clock() + 15000;
    let previousTick = clock();
    let slots = [];
    let climate = {};
    let icons = {};
    let appIcons = [];
    let areas = [];
    let gesture = null;
    let pressTimer;
    let visible = false;
    let suitable = false;
    let paintingNeeded = true;
    let closed = false;

    function paintFrame() {
        if (!visible || gpu.waiting || (gpu.sock && gpu.sock.bufferSize > 0) || !gpu.ready) return;
        if (paintingNeeded) {
            paint(record, slots, areas, gesture && gesture.key, climate, icons, appIcons);
            paintingNeeded = false;
        }
        gpu.frame(record);
    }

    function cancel() {
        clearTimeout(pressTimer);
        pressTimer = null;
        if (gesture) paintingNeeded = true;
        gesture = null;
    }

    function update() {
        const next = suitable && areas.length > 0 && clock() >= bootUntil;
        if (next === visible) return;
        visible = next;
        gpu.claim(visible ? areas : []);
        gpu.show(visible);
        if (visible) paintFrame();
        else cancel();
    }

    function hit(x, y) {
        const box = areas.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
        return box ? box.key : null;
    }

    gpu.on('ready', (screen, info) => {
        suitable = screen.w === WIDTH && screen.h === TOP + HEIGHT && !!(info && info.touch);
        if (suitable) gpu.place({ x: 0, y: TOP, w: WIDTH, h: HEIGHT, scale: 1 });
        paintingNeeded = true;
        update();
        onStatus(suitable ? 'ready' : 'unsupported');
    });
    gpu.on('close', () => {
        cancel();
        suitable = false;
        update();
        onStatus('unavailable');
    });
    gpu.on('tick', () => { if (paintingNeeded) paintFrame(); });
    gpu.on('closed', () => {
        cancel();
        suitable = false;
        update();
        onStatus('restart-needed');
    });
    gpu.on('renderer-error', () => {
        cancel();
        suitable = false;
        update();
        onStatus('unsupported');
    });
    gpu.on('touch', (phase, x, y) => {
        if (!visible || closed) return;
        const key = hit(x, y);
        if (phase === 'down') {
            cancel();
            if (key === null) return;
            const press = { key, held: false };
            gesture = press;
            paintingNeeded = true;
            paintFrame();
            if (typeof key === 'number') {
                pressTimer = setTimeout(() => {
                    if (gesture !== press) return;
                    pressTimer = null;
                    press.held = true;
                    onGesture(key, true);
                }, PRESS_MS);
            }
        } else if (gesture) {
            const press = gesture;
            if (phase === 'move' && key === press.key) return;
            cancel();
            if (phase === 'up' && key === press.key && !press.held) onGesture(key, false);
            paintFrame();
        }
    });

    const timer = setInterval(() => {
        const now = clock();
        if (now - previousTick > 10000) {
            bootUntil = now + 15000;
            cancel();
        }
        previousTick = now;
        update();
        // mgu-render expires frames from silent clients. The recording is rebuilt only on a change.
        paintFrame();
    }, 800);
    gpu.connect();
    return {
        setAppIcons(value) {
            appIcons = value;
            paintingNeeded = true;
            paintFrame();
        },
        setHeatIcons(value) {
            icons = value;
            paintingNeeded = true;
            paintFrame();
        },
        replace(count, descriptions, confirmedClimate = {}, shortcutPictures = []) {
            const next = hitAreas(count, confirmedClimate);
            const changed = next.length !== areas.length || next.some((area, i) =>
                area.key !== areas[i].key || area.x !== areas[i].x);
            if (changed || (gesture && typeof gesture.key === 'number' &&
                JSON.stringify(slots[gesture.key]) !== JSON.stringify(descriptions[gesture.key]))) cancel();
            slots = descriptions;
            climate = confirmedClimate;
            appIcons = shortcutPictures;
            areas = next;
            paintingNeeded = true;
            update();
            if (visible && changed) gpu.claim(areas);
            paintFrame();
        },
        close() {
            closed = true;
            clearInterval(timer);
            cancel();
            gpu.claim([]);
            gpu.show(false);
            gpu.close();
        },
    };
}

module.exports = { APP, WIDTH, TOP, HEIGHT, hitAreas, paint, startStrip };
