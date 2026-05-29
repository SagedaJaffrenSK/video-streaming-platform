export function setupStorage(video) {

    const savedTime =
    localStorage.getItem("video-progress");

    if (savedTime) {

        video.currentTime = savedTime;

    }

    let lastSaved = 0;

    video.addEventListener("timeupdate", () => {

        if (video.currentTime - lastSaved > 5) {

            localStorage.setItem(
            "video-progress",
            video.currentTime
            );

            lastSaved = video.currentTime;

        }

        if ((video.currentTime / video.duration) >= 0.95) {

            localStorage.setItem(
            "video-completed",
            "true"
            );

        }

    });

}