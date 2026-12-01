---
title: Import Questions
layout: default
parent: Documentation
nav_order: 11
---

# Import Questions

To define import/setup questions, use the following syntax:

```cherri
#question identifier "Prompt" "Default Value"
```
{: .no-preview }

To assign the question to something, reference the `identifier`. 

However, per Shortcuts, you can only use it once in an action argument. It also cannot be used as an inline variable or variable value.

### Example

Normally, the title of the alert is empty. Shortcuts display question values this way in their native preview. This is because questions are defined outside of the action.

Click on the info circle in the preview and go to the Setup tab to see the defined import/setup question.

```cherri
#question name "Enter Your Name" "Siri"

prompt("Are you sure?")

alert(name, "Hello")
```

## Dictionary default values

New in Cherri 3
{: .label .label-cherri-3 }

The default value can also be a dictionary. A question with a dictionary default must be used in a dictionary argument, and a question with a text default cannot be. The dictionary cannot contain variables or action results.

```cherri
#question settings "Enter the settings" {"url": "", "draft": true}

const config = dictionary(settings)
```
{: .no-preview }

## Storing Question Values

To store the value of a question in a variable, use the action `text()` to store a question in a **Text** action. This is typically not recommended, as a string value is faster and easier, but questions require an action parameter to be bound to.

```cherri
#question store "Question" "Default"

alert("Welcome")

const test = text(store)
```
{: .no-preview }
