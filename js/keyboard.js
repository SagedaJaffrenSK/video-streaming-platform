export function setupKeyboardShortcuts(video) {

document.addEventListener("keydown",(e) => {

switch(e.key) {

case " ":

e.preventDefault();

if(video.paused) {

video.play();

}

else {

video.pause();

}

break;

case "ArrowRight":

video.currentTime += 5;

break;

case "ArrowLeft":

video.currentTime -= 5;

break;

case "m":
case "M":

video.muted = !video.muted;

break;

case "f":
case "F":

document
.getElementById("video-container")
.requestFullscreen();

break;

}

});

}