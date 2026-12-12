# AudioDock
Windows desktop app for saving YouTube videos and playlists as ordered MP3 collections.

<img width="1289" height="878" alt="image" src="https://github.com/user-attachments/assets/9eab23dd-40a5-4b04-bb70-c8e5513e4de6" />


## Run
Install Node.js, yt-dlp and FFmpeg (including ffprobe) on PATH, then:

```
npm install
npm start
```

Paste a link, select Playlist or Single video, choose an output folder and bitrate, then Convert & Download. Play `playlist.m3u8` in a player such as VLC. Failed/private/unavailable tracks remain visible; Retry unfinished retries them. Cancel preserves completed files. History is stored in Electron's user-data folder. The app processes one collection at a time.

## Build and test
```
npm test
npm run dist
```
The portable Windows executable is produced in `dist`. yt-dlp and FFmpeg must also be installed on the destination computer. Update yt-dlp when YouTube changes its extraction requirements. Private playlists are supported through an optional Netscape-format YouTube cookies file. Select it using Select cookies file before downloading. Selection is held only for the current app session; Disconnect stops its use but does not delete the original file. yt-dlp may update the selected cookie file. Do not share it or commit it to git. Export instructions: https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies . Expired cookies must be exported again. Browser cookie extraction is not supported. Bitrate selection does not improve source quality. Conversion has an indeterminate indicator because FFmpeg conversion percentage is not available through this integration.

Download content you have permission to save.

