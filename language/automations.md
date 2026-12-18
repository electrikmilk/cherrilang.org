---
title: Automations
layout: default
parent: Documentation
nav_order: 21
---

# Automations
{: .no_toc }

{: .warning }
This syntax only applies to devices running Apple platforms (iOS, macOS, etc.) version 27 or greater. Additionally, automations must be enabled manually upon import, as well as other internal settings like "Notify", as these are not embedded in the Shortcut data.

Define personal automation triggers so your Shortcut runs on its own, without needing to configure the automation entirely manually in the Shortcuts app.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Syntax

```cherri
#trigger identifier value
```
{: .no-preview }

| Part | Description |
|---|---|
| `identifier` | The trigger type. See [Trigger Types](#trigger-types) below. |
| `value` | The parameter for that trigger. Its format depends on `identifier`. |

Add more than one `#trigger` directive to fire the automation from multiple events.

```cherri
#trigger wifi joined
#trigger bluetooth connect

alert("Connected")
```

## Trigger types

### Screenshot

Fires when a screenshot is taken. `value` is a comma-separated list of where the screenshot is saved.

- `photos`
- `files`
- `clipboard`

```cherri
#trigger screenshot photos, files

alert("Screenshot taken")
```

### Battery level

Fires when the battery reaches a given percentage. `value` is a whole number.

```cherri
#trigger battery 30

alert("Battery is at 30%")
```

#### Above or below a level

New in Cherri 3
{: .label .label-cherri-3 }

Start `value` with `>` to fire when the battery rises above the level, or `<` when it falls below it.

```cherri
#trigger battery >80
#trigger battery <20

alert("Check your battery")
```

### Stage manager

Fires when Stage Manager is toggled. `value` is one of:

- `on`
- `off`
- `both`

```cherri
#trigger stageManager on

alert("Stage Manager turned on")
```

### Wi-Fi

Fires when the device joins or disconnects from a Wi-Fi network. `value` is one of:

- `joined`
- `disconnected`
- `both`

```cherri
#trigger wifi joined

alert("Joined a Wi-Fi network")
```

### Bluetooth

Fires when a Bluetooth device connects or disconnects. `value` is one of:

- `connect`
- `disconnect`
- `both`

```cherri
#trigger bluetooth connect

alert("Bluetooth device connected")
```

### External display

Fires when an external display connects or disconnects. `value` is one of:

- `connect`
- `disconnect`
- `both`

```cherri
#trigger display connect

alert("External display connected")
```

### Charger

Fires when the device is connected to or disconnected from a charger. `value` is one of:

- `connect`
- `disconnect`
- `both`

```cherri
#trigger charger connect

alert("Charger connected")
```

{: .note }
Cherri 2.4 named this trigger `charging`.

### Keyboard

New in Cherri 3
{: .label .label-cherri-3 }

Fires when a keyboard connects or disconnects. `value` is one of:

- `connect`
- `disconnect`
- `both`

```cherri
#trigger keyboard connect

alert("Keyboard connected")
```

### CarPlay

New in Cherri 3
{: .label .label-cherri-3 }

Fires when CarPlay connects or disconnects. `value` is one of:

- `connect`
- `disconnect`
- `both`

```cherri
#trigger carplay connect

alert("CarPlay connected")
```

### Airplane mode

New in Cherri 3
{: .label .label-cherri-3 }

Fires when Airplane Mode is turned on or off. `value` is one of:

- `on`
- `off`
- `both`

```cherri
#trigger airplaneMode on

alert("Airplane Mode turned on")
```

### Low power mode

New in Cherri 3
{: .label .label-cherri-3 }

Fires when Low Power Mode is turned on or off. `value` is one of:

- `on`
- `off`
- `both`

```cherri
#trigger lowPowerMode on

alert("Low Power Mode turned on")
```

### iPhone Duo

New in Cherri 3
{: .label .label-cherri-3 }

Fires when iPhone Duo is opened or closed. `value` is one of:

- `open`
- `closed`
- `either`

```cherri
#trigger duo open

alert("iPhone Duo opened")
```
