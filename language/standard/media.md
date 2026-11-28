---
title: Media
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 12
---

# Media Actions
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
> #include 'actions/media'
> ```

### Search App Store

```cherri
searchAppStore(text query)
```
{: .no-preview }

---

### Show In iTunes

```cherri
showIniTunes(variable product)
```
{: .no-preview }

---

### Take Screenshot

```cherri
takeScreenshot(bool ?mainMonitorOnly = false)
```
{: .no-preview }

## Audio

### Encode Audio

Encode audio to a different format and/or speed.

```cherri
enum audioFormats {
    'M4A',
    'AIFF',
}

enum audioSpeeds {
    '0.5X',
    'Normal',
    '2X',
}

encodeAudio(variable audio, audioFormats ?format = "M4A", audioSpeeds ?speed = "Normal")
```
{: .no-preview }

---

### Play Audio

Play a sound.

```cherri
playSound(variable input)
```
{: .no-preview }

---

### Record Audio

Prompt the user to record audio.

```cherri
enum audioQuality {
    'Normal',
    'Very High',
}

enum audioStart {
    'On Tap',
    'Immediately',
}

recordAudio(audioQuality ?quality = "Normal", audioStart ?start = "On Tap")
```
{: .no-preview }

## Camera

### Take Photo

Prompt the user to start recording a video.

```cherri
enum cameraOrientation {
    'Front',
    'Back',
}

enum videoQuality {
    'Low',
    'Medium',
    'High',
}

enum recordingStart {
    'On Tap',
    'Immediately',
}

takeVideo(cameraOrientation ?camera = "Front", videoQuality ?quality = "High", recordingStart ?recordingStart = "Immediately")
```
{: .no-preview }

---

### Take Photo

Prompt the user to take one or more photos.

```cherri
takePhoto(number ?count = 1, bool ?showPreview = true)
```
{: .no-preview }

## Metadata

### Set Media Metadata

```cherri
setMetadata(variable media, variable ?artwork, text ?title, text ?artist, text ?album, text ?genre, text ?year)
```
{: .no-preview }

---

### Strip Media Metadata

```cherri
stripMediaMetadata(variable media)
```
{: .no-preview }

## Podcasts

### Get Podcast Detail

```cherri
enum podcastDetail {
    'Feed URL',
    'Genre',
    'Episode Count',
    'Artist',
    'Store ID',
    'Store URL',
    'Artwork',
    'Artwork URL',
    'Name',
}

getPodcastDetail(variable podcast, podcastDetail detail)
```
{: .no-preview }

---

### Get Podcasts

Get users podcasts.

```cherri
getPodcasts()
```
{: .no-preview }

---

### Play Podcast

```cherri
playPodcast(variable podcast)
```
{: .no-preview }

---

### Search Podcasts

```cherri
searchPodcasts(text query)
```
{: .no-preview }

## Shazam

### Get Shazam Detail

Get a detail about a Shazam result.

```cherri
enum shazamDetail {
    'Apple Music ID',
    'Artist',
    'Title',
    'Is Explicit',
    'Lyrics Snippet',
    'Lyric Snippet Synced',
    'Artwork',
    'Video URL',
    'Shazam URL',
    'Apple Music URL',
    'Name',
}

getShazamDetail(variable input, shazamDetail detail)
```
{: .no-preview }

---

### Start Shazam

Prompt the user to play music for Shazam to recognize. Returns Shazam result.

```cherri
startShazam(bool ?show = true, bool ?showError = true)
```
{: .no-preview }

## Video Editing

### Encode Video

Encode a video to a different format, size and/or speed.

```cherri
enum encodeVideoSizes {
    '640×480',
    '960×540',
    '1280×720',
    '1920×1080',
    '3840×2160',
    'HEVC 1920×1080',
    'HEVC 3840x2160',
    'ProRes 422',
}

enum encodeVideoSpeeds {
    '0.5X',
    'Normal',
    '2X',
}

encodeVideo(variable video, encodeVideoSizes ?size = "Passthrough", encodeVideoSpeeds ?speed = "Normal", bool ?preserveTransparency = false)
```
{: .no-preview }

---

### Trim Video

Prompts the user to trim the video.

```cherri
trimVideo(variable video)
```
{: .no-preview }

## Voice Memos

### Search Voice Memos

```cherri
searchVoiceMemos(text search): array
```
{: .no-preview }
