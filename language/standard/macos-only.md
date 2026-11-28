---
title: macOS Only
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 10
---

# macOS Only Actions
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
> #include 'actions/mac'
> ```

### Get Apps

Get list of applications.

```cherri
getApps(): array
```
{: .no-preview }

**Only supported on macOS.**

**Requires version 18 or later.**

---

### Make Disk Image

Create a new disk image.

```cherri
makeDiskImage(text name, variable contents, bool ?encrypt = false)
```
{: .no-preview }

**Only supported on macOS.**

**Requires version 15 or later.**

---

### Make Sized Disk Image

Create a new disk image of a specific size.

```cherri
enum storageUnit {
    'bytes',
    'KB',
    'MB',
    'GB',
    'TB',
    'PB',
    'EB',
    'ZB',
    'Y',
}

makeSizedDiskImage(text name, variable contents, storageUnit ?diskSize = qty(1, "GB"), bool ?encrypt = false)
```
{: .no-preview }

**Only supported on macOS.**

**Requires version 15 or later.**

---

### Take Interactive Screenshot

```cherri
enum screenshotSelection {
    'Window',
    'Custom',
}

takeInteractiveScreenshot(screenshotSelection ?selection = "Window")
```
{: .no-preview }

**Only supported on macOS.**

## Device

### Display Sleep

Only puts the Mac display to sleep, device remains awake.

```cherri
displaySleep()
```
{: .no-preview }

**Only supported on macOS.**

**Requires version 17 or later.**

---

### Sleep

Puts the Mac to sleep.

```cherri
sleep()
```
{: .no-preview }

**Only supported on macOS.**

**Requires version 17 or later.**

---

### Start Screensaver

```cherri
startScreensaver()
```
{: .no-preview }

**Only supported on macOS.**

## Scripts

### Run Apple Script

```cherri
runAppleScript(rawtext script, variable ?input)
```
{: .no-preview }

**Only supported on macOS.**

---

### Run JavaScript for Automation

```cherri
runJSAutomation(text script, variable ?input)
```
{: .no-preview }

**Only supported on macOS.**

---

### Run Shell Script

```cherri
runShellScript(text script, variable ?input, text ?shell = "/bin/zsh", text ?inputMode = "to stdin")
```
{: .no-preview }

**Only supported on macOS.**

## Windows

### Get Windows

```cherri
enum windowSorting {
    'Title',
    'App Name',
    'Width',
    'Height',
    'X Position',
    'Y Position',
    'Window Index',
    'Name',
    'Random',
}

enum sortOrder {
    'asc',
    'desc',
}

getWindows(windowSorting ?sortBy, sortOrder ?orderBy, number ?limit)
```
{: .no-preview }

**Only supported on macOS.**

---

### Move Window

Move a window to a defined position.

```cherri
enum windowPosition {
    'Top Left',
    'Top Center',
    'Top Right',
    'Middle Left',
    'Center',
    'Middle Right',
    'Bottom Left',
    'Bottom Center',
    'Bottom Right',
    'Coordinates',
}

moveWindow(variable window, windowPosition position, bool ?bringToFront = true)
```
{: .no-preview }

**Only supported on macOS.**

---

### Resize Window

Resize a window to defined size.

```cherri
enum windowSize {
    'Fit Screen',
    'Top Half',
    'Bottom Half',
    'Left Half',
    'Right Half',
    'Top Left Quarter',
    'Top Right Quarter',
    'Bottom Left Quarter',
    'Bottom Right Quarter',
    'Dimensions',
}

resizeWindow(variable window, windowSize configuration)
```
{: .no-preview }

**Only supported on macOS.**
