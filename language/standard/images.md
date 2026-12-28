---
title: Images
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 8
---

# Images Actions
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
> #include 'actions/images'
> ```

## GIFs

### Add To GIF

Add a frame to a GIF.

```cherri
addToGIF(variable image, variable gif, text ?delay = "0.25", bool ?autoSize = true, text ?width, text ?height)
```
{: .no-preview }

---

### Get Image Frames

Get frames from a GIF.

```cherri
getImageFrames(variable image)
```
{: .no-preview }

---

### Make GIF

```cherri
makeGIF(variable input, text ?delay = "0.3", number ?loops, text ?width, text ?height)
```
{: .no-preview }

---

### Make Video From GIF

```cherri
makeVideoFromGIF(variable gif, number ?loops = 1)
```
{: .no-preview }

## Image Editing

### Combine Images

```cherri
enum imageCombineMode {
    'Horizontally',
    'Vertically',
    'In a Grid',
}

combineImages(variable images, imageCombineMode ?mode = "Horizontally", text ?spacing = "0")
```
{: .no-preview }

---

### Convert Image

Convert image to another format, compression quality, and/or remove metadata.

```cherri
enum convertImageFormats {
    'TIFF',
    'GIF',
    'PNG',
    'BMP',
    'PDF',
    'HEIF',
}

convertImage(variable image, convertImageFormats format, float ?quality, bool ?preserveMetadata = true)
```
{: .no-preview }

---

### Convert to JPEG

Convert image to a JPEG.

```cherri
convertToJPEG(variable image, number ?compressionQuality, bool ?preserveMetadata = true)
```
{: .no-preview }

---

### Crop Image

```cherri
enum cropImagePosition {
    'Center',
    'Top Left',
    'Top Right',
    'Bottom Left',
    'Bottom Right',
    'Custom',
}

cropImage(variable image, text ?width = "100", text ?height = "100", cropImagePosition ?position = "Center", text ?customPositionX, text ?customPositionY)
```
{: .no-preview }

---

### Custom Image Mask

Mask an image with a custom image mask.

```cherri
customImageMask(variable image, variable customMaskImage)
```
{: .no-preview }

---

### Custom Image Overlay

Specify custom image overlay configuration.

```cherri
enum customImageOverlayPosition {
    'Center',
    'Top Left',
    'Top Right',
    'Bottom Left',
    'Bottom Right',
    'Custom',
}

customImageOverlay(variable image, variable overlayImage, text ?width, text ?height, text ?rotation = "0", text ?opacity = "100", customImageOverlayPosition ?position = "Center", text ?customPositionX, text ?customPositionY)
```
{: .no-preview }

---

### Extract Image Text

```cherri
extractImageText(variable image): text
```
{: .no-preview }

---

### Flip Image

```cherri
enum flipImageDirection {
    'Horizontal',
    'Vertical',
}

flipImage(variable image, flipImageDirection direction)
```
{: .no-preview }

---

### Get Image Detail

Get a detail about an image.

```cherri
enum imageDetail {
    'Album',
    'Width',
    'Height',
    'Date Taken',
    'Media Type',
    'Photo Type',
    'Is a Screenshot',
    'Is a Screen Recording',
    'Location',
    'Duration',
    'Frame Rate',
    'Orientation',
    'Camera Make',
    'Camera Model',
    'Metadata Dictionary',
    'Is Favorite',
    'File Size',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
}

getImageDetail(variable image, imageDetail detail)
```
{: .no-preview }

---

### Get Images

Detect images in input

```cherri
getImages(variable input): array
```
{: .no-preview }

---

### Make Image from Rich Text

```cherri
makeImageFromRichText(variable pdf, text width, text height)
```
{: .no-preview }

---

### Mask Image

Mask an image with another image.

```cherri
enum maskImageType {
    'Rounded Rectangle',
    'Ellipse',
    'Icon',
}

maskImage(variable image, maskImageType type, text ?radius)
```
{: .no-preview }

---

### Overlay Image

Overlay an image on top of another image.

```cherri
overlayImage(variable image, variable overlayImage)
```
{: .no-preview }

---

### Remove Image Background

```cherri
removeBackground(variable image, bool ?crop = false)
```
{: .no-preview }

---

### Resize Image

```cherri
resizeImage(variable image, text width, text ?height)
```
{: .no-preview }

---

### Resize Image By Longest Edge

```cherri
resizeImageByLongestEdge(variable image, text length)
```
{: .no-preview }

---

### Resize Image By Percent

```cherri
resizeImageByPercent(variable image, text percentage)
```
{: .no-preview }

---

### Rotate Media

Rotate an image or a video

```cherri
rotateMedia(variable media, text degrees)
```
{: .no-preview }

---

### Strip Image Metadata

```cherri
stripImageMetadata(variable image)
```
{: .no-preview }
