---
title: Device
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 6
---

# Device Actions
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
> #include 'actions/device'
> ```

### Get Device Detail

Get a detail about current device.

```cherri
enum deviceDetail {
    'Device Name',
    'Device Hostname',
    'Device Model',
    'Device Is Watch',
    'System Version',
    'Screen Width',
    'Screen Height',
    'Current Volume',
    'Current Brightness',
    'Current Appearance',
    'Device Is Locked',
}

getDeviceDetail(deviceDetail detail)
```
{: .no-preview }

---

### Get On-Screen Content

Get the content currently on-screen.

```cherri
getOnScreenContent()
```
{: .no-preview }

---

### Get Orientation

Get the current orientation of the device.

```cherri
getOrientation(): text
```
{: .no-preview }

---

### Get Selected Text

New in Cherri 3
{: .label .label-cherri-3 }

Get the text currently selected.

```cherri
getSelectedText(): text
```
{: .no-preview }

Requires version 27 or later.

---

### Lock Screen

Lock the device screen.

```cherri
lockScreen()
```
{: .no-preview }

Requires version 17 or later.

---

### Reboot

Power off the device, then power it on again.

```cherri
reboot()
```
{: .no-preview }

Requires version 17 or later.

---

### Set Airplane Mode

```cherri
setAirplaneMode(bool status)
```
{: .no-preview }

---

### Shut Down

Power off the device.

```cherri
shutdown()
```
{: .no-preview }

Requires version 17 or later.

---

### Toggle Airplane Mode

```cherri
toggleAirplaneMode()
```
{: .no-preview }

---

### Vibrate Device

Vibrate the device. Only applies to Apple devices with the haptic engine.

```cherri
vibrate()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

### Show Control Center

Open the control center on the device.

```cherri
showControlCenter()
```
{: .no-preview }

---

### Set Alarm Volume

New in Cherri 3
{: .label .label-cherri-3 }

Set the volume of alarms and timers.

```cherri
setAlarmVolume(float volume)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

Requires version 27 or later.

---

### Set Alert Volume

New in Cherri 3
{: .label .label-cherri-3 }

Set the volume of alerts and system sounds.

```cherri
setAlertVolume(float volume)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

Requires version 27 or later.

---

### Set Ringtone Volume

New in Cherri 3
{: .label .label-cherri-3 }

```cherri
setRingtoneVolume(float volume)
```
{: .no-preview }

---

### Set Volume

```cherri
setVolume(float volume)
```
{: .no-preview }

---

### Toggle On Flashlight

Toggle the flashlight on the device with optional brightness setting.

```cherri
toggleFlashlight(float ?brightness = 0.5)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Turn Off Flashlight

Turn off the flashlight on the device.

```cherri
flashlightOff()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Turn On Flashlight

Turn on the flashlight on the device with optional brightness setting.

```cherri
flashlightOn(float ?brightness = 0.5)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

---

### Get Current App

New in Cherri 3
{: .label .label-cherri-3 }

Get the current app.

```cherri
getCurrentApp()
```
{: .no-preview }

Requires version 26 or later.

---

### Get Current Visible App

New in Cherri 3
{: .label .label-cherri-3 }

Get the current visible apps.

```cherri
getVisibleApps()
```
{: .no-preview }

Requires version 26 or later.
## Battery

### Connected to Charger

Determines if the device is currently connected to a charger.

```cherri
connectedToCharger(): bool
```
{: .no-preview }

Requires version 16.2 or later.

---

### Get Battery Level

Get the current level of charge of the device battery.

```cherri
getBatteryLevel()
```
{: .no-preview }

---

### Is Charging

Determines if the device is currently charging.

```cherri
isCharging(): bool
```
{: .no-preview }

Requires version 16.2 or later.

---

### Charge Limit

Returns the current charge limit of the device battery.

```cherri
getChargeLimit(): number
```
{: .no-preview }

Requires version 26 or later.

---

### Set Low Power Mode

```cherri
setLowPowerMode(bool status)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Toggle Low Power Mode

```cherri
toggleLowPowerMode()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

## Screen Time

### Get Website & App Activity

```cherri
enum deviceUsageType {
    'all',
    'app',
    'website',
}

enum usageDuration {
    'today',
    'yesterday',
    'lastWeek',
    'thisWeek',
    'thisMonth',
    'thisYear',
    'specifiedDay',
    'inBetween',
}

getDeviceUsage(deviceUsageType ?usageType = "all", variable ?device, usageDuration ?during = "today", text ?startTime, text ?startTime)
```
{: .no-preview }
## Apps

### Hide App

Hide an app.

```cherri
hideApp(text appID)
```
{: .no-preview }

---

### Hide Apps

Hide multiple apps. Allows exception.

```cherri
hideAllApps(text ...?except)
```
{: .no-preview }

---

### Kill All Apps

{: .warning }
This will quit all the apps running on the device without asking to save changes!

Kills all apps. Allows exceptions.

```cherri
killAllApps(text ...?except)
```
{: .no-preview }

---

### Kill App

{: .warning }
This will not ask to save changes!

Kill an app.

```cherri
killApp(text appID)
```
{: .no-preview }

---

### Open App

Open an app.

```cherri
openApp(text appID)
```
{: .no-preview }

---

### Quit All Apps

Quits all apps. Allows exceptions.

```cherri
quitAllApps(text ...?except)
```
{: .no-preview }

---

### Quit App

Quit an app.

```cherri
quitApp(text appID)
```
{: .no-preview }

---

### Split Apps

Split apps across the screen.

```cherri
enum appSplitRatio {
    'half',
    'thirdByTwo',
}

splitApps(text firstAppID, text secondAppID, appSplitRatio ?ratio = "half")
```
{: .no-preview }

## Connectivity

### Set Airplane Mode

```cherri
setAirplaneMode(bool status)
```
{: .no-preview }

---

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

### Toggle Airplane Mode

```cherri
toggleAirplaneMode()
```
{: .no-preview }

---

### Toggle Bluetooth

```cherri
toggleBluetooth()
```
{: .no-preview }

---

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

## Display

### Get Orientation

Get the current orientation of the device.

```cherri
getOrientation(): text
```
{: .no-preview }

---

### Set Brightness

```cherri
setBrightness(float brightness)
```
{: .no-preview }

---

### Set Orientation Lock

```cherri
setOrientationLock(bool status)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Toggle Orientation Lock

```cherri
toggleOrientationLock()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

## Passwords

### Search Passwords

Searches passwords in the Passwords app.

```cherri
searchPasswords(text query)
```
{: .no-preview }

## Personal Hotspot

### Set Personal Hotspot

```cherri
setHotspot(bool status)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Toggle Personal Hotspot

```cherri
toggleHotspot()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

## System

### Dismiss Siri

Dismisses Siri.

```cherri
dismissSiri()
```
{: .no-preview }

---

### Return to Home Screen

Returns to the device home screen.

```cherri
returnToHomescreen()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**
