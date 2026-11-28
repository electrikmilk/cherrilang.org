---
title: Expressions
layout: default
parent: Documentation
nav_order: 6
---

# Expressions
{: .no_toc }

New in Cherri 3
{: .label .label-green }

Use expressions, action calls and variables almost anywhere a value is expected.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Expressions anywhere

An expression can start with a variable, a constant, a group in parentheses or an action call, with no parentheses needed around the whole expression.

```ruby
@base = 5
const five = 5

const fromVariable = @base + 3
const fromConstant = five + 3
const grouped = (@base + 5) * 2
```

Use an expression wherever a value is expected, including action arguments, conditions, repeat counts, and array and dictionary items.

```ruby
@base = 5

const asArgument = number(@base + 1)

if @base + 1 > 5 {
    show("Greater")
}

repeat i for @base + 1 {
    show("{i}")
}

@values = [@base + 1, @base + 2]
@totals = {"total": @base + 1}
```

Compound assignment accepts a variable, an expression or an action call as its value.

```ruby
@base = 5
@words = list("a", "b", "c")

@total = 3
@total += @base
@total -= 1 + 1
@total *= count(@words)
```

See [Operators](/language/operators) for every arithmetic and assignment operator.

## Inline action calls

Call an action inside an expression, an action argument, an array or a dictionary. Cherri adds the action just before the statement and uses its output.

```ruby
#include 'actions/text'

@words = list("a", "b", "c")

const nextCount = count(@words) + 1
const upper = uppercase(text("hello"))

@items = ["a", text("b")]
@labels = {"label": text("hello")}
```

## Variables in arrays and dictionaries

Use variables and constants as items in arrays and as values in dictionaries.

```ruby
@name = "item"
const label = text("const item")

@items = [@name, label]
@records = [{"value": @name}]
```
