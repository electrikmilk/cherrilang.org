---
title: Shortcuts
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 19
---

# Shortcuts Actions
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
> #include 'actions/shortcuts'
> ```

### Create Shortcut Link

Create an iCloud link to a Shortcut.

```cherri
createShortcutLink(variable shortcut)
```
{: .no-preview }

---

### Get Shortcut Detail

Get a detail about a Shortcut.

```cherri
enum shortcutDetail {
    'Folder',
    'Icon',
    'Action Count',
    'File Size',
    'File Extension Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
}

getShortcutDetail(variable shortcut, shortcutDetail detail)
```
{: .no-preview }

---

### Get Shortcuts

Get all of the Shortcuts on the device.

```cherri
getShortcuts(): array
```
{: .no-preview }

---

### Make Shortcut

Create a shortcut.

```cherri
makeShortcut(text name, bool ?open = true)
```
{: .no-preview }

**Requires version 16.4 or later.**

---

### Open Shortcut

Open a shortcut in the Shortcuts app.

```cherri
openShortcut(text shortcutName)
```
{: .no-preview }

---

### Run Self

Run the current Shortcut with optional output.

```cherri
runSelf(variable output)
```
{: .no-preview }

---

### Run Shortcut

Run Shortcut with name `shortcutName`, providing it with `input`.

```cherri
run(text shortcutName, variable input)
```
{: .no-preview }

---

### Search Shortcuts

Search the users Shortcuts.

```cherri
searchShortcuts(text query)
```
{: .no-preview }

**Requires version 16.4 or later.**
