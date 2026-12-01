---
title: What's New?
layout: default
nav_order: 7
---

<div class="hero cherri-3" markdown="1">
<img src="/assets/cherri_3_icon.webp" width="288" height="288" alt="Cherri 3 icon">

<div markdown="1">
# Cherri 3
{: .fs-10 }

Three big upgrades to the language and its tools.
{: .text-grey-dk-000 }

<a
    href="https://playground.cherrilang.org"
    target="_blank"
    class="btn btn-primary">
    <svg class="btn-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-play"></use></svg> Try Cherri 3
</a> [Install](/install){: .btn .hero-button }
{: .fs-5 }
</div>
</div>

## Inline support

Expressions now work wherever you need a value, including action arguments, conditions, repeat counts, arrays and dictionaries. Actions can be called inline, and variables can be used inside arrays, dictionaries and raw actions.

**Expressions wherever you need a value**

```cherri
@price = 20
@quantity = 3

const total = @price * @quantity + 5

if @price * @quantity > 50 {
    alert("Total: {total}", "Big order!")
}

repeat i for @quantity + 1 {
    show("Item {i}")
}

@summary = {"subtotal": @price * @quantity, "shipping": @quantity * 2}
```

**Inline action calls**

```cherri
#include 'actions/device'
#include 'actions/math'
#include 'actions/text'

@rolls = [randomNumber(1, 6), randomNumber(1, 6), randomNumber(1, 6)]
const total = randomNumber(1, 6) + randomNumber(1, 6)

alert(uppercase("You rolled {total}"), getDeviceDetail("Device Name"))

@status = {"battery": getBatteryLevel(), "rounded": round(randomNumber(1, 100) / 10)}
```

**Variables inside arrays and dictionaries**

```cherri
@name = "Cherri"
const version = 3

@tags = [@name, "Shortcuts", version]
@release = {"name": @name, "version": version, "tags": @tags}
```

**Variables as files in form requests**

```cherri
#include 'actions/web'

@photo = ShortcutInput

formRequest("https://example.com/upload", "POST", {
    "file": @photo,
    "title": "Vacation"
})
```

**Variables in raw actions**

```cherri
@message = "Hello, world!"

rawAction("is.workflow.actions.notification", {
    "WFNotificationActionTitle": @message,
    "WFNotificationActionBody": "Sent from Cherri"
})
```

[Learn more](/language/expressions){: .btn }

---

## Native else if

`else if` now compiles to the Shortcuts Otherwise If action instead of nested ifs.

Requires iOS 27 or later.
{: .text-grey-dk-000 .fs-3 }

```cherri
const roll = randomNumber(1, 6)

if roll == 6 {
    alert("You rolled a 6!", "Jackpot")
} else if roll >= 4 {
    show("Nice roll: {roll}")
} else {
    show("Better luck next time: {roll}")
}
```

[Learn more](/language/control-flow#else-if){: .btn }

---

## More actions and automation triggers

New actions for Clock, Photos, Reminders, Notes and more, plus new automation triggers like keyboard, CarPlay, Airplane Mode and Low Power Mode.

[Learn more about actions](/language/actions){: .btn }
[Learn more about automations](/language/automations){: .btn }

---

## Also in Cherri 3

- **Control flow output to variables** - Assign the output of `if`, `menu`, `repeat` and `for` statements to a variable, not just a constant.
- **Dictionary import question defaults** - Import questions can have a dictionary default value.
- **Import signed Shortcuts** - Import a signed Shortcut file straight into Cherri.
- **Better includes** - Include paths resolve relative to the file that includes them.
- **Faster includes** - Including files no longer rescans everything already included, so compile time grows in step with the number of includes. A project that includes 1,600 files compiles in under half a second, down from 23 seconds in Cherri 2.4, and files that include many standard library categories compile about 20% faster.
- **Package fixes and improvements** - Installing a package also installs its dependencies, and a package's files and includes stay inside its own folder.

[View full release notes](https://github.com/electrikmilk/cherri/releases){: .btn .btn-primary .hero-button }
{: .text-center .fs-5 }
