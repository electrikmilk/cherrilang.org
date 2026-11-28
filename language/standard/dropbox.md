---
title: Dropbox
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 8
---

# Dropbox Actions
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
> #include 'actions/dropbox'
> ```

### Append to Dropbox File

New in Cherri 3
{: .label .label-cherri-3 }

Append text to a Dropbox text file at `filePath`. Requires user to setup Dropbox account in Shortcuts app.

```cherri
appendDropboxFile(text filePath, text input, bool ?onNewLine = false)
```
{: .no-preview }

---

### Get Dropbox File

New in Cherri 3
{: .label .label-cherri-3 }

Get the file at `path` in Dropbox. Requires user to setup Dropbox account in Shortcuts app.

```cherri
getDropboxFile(text path, bool ?errorIfNotFound = true)
```
{: .no-preview }

---

### Prepend to Dropbox File

New in Cherri 3
{: .label .label-cherri-3 }

Prepend text to a Dropbox text file at `filePath`. Requires user to setup Dropbox account in Shortcuts app.

```cherri
prependDropboxFile(text filePath, text input, bool ?onNewLine = false)
```
{: .no-preview }

---

### Save File to Dropbox

Save a file to Dropbox. Requires user to setup Dropbox account in Shortcuts app.

```cherri
saveToDropbox(variable file, text path, bool ?overwrite = false)
```
{: .no-preview }

---

### Save File to Dropbox Prompt

Prompt to save a file to Dropbox. Requires user to setup Dropbox account in Shortcuts app.

```cherri
saveToDropboxPrompt(variable file, bool ?overwrite = false)
```
{: .no-preview }

---

### Select Dropbox File

New in Cherri 3
{: .label .label-cherri-3 }

Prompt the user to select one or optionally multiple files from Dropbox, starting at `initialPath`. Requires user to setup Dropbox account in Shortcuts app.

```cherri
selectDropboxFile(text ?initialPath, bool ?selectMultiple = false)
```
{: .no-preview }
