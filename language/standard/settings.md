---
title: Settings
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 18
---

# Settings Actions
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
> #include 'actions/settings'
> ```

### Set Stage Manager

```cherri
setStageManager(bool status, bool ?showDock = true, bool ?showRecentApps = true)
```
{: .no-preview }

---

### Toggle Stage Manager

```cherri
toggleStageManager(bool ?showDock = true, bool ?showRecentApps = true)
```
{: .no-preview }

## Appearance

### Set Appearance to Dark

```cherri
darkMode()
```
{: .no-preview }

---

### Set Appearance to Light

```cherri
lightMode()
```
{: .no-preview }

---

### Toggle Appearance

```cherri
toggleAppearance()
```
{: .no-preview }

## Device

### Set Brightness

```cherri
setBrightness(float brightness)
```
{: .no-preview }

---

### Set Volume

```cherri
setVolume(float volume)
```
{: .no-preview }

## Display

### Set Night Shift

```cherri
setNightShift(bool status)
```
{: .no-preview }

---

### Set True Tone

```cherri
setTrueTone(bool status)
```
{: .no-preview }

---

### Toggle Night Shift

```cherri
toggleNightShift()
```
{: .no-preview }

---

### Toggle True Tone

```cherri
toggleTrueTone()
```
{: .no-preview }

## Notifications

### Get Focus Mode

Get the current Focus Mode.

```cherri
getFocusMode()
```
{: .no-preview }

---

### Set Focus Mode

Set a default focus mode on or off. If setting to on, optionally set until with optional arguments for time or event.

```cherri
enum focusModes {
    'Do Not Disturb',
    'Personal',
    'Work',
    'Sleep',
    'Driving',
}

enum focusUntil {
    'Turned Off',
    'Time',
    'I Leave',
    'Event Ends',
}

setFocusMode(focusModes ?focusMode = "Do Not Disturb", focusUntil ?until = "Turned Off", text ?time, variable ?event)
```
{: .no-preview }

---

### Toggle Do Not Disturb

```cherri
toggleDND()
```
{: .no-preview }

---

### Toggle Focus Mode

Toggle a focus mode.

```cherri
enum focusModes {
    'Do Not Disturb',
    'Personal',
    'Work',
    'Sleep',
    'Driving',
}

toggleFocusMode(focusModes ?focusMode = "Do Not Disturb")
```
{: .no-preview }

---

### Turn Off Do Not Disturb

```cherri
DNDOff()
```
{: .no-preview }

---

### Turn On Do Not Disturb

```cherri
DNDOn()
```
{: .no-preview }

## Wallpaper

### Get Wallpaper

Get current device wallpaper.

```cherri
getWallpaper()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

**Requires version 16.2 or later.**

---

### Get Wallpapers

Get device wallpapers.

```cherri
getAllWallpapers(): array
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

**Requires version 16.2 or later.**

---

### Set Wallpaper

Sets the device wallpaper to `input`.

```cherri
setWallpaper(variable input)
```
{: .no-preview }

## Wireless

### Set Bluetooth

```cherri
setBluetooth(bool status)
```
{: .no-preview }

---

### Set Cellular Data

```cherri
setCellularData(bool status)
```
{: .no-preview }

---

### Set Wifi

```cherri
setWifi(bool status)
```
{: .no-preview }

---

### Toggle Bluetooth

```cherri
toggleBluetooth()
```
{: .no-preview }

### Toggle Cellular Data

```cherri
toggleCellularData()
```
{: .no-preview }

---

### Toggle Wifi

```cherri
toggleWifi()
```
{: .no-preview }
## Multitasking

### Set Multitasking Mode

```cherri
setMultitaskingMode(bool ?automaticallyShowAndHideDock = true)
```
{: .no-preview }

---

### Set Stage Manager Multitasking Mode

Set the multitasking mode to Stage Manager. Applies to iPadOS and macOS only.

```cherri
setStageManagerMultitasking(bool ?automaticallyShowAndHideDock, bool ?showRecentApps)
```
{: .no-preview }

**Requires version 26 or later.**

---

### Set Windowed Multitasking Mode

Set the multitasking mode to windowed. Applies to iPadOS and macOS only.

```cherri
setWindowedMultitasking(bool ?automaticallyShowAndHideDock)
```
{: .no-preview }

**Requires version 26 or later.**

---

### Get Multitasking Mode

Get the current multitasking mode.

```cherri
getMultitaskingMode(): text
```
{: .no-preview }

**Requires version 26 or later.**
