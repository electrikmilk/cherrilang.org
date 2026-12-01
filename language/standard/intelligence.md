---
title: Apple Intelligence
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 2
---

# Apple Intelligence Actions
{: .no_toc }

{: .warning }
> These actions will only run on devices that support Apple Intelligence.
>
> The output of Apple Intelligence actions may be unpredictable. Ensure any hard-coded prompts are not overly complex and iteratively test that their output is relatively consistent with what you expect.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

{: .note }
> To use actions in this category, use this include statement:
>
> ```
> #include 'actions/intelligence'
> ```

## Chatbot Example

In this example, we use an LLM action (any LLM action will work) to prompt the LLM to be a helpful assistant initially. The second argument triggers the **Follow Up** feature, essentially allowing the user to continue prompting the model based on the initial prompt.

```cherri
#include 'actions/intelligence'

askCloudLLM("You are a helpful assistant.", true)
```


## Chaining Example

Chain multiple LLMs together to do multiple steps of private inference.

```cherri
#include 'actions/intelligence'

const clipboardSummary = askCloudLLM("Summarize the following text: {Clipboard}")
const topic = askCloudLLM("Return the topic described in the text: {clipboardSummary}")
```

## Image Playground

### Create Image using Image Playground

Generate an Image with a prompt using the Image Playground app.

```cherri
enum imagePlaygroundStyle {
    'animation',
    'illustration',
    'sketch',
    'chatgpt',
    'chatgpt_oil_painting',
    'chatgpt_watercolor',
    'chatgpt_vector',
    'chatgpt_anime',
    'chatgpt_print',
}

enum saveToPlaygroundBehavior {
    'always',
    'askWhenRun',
    'never',
}

generateImage(text prompt, variable ?image, imagePlaygroundStyle ?style = "animation", saveToPlaygroundBehavior ?saveToPlayground = "always")
```
{: .no-preview }

## Language Models

### Ask Cloud Model

Ask a Private Cloud AI model using a prompt. Follow up will open a follow-up prompt to the model. Allow search uses Broad World Knowledge, allowing the model to search the web for up-to-date information.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askModel(text prompt, bool ?followUp = false, bool ?allowSearch = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

Requires version 27 or later.

---

### Ask Cloud Pro Model

Ask a Private Cloud Pro AI model with increased reasoning using a prompt. May require subscription. Follow up will open a follow-up prompt to the model. Allow search uses Broad World Knowledge, allowing the model to search the web for up-to-date information.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askProModel(text prompt, bool ?followUp = false, bool ?allowSearch = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

Requires version 27 or later.

---

### Ask On-Device LLM

Ask an On-Device LLM using a prompt. Follow up will open a follow-up prompt to the model.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askDeviceLLM(text prompt, bool ?followUp = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

---

### Ask On-Device Model

Ask an On-Device LLM using a prompt. Follow up will open a follow-up prompt to the model.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askDeviceModel(text prompt, bool ?followUp = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

Requires version 26 or later.

---

### Ask Chat GPT

Ask Chat GPT using a prompt. Follow up will open a follow-up prompt to the model.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askChatGPT(text prompt, bool ?followUp = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

Requires version 26 or later.

---

### Ask LLM

Ask a Cloud AI model using a prompt. Follow up will open a follow-up prompt to the model.

```cherri
enum LLMModel {
    'Private Cloud Compute',
    'Apple Intelligence on Device',
    'ChatGPT',
}

enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askLLM(text prompt, LLMModel ?model = "Private Cloud Compute", bool ?followUp = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

{: .warning }
Deprecated as of version 26.

---

### Ask Private Cloud Compute LLM

Ask a private cloud compute LLM using a prompt. Follow up will open a follow-up prompt to the model.

```cherri
enum generativeResultType {
    'Text',
    'Number',
    'Date',
    'Boolean',
    'List',
    'Dictionary',
}

askCloudLLM(text prompt, bool ?followUp = false, generativeResultType ?resultType = "Automatic")
```
{: .no-preview }

{: .warning }
Deprecated as of version 26.

## Writing Tools

### Adjust Text Tone

Adjust the tone of the text using Apple Intelligence Writing Tools.

```cherri
enum textTone {
    'friendly',
    'professional',
    'concise',
}

adjustTextTone(text text, textTone tone): text
```
{: .no-preview }

---

### Make List From Text

Generate list from text  using Apple Intelligence Writing Tools.

```cherri
generateList(text text): text
```
{: .no-preview }

---

### Make Table From Text

Generate table from text using Apple Intelligence Writing Tools.

```cherri
generateTable(text text): text
```
{: .no-preview }

---

### Proofread Text

Generate a proofread version of text using Apple Intelligence Writing Tools.

```cherri
generateProofread(text text): text
```
{: .no-preview }

---

### Rewrite Text

Generate a rewritten version of text using Apple Intelligence Writing Tools.

```cherri
generateRewrite(text text): text
```
{: .no-preview }

---

### Summarize Text

Generate a summarized version of text using Apple Intelligence Writing Tools.

```cherri
generateSummary(text text): text
```
{: .no-preview }

---

### Summarize Text Key Points

Generate a summary of key points of text using Apple Intelligence Writing Tools.

```cherri
generateKeyPoints(text text): text
```
{: .no-preview }
