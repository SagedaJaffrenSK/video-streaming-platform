import { setupControls } from "./controls.js";
import { setupKeyboardShortcuts } from "./keyboard.js";
import { setupStorage } from "./storage.js";
import { setupQualitySelector } from "./quality.js";

const video =
document.getElementById("video-player");

const manifestUrl =
window.HLS_MANIFEST_URL || "./hls/master.m3u8";

let hls;

if (Hls.isSupported()) {

    hls = new Hls();

    hls.loadSource(manifestUrl);

    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, () => {

        setupControls(video);

        setupKeyboardShortcuts(video);

        setupStorage(video);

        setupQualitySelector(hls);

    });

}