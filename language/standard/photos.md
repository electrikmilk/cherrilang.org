---
title: Photos
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 16
---

# Photos Actions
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
> #include 'actions/photos'
> ```

### Create Album

```cherri
createAlbum(text name, variable ?images)
```
{: .no-preview }

---

### Delete Photos

```cherri
deletePhotos(variable photos)
```
{: .no-preview }

---

### Get Last Import

```cherri
getLastImport()
```
{: .no-preview }

---

### Get Latest Bursts

```cherri
getLatestBursts(number count)
```
{: .no-preview }

---

### Get Latest Live Photos

```cherri
getLatestLivePhotos(number count)
```
{: .no-preview }

---

### Get Latest Photos

```cherri
getLatestPhotos(number count, bool ?includeScreenshots = true)
```
{: .no-preview }

---

### Get Latest Screenshots

```cherri
getLatestScreenshots(number count)
```
{: .no-preview }

---

### Get Latest Videos

```cherri
getLatestVideos(number count)
```
{: .no-preview }

---

### Remove Photo from Album

```cherri
removeFromAlbum(variable photo, text album)
```
{: .no-preview }

---

### Rename Album

```cherri
renameAlbum(variable album, text newTitle)
```
{: .no-preview }

---

### Save Photo to Album

```cherri
savePhoto(variable image, text ?album = "Recents")
```
{: .no-preview }

---

### Search Photos

```cherri
searchPhotos(text criteria): array
```
{: .no-preview }

---

### Select Photos

Prompt the user to select from their photo library.

```cherri
selectPhotos(bool ?selectMultiple = false)
```
{: .no-preview }
