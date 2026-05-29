export function setupControls(video) {

    const playPauseBtn =
    document.getElementById("playPauseBtn");

    const progressBar =
    document.getElementById("progressBar");

    const volumeSlider =
    document.getElementById("volumeSlider");

    const muteBtn =
    document.getElementById("muteBtn");

    const speedSelector =
    document.getElementById("speedSelector");

    const fullscreenBtn =
    document.getElementById("fullscreenBtn");

    const container =
    document.getElementById("video-container");

    playPauseBtn.addEventListener("click", () => {

        if (video.paused) {

            video.play();

            playPauseBtn.innerText = "Pause";

        }

        else {

            video.pause();

            playPauseBtn.innerText = "Play";

        }

    });

    video.addEventListener("timeupdate", () => {

        progressBar.value =
        (video.currentTime / video.duration) * 100;

    });

    progressBar.addEventListener("input", () => {

        video.currentTime =
        (progressBar.value / 100) * video.duration;

    });

    volumeSlider.addEventListener("input", () => {

        video.volume = volumeSlider.value;

    });

    muteBtn.addEventListener("click", () => {

        video.muted = !video.muted;

    });

    speedSelector.addEventListener("change", () => {

        video.playbackRate =
        speedSelector.value;

    });

    fullscreenBtn.addEventListener("click", () => {

        container.requestFullscreen();

    });

}