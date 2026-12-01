---
title: Actions
layout: default
parent: Documentation
has_children: true
nav_order: 1
---

# Actions

Actions in Cherri are intended to be easier to use, as in some cases, single actions have been split up into multiple
actions to reduce the number of arguments and complexity. Some arguments are optional, and some are required.

Actions can be used just like you would call a function in another language

```cherri
alert("Hello, Cherri!")
```

## Inline action and function calls

New in Cherri 3
{: .label .label-cherri-3 }

You can use an action or [function](/language/functions) call inline as an argument to an action. The inline call runs first, and its output is used as the argument.

```cherri
#include 'actions/text'

function greet(text name): text {
    output("Hello, {@name}!")
}

alert(uppercase("Hello, Cherri!"))
alert(greet("Cherri"))
```

## Standard Actions

Below are categories of standard Shortcut actions currently supported. Keep in mind that actions in each category, other than the basic actions, need to be included.

[Please report incomplete or non-working actions](https://github.com/electrikmilk/cherri/issues)

## Reading an Action's Signature

Each action page shows a call signature like this:

```cherri
downloadURL(text url, dictionary! ?headers): variable
```
{: .no-preview }

| Part | Meaning |
|---|---|
| `?` before the name | The argument is optional. |
| `!` after the type | The argument requires a literal value — passing a reference here throws a compiler error. |
| `&` before the type | A [content reference](/language/references) can be passed to this argument. |
| `...` before the name | The argument accepts multiple values. |
| `name = value` | The default value used when the argument is omitted. |
| `: type` after `()` | The type of value the action outputs, if any. |

## Can I contribute actions, even non-standard actions?

Yes, it's not very hard!

[Learn more about contributing actions](/compiler/actions)
