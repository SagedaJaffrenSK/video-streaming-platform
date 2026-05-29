export function setupQualitySelector(hls) {

    const selector =
    document.getElementById("qualitySelector");

    const bitrateDisplay =
    document.getElementById("bitrateDisplay");

    const autoOption =
    document.createElement("option");

    autoOption.value = -1;

    autoOption.text = "Auto";

    selector.appendChild(autoOption);

    hls.levels.forEach((level,index) => {

        const option =
        document.createElement("option");

        option.value = index;

        option.text =
        `${level.height}p`;

        selector.appendChild(option);

    });

    selector.addEventListener("change", () => {

        hls.currentLevel =
        parseInt(selector.value);

    });

    hls.on(Hls.Events.LEVEL_SWITCHED,
    (_,data) => {

        const level =
        hls.levels[data.level];

        bitrateDisplay.innerText =
        `${level.height}p | ${Math.round(level.bitrate / 1000)} kbps`;

    });

}