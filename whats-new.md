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

---

## ✨ Inline support

- Expressions work wherever you need a value. An expression can start with a variable, a constant or an action call, and compound assignment like `+=` accepts variables, expressions and action calls.
- Actions can be called inline inside arguments, arrays and dictionaries, and Cherri creates the output variable for you.
- Variables can be used inside arrays and dictionaries.

---

## 🧩 More actions and automation triggers

New actions:

- **Clock** - Alarms, timers, the stopwatch, world clocks and toggling the sleep alarm.
- **Photos** - Favorite, hide, enhance, albums and open.
- **Reminders** - Groups and sections.
- **Notes** - Filter notes and note sections.
- **Network and device** - Ethernet details, VPN, alert volumes, home and work locations, travel time, selected text, list items and the current app.
- **Sharing** - Scan a QR code or barcode.
- **Dropbox** - Append, prepend, get and select files.
- **Other** - A dictionary action, files in form request bodies and a line break mode for `base64Encode`.

New automation triggers for keyboard, CarPlay, Airplane Mode, Low Power Mode, iPhone Duo opened or closed, and battery level above or below a value. Apple platform version 27.2 is now the default.

[Actions](/language/actions){: .btn }
[Automations](/language/automations){: .btn }

---

## 🔀 Native else if

`else if` now compiles to the Shortcuts Otherwise If action instead of nested ifs. Requires iOS 27 or later.

[Learn more](/language/control-flow#else-if){: .btn }

---

## 📥 Import signed Shortcuts

Import a signed Shortcut file straight into Cherri. Import questions, including ones with dictionary default values, and menus that mix fixed and variable options now import correctly too.

[Learn more](/decompilation){: .btn }

---

## 📂 Better includes

Include paths resolve relative to the file that includes them, and includes are faster.

[Learn more](/language/includes){: .btn }

---

## 📦 Package fixes and improvements

Installing a package also installs its dependencies, and a package's files and includes stay inside its own folder.

[Learn more](/language/package-manager){: .btn }

---

## 🛠️ More improvements

- **Clearer errors** - Errors point at the right file and line, even inside includes, and error markers line up correctly with tabs and wide line numbers.
- **Unclosed blocks are errors** - A statement left open at the end of a file, or an `else if` after an unclosed `if`, now gives an error.
- **Loop variables are constants** - `repeat` and `for` variables are referenced without `@`.
- **Import questions** - Import questions can have dictionary default values, and Cherri warns about questions that aren't linked to anything.
- **Defining actions** - Declare apps and their intents, use variadic parameters and add warning doc comments. Many built-in actions are now defined in Cherri, so action search lists every action.
- **Signing** - Signing failures exit with an error code, and no unsigned file is left behind when signing to an `-o` path.

---

## ⚠️ Breaking changes

- The `open` argument of Clock actions is now `showWhenRun`, and `getCityTime` was renamed.
- `multiline` in `prompt()` is now a boolean.
- `repeat` and `for` variables are referenced without `@`.
- `formRequest` no longer has a special file item syntax, so pass variables directly.
- The `charging` battery automation trigger is now `charger`.
- `flashlightOn` no longer has a `state` argument.
- Actions that rely on compiler logic now need their include.
- HubSign now requires a RoutineHub API key.
- Building from source needs Go 1.27.
