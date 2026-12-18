---
title: Types
layout: default
parent: Documentation
nav_order: 4
---

# Types
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## Value Types

### Text

```cherri
@variable = "text"
@text = "text {@variable} \n"
```

Text literals support the interpolation of variables and escape characters.

**Standard escaped characters interpolated:**

- `\"` double quote
- `\n` new line
- `\t` tab
- `\\` backslash

For example:

```cherri
@multi = "multi\nline\ntext"
```

Multiline text is also supported, however:

```cherri
@multi = "multi
line
text"
```

### Raw Text

```cherri
@raw = 'i\'m text'
```

Raw text cancels out interpolation, except for escaped single quotes. As a result, they compile faster than standard text literals when the text would otherwise contain variable references.

### Number

```cherri
@number = 42
```

### Float

```cherri
@float = 0.5
```

### Expression

Expressions are numeric values or variable references that are separated by any of the following arithmetic operators:

- `+` Add
- `-` Subtract
- `*` Multiply
- `/` Divide
- `%` Modulus

```cherri
@expression = 54 + (6 * 7)
@number = 42
@number = 54 * @number + (6 * 7)
@expression = @number + @number
```

Only two operands will compile to a **Math** action:

```cherri
@expression = 54 + 6
```

#### Action calls

New in Cherri 3
{: .label .label-cherri-3 }

