---
title: Documents
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 7
---

# Documents Actions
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
> #include 'actions/documents'
> ```

### Convert to USDZ

```cherri
convertToUSDZ(variable file)
```
{: .no-preview }

## Archives

### Extract Archive

Extract files from the archive `file`.

```cherri
extractArchive(variable file)
```
{: .no-preview }

---

### Make Archive

Create an archive of `files` named `name` in `format`.

```cherri
enum archiveFormat {
    '.zip',
    '.tar.gz',
    '.tar.bz2',
    '.tar.xz',
    '.tar',
    '.gz',
    '.cpio',
    '.iso',
}

makeArchive(variable files, archiveFormat ?format = ".zip", text ?name)
```
{: .no-preview }

## Books

### Add to Books

Add `input` to books. `input` is expected to be a PDF or epub file.

```cherri
addToBooks(variable input)
```
{: .no-preview }

## Editing

### Markup

Opens document in a markup editor.

```cherri
markup(variable document)
```
{: .no-preview }

## Files & Folders

### Append File

Append text to a file.

```cherri
appendToFile(text filePath, &variable text)
```
{: .no-preview }

---

### Create Folder

Create a folder within the Shortcuts folder or within a `#ref` to a folder.

```cherri
createFolder(text path, &variable ?folder)
```
{: .no-preview }

---

### Delete Files

Delete a file or multiple files.

```cherri
deleteFiles(&variable input, bool ?immediately = false)
```
{: .no-preview }

---

### File Size

Returns the size of a file.

```cherri
enum fileSizeFormat {
    'Closest Unit',
    'Bytes',
    'Kilobytes',
    'Megabytes',
    'Gigabytes',
    'Terabytes',
    'Petabytes',
    'Exabytes',
    'Zettabytes',
    'Yottabytes',
}

fileSize(text file, fileSizeFormat format)
```
{: .no-preview }

---

### Filter Files

Filter the provided files with various filters.

```cherri
enum filesSortBy {
    'File Size',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
    'Random',
}

enum fileOrderings {
    'Smallest First',
    'Biggest First',
    'Latest First',
    'Oldest First',
    'A to Z',
    'Z to A',
}

filterFiles(variable files, number ?limit, filesSortBy ?sortBy, fileOrderings ?orderBy)
```
{: .no-preview }

---

### Get File

Get file from a path in the Shortcuts folder or within a `#ref` to a folder.

```cherri
getFile(text path, &variable ?folder, bool ?errorIfNotFound = true)
```
{: .no-preview }

---

### Get File Detail

Get a detail about a file.

```cherri
enum fileDetail {
    'File Size',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
}

getFileDetail(variable file, fileDetail detail)
```
{: .no-preview }

---

### Get File From Folder

Get a file from a folder. Prepend path with a `~` to access the home folder on macOS.

```cherri
getFileFromFolder(text folder, text path, bool ?errorIfNotFound = true)
```
{: .no-preview }

---

### Get File Link

Get a link for the provided file.

```cherri
getFileLink(variable file)
```
{: .no-preview }

---

### Get Folder Contacts

Get contents of folder.

```cherri
getFolderContents(variable folder, bool ?recursive = false)
```
{: .no-preview }

---

### Get Parent Directory

Get the parent directory of the input directory.

```cherri
getParentDirectory(&variable input)
```
{: .no-preview }

---

### Get Selected

```cherri
getSelectedFiles()
```
{: .no-preview }

---

### Label File

Label a file.

```cherri
enum fileLabel {
    'red',
    'orange',
    'yellow',
    'green',
    'blue',
    'purple',
    'gray',
}

labelFile(variable file, fileLabel color)
```
{: .no-preview }

---

### Open File

Open a file.

```cherri
openFile(&variable file, bool ?askWhenRun = false)
```
{: .no-preview }

---

### Prepend File

Prepend text to a file.

```cherri
prependToFile(text filePath, &variable text)
```
{: .no-preview }

---

### Rename File

```cherri
rename(&variable file, text newName)
```
{: .no-preview }

---

### Reveal in Finder

```cherri
reveal(&variable files)
```
{: .no-preview }

---

### Save File

Save contents to a file at the specified path.

```cherri
saveFile(text path, &variable content, bool ?overwrite = false)
```
{: .no-preview }

---

### Save File Prompt

Prompt the user to choose a location to save the file.

```cherri
saveFilePrompt(variable file, bool ?overwrite = false)
```
{: .no-preview }

---

### Select File

Prompt the user to select one or optionally multiple files.

```cherri
selectFile(bool ?selectMultiple = false)
```
{: .no-preview }

---

### Select Folder

Prompt the user to select one or optionally multiple folders.

```cherri
selectFolder(bool ?selectMultiple = false)
```
{: .no-preview }

### Get Folder Contents

Get contents of a folder.

```cherri
getFolderContents(&variable folder, bool ?recursive = false)
```
{: .no-preview }

---

### File

Insert a `#ref` to a file.

```cherri
file(&variable file): variable
```
{: .no-preview }

## Notes

### Append Note

Append text to a note.

```cherri
appendNote(text note, text input)
```
{: .no-preview }

---

### Append Note Section

New in Cherri 3
{: .label .label-cherri-3 }

Append text to the `section` of a note.

```cherri
appendNoteSection(text note, text section, text input)
```
{: .no-preview }

---

### Filter Notes

New in Cherri 3
{: .label .label-cherri-3 }

Get notes from the Notes library, sorted by `sortBy` in `orderBy` order, up to `limit` notes.

```cherri
enum notesSortBy {
    'Creation Date',
    'Folder',
    'Last Modified Date',
    'Name',
    'Random',
}

enum notesOrderings {
    'Latest First',
    'Oldest First',
    'A to Z',
    'Z to A',
    'Ascending',
    'Descending',
}

filterNotes(notesSortBy ?sortBy, notesOrderings ?orderBy, number ?limit): array
```
{: .no-preview }

---

### Open Note

Open note in the Notes app.

```cherri
openNote(variable note)
```
{: .no-preview }

---

### Prepend Note Section

New in Cherri 3
{: .label .label-cherri-3 }

Prepend text to the `section` of a note.

```cherri
prependNoteSection(text note, text section, text input)
```
{: .no-preview }

---

### Show Quick Note

Show quick note.

```cherri
showQuickNote()
```
{: .no-preview }

## Printing

### Print

Print input to a printer.

```cherri
print(variable input)
```
{: .no-preview }

## QR Codes

### Make QR Code

```cherri
enum QRCodeErrorCorrection {
    'Low',
    'Medium',
    'Quartile',
    'High',
}

makeQRCode(text input, QRCodeErrorCorrection ?errorCorrection = "Medium", color ?foregroundColor = color(0.0, 0.0, 0.0, 1.0), color ?backgroundColor = color(2.0, 2.0, 2.0, 1.0))
```
{: .no-preview }
