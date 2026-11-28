---
title: Raw Actions
layout: default
parent: Documentation
nav_order: 17
---

# Raw Actions
{: .no_toc }

You can write a singular definition of an action with custom parameters not defined inside Cherri, in Cherri.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## Defining an action

Actions are primarily composed of an identifier and, optionally, parameters. To add an action to your Shortcut raw,
provide a string of the action `WFWorkflowActionIdentifier`. Then, optionally provide a dictionary for each of the
required `WFWorkflowActionParameters` of the action.

```cherri
rawAction("is.workflow.actions.alert", {
     "WFAlertActionMessage": "Hello, world!",
     "WFAlertActionCancelButtonShown": false
})
```

This defines an alert action with the message `Hello World!`. This action is already defined in Cherri using the
`alert()` action. Still, this example demonstrates a simple way actions not implemented in Cherri can be used.

However, there is an alternative called [action definitions](/language/action-definitions), which creates reusable
action definitions in the same way as the standard actions.

## Parsing Shortcut Data

To find the identifier and parameters for an action from a Shortcut not implemented in Cherri,
see [parsing out action data from a raw Shortcut](/faq#how-do-i-use-non-standard-actions).

## Variable values

Some action parameters only support a variable as input, not text. To pass a variable value to one of these parameters,
use the variable or constant directly as the parameter value.

```cherri
@file = ShortcutInput
rawAction("is.workflow.actions.documentpicker.save", {
     "WFInput": @file
})
```

Again, just like with the `alert()` action, there is already a `saveFile()` action; this is only an example.

Only use a bare variable for parameters that only support variable input. An inline variable reference in a string, like
`"{@file}"`, is inserted as text.

{: .note }
This replaces the `"${@variable}"` syntax for passing a variable value to a raw action from previous versions.

### Form request file fields

New in Cherri 3
{: .label .label-cherri-3 }

The `formRequest()` action also sends a bare variable in its `body` as a file.
See [file fields](/language/standard/web#file-fields).