Expressions can contain action calls. See [Operators](/language/operators#action-calls) for expressions used inside other statements.

### Boolean

Booleans translate to a number value of `1` for `true` and `0` for `false`.

```cherri
@boolVarTrue = true
@boolVarFalse = false
```

Booleans can be used in conditionals.

```cherri
@boolVarTrue = true
if @boolVarTrue == true {
    /* ... */
}
```

### Dictionary

You can declare a dictionary using JSON-like syntax.

```cherri
/* Empty dictionaries */
@x: dictionary
@y = {}

@text = "text"
@dictionary = {
    "key1": "value {@text}",
    "key2": 5,
    "key3": true,
    "key5": @text,
    "key4": [
        "item1",
        "item 2",
        "item3",
    ]
}
```

You can access a dictionary value by key:

```cherri
@dictionary = {}

// allows for variable references
getValue(@dictionary, "key")

// must be a raw string, so no variable references are allowed.
@value = @dictionary['key']
```

You can also get all of the keys or values in a dictionary using the `getKeys()` and `getValues()` [dictionary actions](/language/standard/basic#dictionaries).

```cherri
@dictionary = {"key1": "value1", "key2": "value2"}

@keys = getKeys(@dictionary)
@values = getValues(@dictionary)
```

#### Inline values

New in Cherri 3
{: .label .label-cherri-3 }

Dictionary values can be inline action and function calls, and variable and constant references.

```cherri
#include 'actions/text'

function greet(text name): text {
    output("Hello, {@name}!")
}

@name = "Cherri"
const version = 3

@info = {
    "name": @name,
    "version": version,
    "greeting": greet(@name),
    "uppercase": uppercase(@name)
}
```

### Array

An array is a variable that has been or will be populated with multiple iterable values.

```cherri
/* Empty arrays */
@x: array
@y = []

@int = 42
@array = [5, "test", {"test":5}, "{@int}"]

/* Add a value to the array variable */
@array += "another test"
```

You can use the [`for`](control-flow#repeat-with-each) statement to iterate over the values contained in the array variable.

```cherri
@items = ["Item 1", "Item 2"]
for item in @items {
    /* ... */
}
```

{: .note }
A [`list()`](/language/standard/scripting#list) action result outputs an array, but only text values can be used.

You can easily append to an array using the `+=` syntax.

```cherri
@x: array
@x += 5
```

So `@x` now contains a new item with a number value of `5`.

You can get items from an array using the [list actions](/language/standard/basic#lists), such as `getFirstItem()`, `getLastItem()`, or to get a specific item `getListItem()`.

```cherri
@array = ["Item 1", "Item 2", "Item 3"]

@first = getFirstItem(@array)
@second = getListItem(@array, 2)
```

Items in an array or added to an array cannot be removed. If you need a new array of items, iterate the array using `for`  and add only specific items using a conditional to a new array.

#### Inline values

New in Cherri 3
{: .label .label-cherri-3 }

Array items can be inline action and function calls, and variable and constant references.

```cherri
#include 'actions/text'

function greet(text name): text {
    output("Hello, {@name}!")
}

@name = "Cherri"
const version = 3

@items = [@name, version, greet(@name), uppercase(@name)]
```

#### Multiple lines

New in Cherri 3
{: .label .label-cherri-3 }

Arrays can span multiple lines, and the last item can be followed by a comma.

```cherri
@items = [
    "Item 1",
    "Item 2",
]
```

#### Insert at an index

New in Cherri 3
{: .label .label-cherri-3 }

iOS 27 added new list actions, so you can now insert an item into an array at a specific index using `insertListItem()`.

```cherri
@array = ["Item 1", "Item 3"]
insertListItem(@array, "Item 2", 2)
```

{: .important }
Shortcuts starts counting indexes at 1.

### Variable

A variable is a type of value that can be accepted for a custom action or defined action argument. For functions, this means not coercing the value to any type. For defined actions, it means the value should always be handled as a variable when compiling the value for actions that have a parameter that does not accept only a variable value.

### Action Result

Actions have output types. View the [actions](/language/actions) documentation to check the output type of an action, or use the `--action=` argument in the CLI.

```cherri
#include 'actions/calendar'
#include 'actions/contacts'
#include 'actions/location'
#include 'actions/web'

@urls = url("https://apple.com","https://google.com")
@list = list("Item 1","Item 2","Item 3")
@email = emailAddress("test@test.org")
@phone = phoneNumber("(555) 555-5555")
@date = date("October 5, 2022")
@location = getCurrentLocation()
```

### Quantity

A quantity pairs a numeric value with a unit string. Actions that take duration, size, or similar measured arguments use this type.

```cherri
qty(number value, text unit)
```
{: .no-preview }

```cherri
#include 'actions/calendar'

adjustDate("October 5, 2022", "Add", qty(3, "hr"))
```

The unit string must match what the action expects. See each action's parameter definition for accepted units.

Quantity values support comparison operators in conditionals:

```cherri
#include 'actions/calendar'

@elapsed = currentDate()
if @elapsed > qty(30, "sec") {
    /* ... */
}
```

### Enumerations

Some parameters have an `enum` type, which only accepts a fixed set of string values. Enumerations are declared in code and used as parameter types in [action definitions](/language/action-definitions#arguments) and [functions](/language/functions#defining-arguments); see [enumerations](/language/enums). They are not value types, so they cannot be used to declare a variable.

Prefix an enum type with `#` in an action definition parameter to make it a quantity field value, with the enum values as the units. This is not supported in functions.

### Color

Some actions use a color type for a value. 

```cherri
color foreground = color(1.0, 0.0, 0.0, 1.0)
```
{: .no-preview }

Arguments defined as:

```cherri
color(float red = 0.0, float green 0.0, float blue = 0.0, float alpha = 1.0)
```
{: .no-preview }

### Empty

You can declare a variable with no value

```cherri
@empty
```

Or more explicitly, set the value as `nil`

```cherri
@empty = nil
```

You can use `nil` just about anywhere to cancel out an optional value.

However, if, due to the value being optional, it has a default, it will be set to its default, not empty.

`nil` can skip an argument that is optional to set an argument after it.

```cherri
@media = nil
setMetadata(media, nil, "Title")
```
{: .no-preview }

`nil` is also faster to compile than empty text `""`, array, etc.

## Type Declaration

You can declare a variable with a type but no initial value.

This is particularly useful for creating a variable and then appending to it, then using it with an action that expects that type of value.

Setting a variable's value type explicitly also compiles faster than having to infer the types from empty values like `""`, `[]`, or `{}`.

```cherri
@t: text
@num: number
@list: array
@obj: dictionary
@boolean: bool
@reference: variable
@real: float

@builder: text
for item in @list {
    @builder += "{item}"
}

/* This would have thrown an error if `@builder` was not of type text. */
show(@builder)
```

The following types may be used:

- `text` (default: `""`)
- `number` (default: `0`)
- `bool` (default: `false`)
- `dictionary` (default: `{}`)
- `array` (default: `[]`)
- `var` (variable reference)
- `float`

## Type Coercion

You can do the following type coercions. See [value types](#value-types) and [content item types](#content-item-types) for available value types you can coerce to.

### Text

```cherri
@var = 5
@textVar = @var.text
```

To coerce another value to text, simply reference it as an inline variable just as you would in Shortcuts.

```cherri
@var = 5
@textVar = "{@var}"
```

Or you can use...

```cherri
#include 'actions/text'

@var = 5
@textVar = getText(@var)
```

Or if you need to set the text value explicitly to a variable:

```cherri
@n = 5
const var = number(@n)
@textVar = text("{var}")
```

### Number

```cherri
@var = "5"
@textVar = @var.number
@inlineVar = "{@var.number}"
```

```cherri
@textVar = "5"
@numVar = getNumbers(@textVar)
```

The `number()` action should only coerce another value to a number, as an integer produces the same output.

```cherri
@textVar = "5"
@numVar = number(@textVar)
```

### Dictionary

```cherri
@var
@textVar = getDictionary(@var)
```

### Content Item Types

Any type from the [Content Item Types](#content-item-types) table can be used as a coercion suffix, not just `text` and `number`.

```cherri
@var
@contact = @var.contact
@dated = @var.date
@linked = @var.url
@img = @var.image
@doc = @var.file
```

This also composes with dictionary key access:

```cherri
@dictionary = {"Count": "5"}
@getAs = @dictionary['Count'].number
```

## Content Item Types

There is a concept of data types in Shortcuts known as a "content item".

These are defined in Shortcuts, for example, `WFAppStoreAppContentItem`.

In Cherri, they are shortened into singular names.

These types can be used for coercion, input, and output types.

| Type 	| Content Item Type 	|
|:-------------|:------------------|
| app 	| WFAppStoreAppContentItem 	|
| article 	| WFArticleContentItem 	|
| contact 	| WFContactContentItem 	|
| date 	| WFDateContentItem 	|
| email 	| WFEmailAddressContentItem 	|
| folder 	| WFFolderContentItem 	|
| file 	| WFGenericFileContentItem 	|
| image 	| WFImageContentItem 	|
| itunes 	| WFiTunesProductContentItem 	|
| location 	| WFLocationContentItem 	|
| maplink 	| WFDCMapsLinkContentItem 	|
| media 	| WFAVAssetContentItem 	|
| pdf 	| WFPDFContentItem 	|
| phonenumber 	| WFPhoneNumberContentItem 	|
| richtext 	| WFRichTextContentItem 	|
| webpage 	| WFSafariWebPageContentItem 	|
| text 	| WFStringContentItem 	|
