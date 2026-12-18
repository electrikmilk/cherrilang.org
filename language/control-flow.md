---
title: Control Flow
layout: default
parent: Documentation
nav_order: 7
---

# Control Flow
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## If/Otherwise

Use the following syntax:

```cherri
@intVar = 5
if @intVar > 6 {

} else {

}
```

If statements are not required to contain the else statement, but do require the ending curly brace, as in other
languages.

The first operand of a condition cannot be a literal value. The second can optionally be a variable.

### Action calls in conditions

New in Cherri 3
{: .label .label-cherri-3 }

Either operand of a condition can be an action call. The action runs before the `if` statement.

```cherri
@items = list("a", "b", "c")
if count(@items) > 2 {
    alert("More than 2 items")
}
```

### Else if

New in Cherri 3
{: .label .label-cherri-3 }

Chain conditions with `else if`, which compiles to the Otherwise If conditional in Shortcuts. You can chain as many
`else if` branches as you need.

```cherri
@intVar = 5
if @intVar > 6 {
    alert("Greater than 6")
} else if @intVar > 3 {
    alert("Greater than 3")
} else if @intVar > 1 {
    alert("Greater than 1")
} else {
    alert("1 or less")
}
```

{: .important }
`else if` requires version 27 or later. Using it with a lower minimum version is an error.

An `else if` condition can use values that need their own action, like action calls and expressions.

```cherri
@items = list("a", "b", "c")
if count(@items) == 1 {
    alert("One item")
} else if count(@items) + 1 > 3 {
    alert("More than 2 items")
}
```

{: .warning }
These actions run before the `if` statement, so they run even when an earlier branch is taken. To run one only when the
earlier conditions are false, nest an `if` statement inside `else`.

### Conditional Operators

- `==` Is
- `!=` Is Not
- `contains` Contains
- `!contains` Does Not Contain
- `beginsWith` Begins With
- `endsWith` Ends With
- `>` Greater Than
- `>=` Greater or Equal
- `<` Less Than
- `<=` Less or Equal
- `isToday` For date comparisons, check if a date is today.

These operators also work outside of `if` statements, to create [conditional values](/language/expressions#conditional-values)
like ternaries.

### Has Value/Does Not

For these conditional operators, you can compare the reference, or if checking for no value, prepend with a `!`.

```cherri
@variable: text
/* Has Any Value */
if @variable {

}
/* Does not have any value */
if !@variable {

}
```

### Between

This checks if `intVar` is between `5` and `7`.

```cherri
@intVar = 5
if @intVar <> 5 7 {

}
```

### Multiple Conditions

You can use multiple conditions by separating each condition with the same logical operator:

- `&&` And
- `||` Or

To be clear, this is a limitation of how this has been implemented in Shortcuts; only "Any" (`||`) or "All" (`&&`) are allowed for logical comparison of conditions.

```cherri
@textVar = "test"
@intVar = 1
if @textVar == "test" && @intVar == 1 {
    // ...
}

if @textVar == "test" || @intVar == 1 {
    // ...
}
```

## Loops

The index of `repeat` and the item and index of `for` are constants, so reference them without `@`. They can only be used inside their loop.

### Repeat

Use the following syntax:

```cherri
@items: array
repeat i for 6 {
    @items += "Item {i}"
}
```

**Example:**

```cherri
repeat i for 20 {
	const divThree = i % 3
	const divFive = i % 5
	if divThree == 0 && divFive == 0 {
		alert("FizzBuzz")
    }
	if divThree == 0 && divFive != 0 {
		alert("Fizz")
    }
	if divFive == 0 && divThree != 0 {
		alert("Buzz")
    }
	if divThree != 0 && divFive != 0 {
		alert("{i}")
    }
}
```

The number of repetitions can also be a variable, as long as it evaluates to a number.

### Repeat With Each

Use the following syntax:

```cherri
@items = list("item 1","item 2","item 3")
for item in @items {
    alert(item)
}
```

`list` must be an iterable variable.

To also get the position of the item, name an index after the item, separated with a comma. The index starts at 1.

```cherri
@items = list("item 1","item 2","item 3")
for item, position in @items {
    alert("{position}: {item}")
}
```

{: .important }
The item and the index need different names.

### Nested loops

Shortcuts numbers the index and item of a loop after how deeply the loop is nested in other loops, whether they are `repeat` or `for` loops. The index of a `repeat` inside of a `for` is the second index, not the index of the `for`. Cherri does this for you, so each name refers to the loop it was declared in.

```cherri
@letters = list("a", "b", "c")
for letter, position in @letters {
    repeat count for 2 {
        alert("{letter} {position} {count}")
    }
}
```

A name can be used again by another loop, as it is only known inside its own loop.

### Repeat Globals

The globals `RepeatIndex` and `RepeatItem` are still available, but it is recommended to use the variables that `repeat` and `for` create, as the globals always refer to the outermost loop.

## Nesting

`if/else`, `repeat`, `for`, and `menu` can all be nested inside each other and vice versa.

## Automatic nothing actions at the end

The `nothing()` actions are automatically added to the ending block of any statement. This ensures the control flow block does not store any output to reduce memory usage.

## Control Flow Output

Prepend an `if`, `menu`, `repeat`, or `for` statement with a constant or variable assignment to assign the output for later use.

Conditionals can be used to create conditional output to a reference:

```cherri
#include 'actions/network'

@deviceModel = "{Device['Device Model']}"
const connectionName = if @deviceModel == "iPhone" {
    getCellularDetail("Carrier Name")
} else {
    getWifiDetail("Network Name")
}

show("{connectionName}")
```

Menus can be used almost like a switch statement but with user input:

```cherri
#include 'actions/device'
#include 'actions/sharing'

const deviceDetail = menu "Get Device Detail" {
    item "Battery":
        getBatteryLevel()
    item "Clipboard":
        getClipboard()
}

show("{deviceDetail}")
```

Repeat and For will accumulate an array using the returned values.

```cherri
const repeated = repeat i for 6 {
    number(i)
}

show("{repeated}")
```

```cherri
@items = ["Item 1", "Item 2", "Item 3"]
const map = for item in @items {
    number(item)
}

show("{map}")
```

### Assign to a variable

New in Cherri 3
{: .label .label-cherri-3 }

Control flow output can be assigned to a variable, which sets the variable to the output when the statement ends.

```cherri
@x = 5
@label = "none"
@label = if @x > 3 {
    text("big")
} else {
    text("small")
}

show("{@label}")
```

The output type of control flow is not known, so it cannot be used with `+=`, `-=`, `*=` or `/=`.

### Single line

The whole statement can be written on one line, which works for constants and variables.

```cherri
@x = 5
const size = if @x > 3 { text("big") } else { text("small") }

show("{size}")
```
