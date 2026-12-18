---
title: Basic
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 3
---

# Basic Actions
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

Actions in this category are automatically included.

### Comment

Add an explicit comment.

```cherri
comment(rawtext text)
```
{: .no-preview }

---

### Count

Returns a count of `type` of items in `input`.

```cherri
enum countType {
    'Items',
    'Characters',
    'Words',
    'Sentences',
    'Lines',
}

count(variable input, countType ?type = "Items"): number
```
{: .no-preview }

---

### Get Object of Class

Get the object of `class` from a variable.

```cherri
getObjectOfClass(text class, variable from)
```
{: .no-preview }

---

### Get Type

Get the type of input.

```cherri
typeOf(variable input): text
```
{: .no-preview }

---

### Nothing

Clear the current output.

```cherri
nothing()
```
{: .no-preview }

---

### Number

Create a number value.

```cherri
number(variable number): number
```
{: .no-preview }

---

### Stop Shortcut

Stops the shortcut.

```cherri
stop()
```
{: .no-preview }

## Control Flow

### Get Variable

New in Cherri 3
{: .label .label-cherri-3 }

Output the value of `variable`. Only intended as the output of a control flow branch, like the decompiled output of a ternary; elsewhere, reference the variable directly.

```cherri
getVariable(variable variable): variable
```
{: .no-preview }

---

### Wait

Wait a specified number of seconds.

```cherri
wait(number seconds)
```
{: .no-preview }

---

### Wait to Return

Wait for the user to return to Shortcuts.

```cherri
waitToReturn()
```
{: .no-preview }

## Notifications

### Alert

Shows an alert with text and optional title and an OK button to proceed.

```cherri
alert(text alert, text ?title)
```
{: .no-preview }

---

### Ask for Input

Ask for input with prompt, with optional inputType and defaultValue.

```cherri
enum inputType {
    'Text',
    'Number',
    'URL',
    'Date',
    'Time',
    'Date and Time',
}

prompt(text prompt, inputType ?inputType = "Text", text ?defaultValue, bool ?multiline = true)
```
{: .no-preview }

---

### Confirm

Shows an alert with text and optional title. It displays an OK button to proceed, and a cancel button that stops the Shortcut.

```cherri
confirm(text alert, text ?title)
```
{: .no-preview }

---

### Show Notification

Shows a custom notification message.

```cherri
showNotification(text body, text ?title, bool ?playSound = true, variable ?attachment)
```
{: .no-preview }

## Output

### Content Graph

Display input as a content graph.

```cherri
contentGraph(variable input)
```
{: .no-preview }

---

### Must Output

Stop and output `output`. Respond with response if there is nowhere to output.

```cherri
mustOutput(text output, text response)
```
{: .no-preview }

---

### Output or Copy to Clipboard

Stop and output `output`. Copy to the clipboard if there is nowhere to output.

```cherri
outputOrClipboard(text output)
```
{: .no-preview }

---

### Quick Look

Preview `input` in Quick Look.

```cherri
quicklook(variable input)
```
{: .no-preview }

---

### Show Result

Show `input`.

```cherri
show(text input)
```
{: .no-preview }

---

### Stop and Output

Stop and output `output`. Do nothing if there is nowhere to output.

```cherri
output(text output)
```
{: .no-preview }

## Search

### Search/Spotlight

Get results from search on iOS or iPadOS, and Spotlight on macOS.

```cherri
search(text query, number ?limit = 5, array ?resultType = [Calendar Events Contacts Mail Messages Notes Photos Reminders Voice Recordings Bookmarks]): array
```
{: .no-preview }
## Dictionaries

### Get Dictionary

Get the dictionary from `input`.

```cherri
getDictionary(variable input): dictionary
```
{: .no-preview }

---

### Get Keys from Dictionary

Get only the keys from the `dictionary`.

```cherri
getKeys(dictionary dictionary): array
```
{: .no-preview }

---

### Get Value from Dictionary

