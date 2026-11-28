---
title: What's New?
layout: minimal
nav_order: 7
---

<div class="hero cherri-3" markdown="1">
<img src="/assets/cherri_3_icon.webp" width="288" height="288" alt="Cherri 3 icon">

<div markdown="1">
# Cherri 3
{: .fs-10 }

Three big upgrades to the language and its tools.
{: .text-grey-dk-000 }

[Try Cherri 3](https://playground.cherrilang.org){: .btn .btn-primary .hero-button target="_blank" }
[Install](/install){: .btn .hero-button }
{: .fs-5 }
</div>
</div>

<div class="box" markdown="1">
## Inline support

Expressions now work wherever you need a value, including action arguments, conditions, repeat counts, arrays and dictionaries. Actions can be called inline, and variables can be used inside arrays and dictionaries.

**Expressions wherever you need a value**

```ruby
@base = 5

const total = @base + 3
const asArgument = number(@base + 1)

if @base + 1 > 5 {
    show("Greater")
}
```

**Inline action calls**

```ruby
@words = list("a", "b", "c")

const nextCount = count(@words) + 1
@labels = {"label": text("hello")}
```

**Variables inside arrays and dictionaries**

```ruby
@name = "item"

@items = [@name, "other"]
@records = [{"value": @name}]
```

[Learn more](/language/expressions){: .btn }
</div>

<div class="box" markdown="1">
## Native else if

`else if` now compiles to the Shortcuts Otherwise If action instead of nested ifs. Requires iOS 27 or later.

```ruby
@step = 2

if @step == 1 {
    show("One")
} else if @step == 2 {
    show("Two")
} else {
    show("Other")
}
```

[Learn more](/language/control-flow#else-if){: .btn }
</div>

<div class="box" markdown="1">
## More actions and automation triggers

New actions for Clock, Photos, Reminders, Notes and more, plus new automation triggers like keyboard, CarPlay, Airplane Mode and Low Power Mode.

[Learn more about actions](/language/actions){: .btn }
[Learn more about automations](/language/automations){: .btn }
</div>

## Also in Cherri 3

- **Import signed Shortcuts** - Import a signed Shortcut file straight into Cherri.
- **Better includes** - Include paths resolve relative to the file that includes them, and includes are faster.
- **Package fixes and improvements** - Installing a package also installs its dependencies, and a package's files and includes stay inside its own folder.

[View full release notes](https://github.com/electrikmilk/cherri/releases){: .btn .btn-primary .hero-button }
{: .text-center .fs-5 }
