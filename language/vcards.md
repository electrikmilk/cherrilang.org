---
title: vCard Menus
layout: default
parent: Documentation
nav_order: 20
---

# vCard Menus
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

You can easily create a vCard Text action using the built-in action `makeVCard()`.

```cherri
makeVCard(text title, text subtitle, text ?base64Image)
```
{: .no-preview }

It uses the arguments at compile time using `title` as the name, the `subtitle` as the `ORG`, and `base64Image` as the `PHOTO`.

## Example

The example below uses this built-in action to make a vCard menu.

```cherri
/* Generate items */
@items = []
repeat i for 3 {
    @items += makeVCard("Title {@i}", "Subtitle {@i}")
}

/* Flatten items to text */
@menuItems = "{@items}"

/* Create contact card file */
@vcf = setName(@menuItems, "menu.vcf")

/* Coerce type to contact */
@contact = @vcf.contact

/* Use chooseFromList to prompt the user with our menu */
@chosenItem = chooseFromList(@contact, "Prompt")

/* chosenItem contains the title of the chosen item */
alert(@chosenItem, "You chose:")
```

## Photo

This accepts base64 encoded image data.

To use a local image file, use the output of the built-in [embedFile()](/language/standard/builtin#base64-encode-file) action to encode that file, then use it in a VCard using a variable reference.

```cherri
#include 'actions/device'

/* (Declared for the demo) */
const batteryIcon = "path/to/image"

/*
#include 'icons.cherri'
* Include icons.cherri contents:
* const batteryIcon = embedFile("path/to/battery.png")
*/

const batteryLevel = getBatteryLevel()

@items: array
@items += makeVCard("Battery Status", "Level: {batteryLevel}", batteryIcon)
```

## Standard Library Action

You can also use the standard library action [`chooseFromVCard()`](/language/standard/stdfunc#choose-from-vcard).

You can use this action in the same way you'd use the `chooseFromList()` action. You just provide it an array of VCards and a prompt.