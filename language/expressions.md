---
title: Expressions
layout: default
parent: Documentation
nav_order: 6
---

# Expressions
{: .no_toc }

New in Cherri 3
{: .label .label-cherri-3 }

Use expressions, action calls and variables wherever you need a value.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Expressions anywhere

An expression can start with a variable, a constant, a group in parentheses or an action call, with no parentheses needed around the whole expression.

```cherri
@price = 20
const quantity = 3

const fromVariable = @price + 5
const fromConstant = quantity * 2
const grouped = (@price + 5) * quantity
const fromAction = randomNumber(1, 6) + quantity
```

Use an expression wherever a value is expected, including action arguments, conditions, repeat counts, and array and dictionary items.

```cherri
@price = 20
@quantity = 3

const withTax = number(@price * @quantity * 1.1)

if @price * @quantity > 50 {
    alert("Free shipping on this order!", "Nice")
}

repeat i for @quantity + 1 {
    show("Box {i}")
}

@prices = [@price, @price * 2, @price * 3]
@summary = {"subtotal": @price * @quantity, "shipping": @quantity * 2}
```

Compound assignment accepts a variable, an expression or an action call as its value.

```cherri
@score = 10
@bonus = 5
@rolls = [randomNumber(1, 6), randomNumber(1, 6)]

@score += @bonus
@score *= 1 + 1
@score += count(@rolls)
@score -= randomNumber(1, 3)
```

See [Operators](/language/operators) for every arithmetic and assignment operator.

## Inline action calls

Call an action inside an expression, an action argument, an array or a dictionary. Cherri adds the action just before the statement and uses its output.

```cherri
#include 'actions/device'
#include 'actions/math'
#include 'actions/text'

show(uppercase(getDeviceDetail("Device Name")))

const average = round((randomNumber(1, 10) + randomNumber(1, 10)) / 2)

@dice = [randomNumber(1, 6), randomNumber(1, 6), randomNumber(1, 6)]
@device = {"name": getDeviceDetail("Device Name"), "battery": getBatteryLevel()}
```

## Conditional values

New in Cherri 3
{: .label .label-cherri-3 }

Use a condition as a value to set a constant or variable without writing an `if` statement. Cherri compiles it to an **If**
action and uses its output.

### Comparisons

A comparison on its own is the Number `1` when it is true and `0` when it is false. Prefix a variable, constant or action
call with `!` to get `1` when it has no value.

```cherri
@score = 80
@name = ""

const passed = @score >= 60
const unnamed = !@name

if passed == true {
    show("Passed")
}
```

{: .warning }
`0` is still a value, so `if passed` is always true. Compare it instead, like `if passed == true`.

### Ternary

`condition ? value : value` is the first value when the condition is true, otherwise the second. The condition uses the
same [operators as an `if` statement](/language/control-flow#conditional-operators), and a value on its own checks that
it has any value.

```cherri
@score = 80
@name = ""

const grade = @score >= 60 ? "Pass" : "Fail"
const range = @score <> 50 90 ? "Middle" : "Outside"
const greeting = @name ? "Hello, {@name}!" : "Hello!"

alert(@score > 90 && @name ? "Great job!" : "Keep going", grade)
```

Each branch is a single value, such as text, a number, a boolean, a dictionary, a variable, a constant, an action call or
an expression. A branch cannot be an array, `nil`, or another conditional value. Use
[control flow output](/language/control-flow#control-flow-output) for those.

When both branches have the same type, the result has that type. Otherwise,
[coerce it](/language/types#type-coercion) where a type is needed, like `result.text`.

### Nil coalescing

`value ?? fallback` is `value` when it has any value, otherwise `fallback`.

```cherri
#include 'actions/device'

@name = ""

const displayName = @name ?? "Guest"
const device = getDeviceDetail("Device Name") ?? "Unknown device"

show("{displayName} on {device}")
```

The left side cannot be a literal value, a comparison, a `!` negation or `Ask`. The fallback follows the same rules as a
ternary branch, so `??` cannot be chained.

### Where they work

Use conditional values wherever a value is expected, including action arguments, array and dictionary items, compound
assignment and repeat counts.

```cherri
@name = ""
@count = 0

@count += @name ? 2 : 1
@names = [@name ?? "Guest"]

repeat i for @count > 1 ? 3 : 1 {
    show("{i}")
}
```

A conditional value has to be written on one line. It cannot be used inside the `{}` of a string, in parentheses within
an expression, or as a menu item title. Assign it to a constant first.

## Avoid duplicated actions

Writing an expression, ternary or `??` inline saves lines of code, but writing the same one twice adds more actions to the
Shortcut that do the same thing, so the same expression or check runs twice. Assign it to a constant or variable and use
that instead.

```cherri
@score = 80
@name = ""

/* The Shortcut gets two copies of this ternary's actions */
alert(@score >= 60 ? "Pass" : "Fail")
show(@score >= 60 ? "Pass" : "Fail")

/* The Shortcut gets one copy, and both actions use its result */
const grade = @score >= 60 ? "Pass" : "Fail"
alert(grade)
show(grade)

/* The same applies to nil coalescing */
const displayName = @name ?? "Guest"
alert(displayName)
show(displayName)
```

## Variables in arrays and dictionaries

Use variables and constants as items in arrays and as values in dictionaries.

```cherri
#include 'actions/calendar'

@name = "Cherri"
const version = 3
const released = currentDate()

@tags = [@name, "Shortcuts", version]
@release = {"name": @name, "version": version, "date": released, "tags": @tags}
```

In a dictionary passed directly to an action, a variable on its own is passed as a variable value instead of text. For example, `formRequest()` sends it as a file in its `body`.

```cherri
#include 'actions/web'

@photo = ShortcutInput
const title = "Vacation"

formRequest("https://example.com/upload", "POST", {
    "file": @photo,
    "title": "{title}"
})
```

## Variables in raw actions

Use a variable or constant directly as a [raw action](/language/raw-actions) parameter value to pass it as a variable value. An inline reference inside a string, like `"{@message}"`, is still inserted as text.

```cherri
@message = "Hello, world!"
const notes = "# Notes"

rawAction("is.workflow.actions.notification", {
    "WFNotificationActionTitle": @message,
    "WFNotificationActionBody": "Sent from Cherri"
})

rawAction("is.workflow.actions.downloadurl", {
    "WFURL": "https://example.com",
    "WFHTTPMethod": "POST",
    "WFHTTPBodyType": "File",
    "WFRequestVariable": notes
})
```

{: .note }
This replaces the `"${@variable}"` syntax for passing a variable value to a raw action.
