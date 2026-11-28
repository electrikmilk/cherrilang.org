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

### Delete Albums

New in Cherri 3
{: .label .label-cherri-3 }

Delete albums.

```cherri
deleteAlbums(variable albums)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Delete Photos

```cherri
deletePhotos(variable photos)
```
{: .no-preview }

---

### Enhance Photos

New in Cherri 3
{: .label .label-cherri-3 }

Auto enhance photos.

```cherri
enhancePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Favorite Photos

New in Cherri 3
{: .label .label-cherri-3 }

Add photos to Favorites.

```cherri
favoritePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Find Albums

New in Cherri 3
{: .label .label-cherri-3 }

Find albums, optionally ordered by creation date and limited.

```cherri
enum albumOrderings {
    'Oldest First',
    'Latest First',
}

findAlbums(albumOrderings ?orderBy, number ?limit)
```
{: .no-preview }

**Requires version 27 or later.**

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

### Hide Photos

New in Cherri 3
{: .label .label-cherri-3 }

Hide photos.

```cherri
hidePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Open Photo

New in Cherri 3
{: .label .label-cherri-3 }

Open a photo in the Photos app.

```cherri
openPhoto(variable photo)
```
{: .no-preview }

**Requires version 27 or later.**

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

---

### Unenhance Photos

New in Cherri 3
{: .label .label-cherri-3 }

Remove the auto enhancement from photos.

```cherri
unenhancePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Unfavorite Photos

New in Cherri 3
{: .label .label-cherri-3 }

Remove photos from Favorites.

```cherri
unfavoritePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Unhide Photos

New in Cherri 3
{: .label .label-cherri-3 }

Unhide photos.

```cherri
unhidePhotos(variable photos)
```
{: .no-preview }

**Requires version 27 or later.**
