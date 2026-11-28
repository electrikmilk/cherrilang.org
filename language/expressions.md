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
