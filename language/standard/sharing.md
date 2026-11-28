---
title: Sharing
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 18
---

# Sharing Actions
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
> #include 'actions/sharing'
> ```

### Share

Prompt the user to share `input`.

```cherri
share(variable input)
```
{: .no-preview }

## AirDrop

### AirDrop

Prompt the user to AirDrop `input`.

```cherri
airdrop(variable input)
```
{: .no-preview }

---

### Set AirDrop Receiving

Set the AirDrop receiving setting.

```cherri
enum airdropReceivingStates {
    'No One',
    'Contacts Only',
    'Everyone',
}

setAirdropReceiving(airdropReceivingStates ?state = "Everyone")
```
{: .no-preview }

## Clipboard

### Get Clipboard

Get the contents of the clipboard.

```cherri
getClipboard()
```
{: .no-preview }

---

### Set Clipboard

Set the contents of the clipboard.

```cherri
setClipboard(variable value, bool ?local = false, text ?expire)
```
{: .no-preview }

## Email & SMS Messaging

### Find Conversation

Find SMS/iMessage conversation.

```cherri
findConversation(text search)
```
{: .no-preview }

---

### Find Email

Find email.

```cherri
findEmail(text search)
```
{: .no-preview }

---

### Find Message

Find SMS/iMessage message.

```cherri
findMessage(text search)
```
{: .no-preview }

---

### Send Email

Send an email to a contact.

```cherri
sendEmail(variable contact, text from, text subject, text body, bool ?prompt = true, bool ?draft = false)
```
{: .no-preview }

---

### Send Message

Send an SMS/iMessage to a contact.

```cherri
sendMessage(variable contact, text message, bool ?prompt = true)
```
{: .no-preview }

## QR Code

### Make QR Code

New in Cherri 3
{: .label .label-cherri-3 }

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

---

### Scan QR or Barcode

New in Cherri 3
{: .label .label-cherri-3 }

Scan a QR code or barcode using the camera.

```cherri
scanCode(): variable
```
{: .no-preview }

---

### Scan QR or Barcode in Image

New in Cherri 3
{: .label .label-cherri-3 }

Scan a QR code or barcode in `image`.

```cherri
scanCodeInImage(variable image): variable
```
{: .no-preview }
