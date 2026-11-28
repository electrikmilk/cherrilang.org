---
title: Music
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 13
---

# Music Actions
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

{: .note }
> To use actions in this category, use this include statement:
>
> ```
> #include 'actions/music'
> ```

### Add to Music

Add music to library.

```cherri
addToMusic(variable songs)
```
{: .no-preview }

---

### Get Current Song

Gets the currently playing song.

```cherri
getCurrentSong()
```
{: .no-preview }

---

### Get Music Detail

Get a detail about a song.

```cherri
enum musicDetail {
    'Title',
    'Album',
    'Artist',
    'Album Artist',
    'Genre',
    'Composer',
    'Date Added',
    'Media Kind',
    'Duration',
    'Play Count',
    'Track Number',
    'Disc Number',
    'Album Artwork',
    'Is Explicit',
    'Lyrics',
    'Release Date',
    'Comments',
    'Is Cloud Item',
    'Skip Count',
    'Last Played Date',
    'Rating',
    'File Path',
    'Name',
}

getMusicDetail(variable music, musicDetail detail)
```
{: .no-preview }

---

### Play Music

Set music to play with modes for shuffle and repeat.

```cherri
enum shuffleMode {
    'Off',
    'Songs',
}

enum repeatMode {
    'None',
    'One',
    'All',
}

playMusic(&variable music, shuffleMode ?shuffle, repeatMode ?repeat)
```
{: .no-preview }

---

### Select Music

Prompt the user to select music.

```cherri
selectMusic(bool ?selectMultiple = false)
```
{: .no-preview }

## Playback

### Clear Up Next

Clear the queue.

```cherri
clearUpNext()
```
{: .no-preview }

---

### Pause

Press pause.

```cherri
pause()
```
{: .no-preview }

---

### Play

Press play.

```cherri
play()
```
{: .no-preview }

---

### Play Next

Add music to play next in the queue.

```cherri
playNext(variable music)
```
{: .no-preview }

---

### Play Next

Add music to the end of the queue.

```cherri
playLater(variable music)
```
{: .no-preview }

---

### Seek

Seek the currently playing media.

```cherri
enum timeDuration {
    'hr',
    'min',
    'sec',
}

enum seekBehavior {
    'To Time',
    'Forward By',
    'Backward By',
}

seek(timeDuration ?timeInterval = qty(0, "sec"), seekBehavior ?behavior = "To Time")
```
{: .no-preview }

---

### Skip Back

Go to the previous song.

```cherri
skipBack()
```
{: .no-preview }

---

### Skip Forward

Go to the next song.

```cherri
skipFwd()
```
{: .no-preview }

---

### Toggle Play/Pause

```cherri
togglePlayPause()
```
{: .no-preview }

## Playlists

### Add to Playlist

```cherri
addToPlaylist(text playlistName, variable songs)
```
{: .no-preview }

---

### Get Playlist

Gets songs from a playlist

```cherri
getPlaylistSongs(variable playlistName): array
```
{: .no-preview }
