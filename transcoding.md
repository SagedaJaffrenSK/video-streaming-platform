# HLS Transcoding Commands

## 360p

ffmpeg -i input.mp4 ...

Explanation:

-vf scale
Used to resize video

-b:v
Video bitrate

-hls_time
Segment duration

-g
Keyframe interval