For constants only, otherwise `dictionary['key']` syntax should be used.

```cherri
getValue(dictionary dictionary, text key): variable
```
{: .no-preview }

---

### Get Values from Dictionary

Get only the values from the `dictionary`.

```cherri
getValues(dictionary dictionary): array
```
{: .no-preview }

---

### Set Value in Dictionary

Set the value of `key` to `value` in `dictionary`.

```cherri
setValue(variable dictionary, text key, text value): dictionary
```
{: .no-preview }

---

### Dictionary

New in Cherri 3
{: .label .label-cherri-3 }

Make a dictionary from `items`. Use this to bind an import question to a dictionary, otherwise a dictionary literal should be used.

```cherri
dictionary(dictionary items): dictionary
```
{: .no-preview }

## Items

### Get Name

Get the name of an item.

```cherri
getName(variable item): text
```
{: .no-preview }

---

### Set Name

Set the name of an item.

```cherri
setName(variable item, text name, bool ?includeFileExtension = false)
```
{: .no-preview }

## Lists

### Add List Item

New in Cherri 3
{: .label .label-cherri-3 }

Returns a new list with `item` added to the end of `list`. The original `list` does not change.

```cherri
addListItem(variable list, text item): array
```
{: .no-preview }

Requires version 27 or later.

---

### Choose from List

Prompts the user to choose from a list.

```cherri
chooseFromList(variable list, text ?prompt, bool ?selectMultiple = false, bool ?selectAll = false)
```
{: .no-preview }

---

### Get First Item

Get first item in a list.

```cherri
getFirstItem(variable list): variable
```
{: .no-preview }

---

### Get Last Item

Get the last item in a list.

```cherri
getLastItem(variable list): variable
```
{: .no-preview }

---

### Get List Item

Get item from `list` at `index`. Keep in mind Shortcuts starts counting indexes at 1.

```cherri
getListItem(variable list, number index): variable
```
{: .no-preview }

---

### Get List Items

Get items from a `list` between two indexes. Keep in mind Shortcuts starts counting indexes at 1.

```cherri
getListItems(variable list, number start, number end): array
```
{: .no-preview }

---

### Get Random Item

Get random item from list.

```cherri
getRandomItem(variable list): variable
```
{: .no-preview }

---

### Insert List Item

New in Cherri 3
{: .label .label-cherri-3 }

{: .warning }
Keep in mind Shortcuts starts counting indexes at 1.

Returns a new list with `item` added to `list` at `index`. The original `list` does not change.

```cherri
insertListItem(variable list, text item, number index): array
```
{: .no-preview }

Requires version 27 or later.

---

### List

Create an immutable array of text.

```cherri
list(text ...listItem): array
```
{: .no-preview }

---

### Prepend List Item

New in Cherri 3
{: .label .label-cherri-3 }

Returns a new list with `item` added to the beginning of `list`. The original `list` does not change.

```cherri
prependListItem(variable list, text item): array
```
{: .no-preview }

Requires version 27 or later.

## Numbers

### Format Number

Format number based on decimal place.

```cherri
formatNumber(number number, number ?decimalPlaces = 2): number
```
{: .no-preview }

---

### Get Numbers

Get numbers from input.

```cherri
getNumbers(variable input): number
```
{: .no-preview }

---

### Number

Create a number value.

```cherri
number(variable number): number
```
{: .no-preview }

---

### Random Number

Returns a random number between `min` and `max`.

```cherri
randomNumber(number min, number max): number
```
{: .no-preview }
## Shortcuts

### Run Self

New in Cherri 3
{: .label .label-cherri-3 }

Run the current Shortcut with optional output.

```cherri
runSelf(variable output)
```
{: .no-preview }

---

### Run Shortcut

New in Cherri 3
{: .label .label-cherri-3 }

Run Shortcut with name `shortcutName`, providing it with `input`.

```cherri
run(text shortcutName, variable input)
```
{: .no-preview }
