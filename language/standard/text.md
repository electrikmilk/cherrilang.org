---
title: Text
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 21
---

# Text Actions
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
> #include 'actions/text'
> ```

### Define

Returns the definition of the word.

```cherri
define(text word): text
```
{: .no-preview }

---

### Dictation

Transcribes user recorded audio to text, optionally in another language.

```cherri
enum stopListeningTrigger {
    'After Pause',
    'After Short Pause',
    'On Tap',
}

enum language {
    'ar-AE',
    'zh-CN',
    'zh-TW',
    'nl-NL',
    'en-GB',
    'en-US',
    'fr-FR',
    'de-DE',
    'id-ID',
    'it-IT',
    'jp-JP',
    'ko-KR',
    'pl-PL',
    'pt-BR',
    'ru-RU',
    'es-ES',
    'th-TH',
    'tr-TR',
    'vn-VN',
}

listen(stopListeningTrigger ?stopListening = "After Pause", language ?language): text
```
{: .no-preview }

---

### Get Name of Emoji

Detects emoji in the text and returns its name.

```cherri
getEmojiName(text emoji): text
```
{: .no-preview }

---

### Get Text

Get text from input.

```cherri
getText(variable input): text
```
{: .no-preview }

---

### Get Text from Image

```cherri
getTextFromImage(variable image): text
```
{: .no-preview }

---

### Make Spoken Audio

Creates custom spoken audio from text with controls for rate and pitch.

```cherri
makeSpokenAudio(text text, number ?rate, number ?pitch)
```
{: .no-preview }

---

### Speak

Speaks the provided text, optionally in another language.

```cherri
speak(text prompt, bool ?waitUntilFinished = true, text ?language)
```
{: .no-preview }

---

### Transcribe Audio

Transcribes text from the provided audio.

```cherri
transcribeText(variable audio): text
```
{: .no-preview }

**Requires version 17 or later.**

## Regular Expressions

### Get Match Group

Get match group at `index` in `matches`.

```cherri
getMatchGroup(variable matches, number index)
```
{: .no-preview }

---

### Get Match Groups

Get all groups in `matches`.

```cherri
getMatchGroups(variable matches)
```
{: .no-preview }

---

### Match Text

Use regular expressions to match text. Use raw text (single quotes) to match using an regular expression with braces to avoid conflicts with the regular expression syntax.

```cherri
matchText(text regexPattern, text text, bool ?caseSensitive = true)
```
{: .no-preview }

## Rich Text

### Get Rich Text from Markdown

```cherri
getRichTextFromMarkdown(text markdown): text
```
{: .no-preview }

---

### Make HTML

Make HTML from Rich Text.

```cherri
makeHTML(text input, bool ?makeFullDocument = false): text
```
{: .no-preview }

---

### Make Markdown

Make Markdown from Rich Text.

```cherri
makeMarkdown(text richText): text
```
{: .no-preview }

---

### Make Rich Text from HTML

```cherri
getRichTextFromHTML(text html): text
```
{: .no-preview }

## Text Editing

### Alternating Case

Capitalizes the text with alternating case.

```cherri
alternatingCase(text text): text
```
{: .no-preview }

---

### Capitalize

Capitalizes the text with sentence case.

```cherri
capitalize(text text): text
```
{: .no-preview }

---

### Capitalize All

Capitalizes every word in the text.

```cherri
capitalizeAll(text text): text
```
{: .no-preview }

---

### Contains Text

Uses Match Text to check if text is within subject.

```cherri
containsText(text subject, text text, bool ?caseSensitive = true)
```
{: .no-preview }

---

### Correct Spelling

Corrects the spelling of the provided text.

```cherri
correctSpelling(text text): text
```
{: .no-preview }

---

### Join Text

Join text by a combiner.

```cherri
joinText(variable text, text ?glue = "\n"): text
```
{: .no-preview }

---

### Lowercase

Transforms the text to all lowercase.

```cherri
lowercase(text text): text
```
{: .no-preview }

---

### Replace Text

Replace `find` in `subject`, optionally using a regular expression or case insensitive search. Use raw text (single quotes) to match using an regular expression with braces to avoid conflicts with the regular expression syntax.

```cherri
replaceText(text find, text replacement, text subject, bool ?caseSensitive = true, bool ?regExp = false): text
```
{: .no-preview }

---

### Split Text

Split text by a separator.

```cherri
splitText(text text, text ?separator = "\n"): array
```
{: .no-preview }

---

### Title Case

Capitalizes the text with Title Case.

```cherri
titleCase(text text): text
```
{: .no-preview }

---

### Trim Whitespace

Trim any whitespace from the start and end of `text`.

```cherri
trimWhitespace(text text): text
```
{: .no-preview }

---

### Uppercase

Transforms the text to all uppercase.

```cherri
uppercase(text text): text
```
{: .no-preview }
