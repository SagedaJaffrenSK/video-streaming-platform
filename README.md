# HLS Adaptive Video Streaming Platform

A custom adaptive bitrate video streaming platform built using:

- HTML5
- CSS3
- JavaScript
- HLS.js
- FFmpeg
- Docker
- Nginx

---

# Features

## Video Streaming
- HLS adaptive bitrate streaming
- Multi-quality transcoding
- Dynamic quality switching
- MPEG-TS segmented delivery

## Custom Video Player
- Play/Pause controls
- Progress bar seeking
- Volume & mute controls
- Playback speed selection
- Fullscreen support
- Keyboard shortcuts

## Persistence
- Resume playback using localStorage
- Video completion tracking

## Deployment
- Dockerized setup
- Nginx static hosting
- HLS MIME configuration

---

# Project Structure

```bash
video-streaming-platform/

├── hls/
├── js/
├── css/

├── index.html
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── README.md
```

---

# HLS Transcoding

FFmpeg was used to generate multiple adaptive bitrate streams:

- 360p
- 480p
- 720p
- 1080p

along with:
- `.m3u8` manifests
- `.ts` segments

---

# Run Locally

## Build Docker Container

```bash
docker-compose build
```

## Start Application

```bash
docker-compose up
```

---

# Open Application

```txt
http://127.0.0.1:8080
```

---

## HLS Manifest URL

```txt
./hls/master.m3u8
```

# Keyboard Shortcuts

| Key | Action |
|---|---|
| Space | Play/Pause |
| M | Mute |
| F | Fullscreen |
| → | Forward 5 sec |
| ← | Backward 5 sec |

---

# Tech Stack

- HTML5 Video API
- HLS.js
- FFmpeg
- Docker
- Nginx
- JavaScript ES Modules

---

# Future Improvements

- Subtitle support
- Cloud deployment
- Picture-in-picture mode
- Analytics dashboard
- Thumbnail previews