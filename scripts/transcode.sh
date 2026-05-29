#!/bin/bash

SOURCE="input.mp4"

OUTPUT_DIR="../hls"

mkdir -p $OUTPUT_DIR

echo "Generating 360p..."
ffmpeg -i $SOURCE \
-vf "scale=w=640:h=360:force_original_aspect_ratio=decrease" \
-c:a aac \
-ar 48000 \
-c:v h264 \
-profile:v main \
-crf 23 \
-sc_threshold 0 \
-g 48 \
-keyint_min 48 \
-hls_time 4 \
-hls_playlist_type vod \
-b:v 800k \
-maxrate 856k \
-bufsize 1200k \
-b:a 96k \
-hls_segment_filename $OUTPUT_DIR/360p_%03d.ts \
$OUTPUT_DIR/360p.m3u8

echo "Generating 480p..."
ffmpeg -i $SOURCE \
-vf "scale=w=842:h=480:force_original_aspect_ratio=decrease" \
-c:a aac \
-ar 48000 \
-c:v h264 \
-profile:v main \
-crf 23 \
-sc_threshold 0 \
-g 48 \
-keyint_min 48 \
-hls_time 4 \
-hls_playlist_type vod \
-b:v 1400k \
-maxrate 1498k \
-bufsize 2100k \
-b:a 128k \
-hls_segment_filename $OUTPUT_DIR/480p_%03d.ts \
$OUTPUT_DIR/480p.m3u8

echo "Generating 720p..."
ffmpeg -i $SOURCE \
-vf "scale=w=1280:h=720:force_original_aspect_ratio=decrease" \
-c:a aac \
-ar 48000 \
-c:v h264 \
-profile:v main \
-crf 23 \
-sc_threshold 0 \
-g 48 \
-keyint_min 48 \
-hls_time 4 \
-hls_playlist_type vod \
-b:v 2800k \
-maxrate 2996k \
-bufsize 4200k \
-b:a 128k \
-hls_segment_filename $OUTPUT_DIR/720p_%03d.ts \
$OUTPUT_DIR/720p.m3u8

echo "Generating 1080p..."
ffmpeg -i $SOURCE \
-vf "scale=w=1920:h=1080:force_original_aspect_ratio=decrease" \
-c:a aac \
-ar 48000 \
-c:v h264 \
-profile:v main \
-crf 23 \
-sc_threshold 0 \
-g 48 \
-keyint_min 48 \
-hls_time 4 \
-hls_playlist_type vod \
-b:v 5000k \
-maxrate 5350k \
-bufsize 7500k \
-b:a 192k \
-hls_segment_filename $OUTPUT_DIR/1080p_%03d.ts \
$OUTPUT_DIR/1080p.m3u8

echo "Creating master playlist..."

echo "#EXTM3U" > $OUTPUT_DIR/master.m3u8
echo "#EXT-X-VERSION:3" >> $OUTPUT_DIR/master.m3u8

echo "#EXT-X-STREAM-INF:BANDWIDTH=928000,RESOLUTION=640x360" >> $OUTPUT_DIR/master.m3u8
echo "360p.m3u8" >> $OUTPUT_DIR/master.m3u8

echo "#EXT-X-STREAM-INF:BANDWIDTH=1592000,RESOLUTION=842x480" >> $OUTPUT_DIR/master.m3u8
echo "480p.m3u8" >> $OUTPUT_DIR/master.m3u8

echo "#EXT-X-STREAM-INF:BANDWIDTH=3004000,RESOLUTION=1280x720" >> $OUTPUT_DIR/master.m3u8
echo "720p.m3u8" >> $OUTPUT_DIR/master.m3u8

echo "#EXT-X-STREAM-INF:BANDWIDTH=5384000,RESOLUTION=1920x1080" >> $OUTPUT_DIR/master.m3u8
echo "1080p.m3u8" >> $OUTPUT_DIR/master.m3u8

echo "HLS generation completed!"