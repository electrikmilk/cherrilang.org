---
title: Menus
layout: default
parent: Documentation
nav_order: 8
---

# Menus
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## Choose From Menu

The syntax for a menu is very similar to a `switch` statement. Use the following syntax to create a menu:

```cherri
menu "Prompt" {
    item "Item 1":
        /* do stuff if selected... */
    item "Item 2":
        /* do other stuff if selected... */
}
```

The menu prompt can be a variable or a literal value. Each item title can only be text or a variable, so assign other
values to a constant first.

## Choose From List

Create a variable with a `list()` action as its value.

Like in Shortcuts, each item must be text, but you can still use inline variables.

```cherri
@list = list("Item 1", "Item 2", "Item 3")
```

Then, use the `chooseFromList()` action with the list and prompt.

```cherri
@list = list("Item 1", "Item 2", "Item 3")
@chosenItem = chooseFromList(@list,"Choose a item")
```

The variable `chosenItem` in the example would hold the item chosen from your list by the user.

