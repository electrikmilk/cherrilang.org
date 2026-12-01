---
title: Best Practices
layout: default
parent: Documentation
nav_order: 22
---

# Best Practices & Tips
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## Efficiency

Notes on creating memory-efficient Shortcuts at runtime in Cherri.

### Clear unused outputs

If an action produces an output you will not use, consider adding the `nothing()` action after it. This will clear the current output, reducing runtime memory.

This is done automatically for statements, such as if/else, menu, etc. to clear their output.

### Pre-defined arrays may be slow

Here is an example of a pre-defined array.

```cherri
@someArray = ["Test", 5, {}, 8]
```

Here is what happens in the preview. The **Set Variable** action sets `someArray` with no value. Then each value gets its own action, which is input into an **Add to Variable** action to add it to `someArray`. The variable now holds multiple values, so you can use it with the `for` statement, for instance.

This array compiles to 10 actions: a **Nothing** action and a **Set Variable** action, then a value action and an **Add to Variable** action for each of its four values. A dictionary compiles to 2, a **Dictionary** action and a **Set Variable** action, however many items it holds.

Shortcuts runs a Dictionary action in one step, but for an array it has to add each pre-defined value one at a time. Unless you are unable to use a dictionary (which you can trust will be faster), be careful declaring large pre-defined arrays. With many large values (multiple dictionaries, etc.), this may impact runtime performance.

This does not impact creating an empty array and adding values to it later in your Shortcut. It applies to arrays pre-defined, or added to, at the top of your Shortcut, which may then take slightly longer to start or perform actions.

## Small Shortcut File Size

Notes on reducing the action count and file size of compiled Shortcuts.

### Use constants

Using constants when applicable allows you to reference the output of an action instead of assigning it to a variable. For every variable you never mutate the value of, you can reduce your Shortcut by 1 action. This is not a lot if you have one variable, but it adds up the more variables you add to a Shortcut.

```cherri
const immutable = 5
show("{immutable}")
```

Setting a value that will never change to a variable uses more actions and likely more memory at runtime to store the variable. Use the existing output of an action, do not assign it to a variable unless you will need to modify the output.

```cherri
@mutable = 5
show("Number result: {@mutable}")
```

The constant compiles to two actions, **Number** and **Show Result**. The variable compiles to three, because it also needs a **Set Variable** action.

### Call actions inline

New in Cherri 3
{: .label .label-cherri-3 }

Calling an action inline as the argument of another action uses its output directly, the same as a constant, so no variable is needed. It compiles to the same actions as assigning the output to a constant, and one fewer than assigning it to a variable.

```cherri
#include 'actions/text'

alert(uppercase("text"), "Title")
```

### Combine calculations into one expression

New in Cherri 3
{: .label .label-cherri-3 }

An expression with more than one operation compiles to a single Calculate Expression action. Writing each operation as its own step creates an action for every step.

```cherri
const a = 2
const b = 3

/* 1 action for the whole calculation */
const oneAction = a * b + 5

/* 2 actions, one for each step */
const product = a * b
const twoActions = product + 5
```

### Default or optional values

If an action has an optional argument and/or default value, avoid filling it in unless you need to specify a value. If you must fill it in to set the value of an argument after it, use `nil` as the value instead. The argument is not written to the Shortcut, resulting in a smaller Shortcut.

Keep in mind, `nil` does not make the value of that argument empty. Shortcuts will use its own default value for the argument.

### Declare empty variables without an empty text value

Declaring a variable with an empty text value, or only a text type, creates a Text action. Declaring it with no value, with `nil`, or with an empty array creates a smaller Nothing action instead.

```cherri
/* creates a Text action */
@text = ""
@typedText: text

/* create a Nothing action, but no value type is set */
@var
@nilVar = nil

/* creates a Nothing action, and sets the type to array */
@array = []
```

## Fast compilation

Notes on ensuring your Cherri code compiles as quickly as possible.

### Use raw text when possible

[Raw text](types#raw-text) literals skip string interpolation other than escaped single quotes, so they compile faster than standard text literals when the text would otherwise contain variable references. Text without any variable references compiles no faster as raw text. They can be used as a substitute anywhere text can be used, and other than those limitations on contents should behave identically.

### Include only what you use

Includes you do not use do not change the compiled Shortcut, but they still add to compile time. Only include the standard library categories you call actions from.

### Skip signing while you iterate

Signing takes much longer than compiling a small Shortcut. Use `--skip-sign` while you iterate. It writes an unsigned Shortcut named `NAME_unsigned.shortcut`. Compile without it when you are ready to open or share the Shortcut.

```bash
cherri file.cherri --skip-sign
```
