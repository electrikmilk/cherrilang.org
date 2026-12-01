---
title: Enumerations
layout: default
parent: Documentation
nav_order: 16
---

# Enumerations
{: .no_toc }

Enumerations define a named set of accepted string values for parameters in [action definitions](/language/action-definitions#arguments) and [functions](/language/functions#defining-arguments).

## Table of Contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Syntax

```cherri
enum typeName {
    'Option1',
    'Option2'
}
```
{: .no-preview }

Each value is raw text (single quoted string). A trailing comma after the last value is allowed when the closing brace is on its own line. The braces may also be on the same line as the name:

```cherri
enum Colors {'Red', 'Green', 'Blue'}
```
{: .no-preview }

An enumeration must be declared before the definition that uses it.

## Using Enums in Action Definitions

When an action parameter has an enum type, only the declared values are accepted.

```cherri
enum Color {
    'Red',
    'Green',
    'Blue',
}

action 'com.example.app.paint' paint(Color color: 'WFColor')

paint("Purple") // throws an error
```
{: .no-preview }

## Function Arguments

Function parameters accept enum types in the same way. Quantity enumerations are not supported in functions.

```cherri
enum Color {
    'Red',
    'Green',
}

function describe(Color color): text {
    output("Color: {@color}")
}

describe("Purple") // throws an error
```
{: .no-preview }

## Quantity Enumerations

Quantity enumerations are only supported in action definitions, not functions. Prefix an enum type with `#` to make the argument a quantity field value, with the enum values as the units:

```cherri
enum Durations {
    'sec',
    'min',
    'hr'
}

action 'com.example.app.action' myCustomAction(#Durations duration: 'WFDuration' = qty(0, "sec"))
```
{: .no-preview }

## Standard Library Enums

The standard library action pages show the enum definition inline alongside each action that uses one. These enums are defined inside the Cherri compiler - you do not need to define them yourself when using standard library actions.

For example, from the [Crypto](/language/standard/crypto) actions:

```cherri
enum hashType {
    'MD5',
    'SHA1',
    'SHA256',
    'SHA512',
}

hash(variable input, hashType ?type = "MD5"): text
```
{: .no-preview }

When calling `hash()`, pass one of the declared string values as the argument:

```cherri
#include 'actions/crypto'

@input = "Hello, Cherri!"
const result = hash(@input, "SHA256")
```
