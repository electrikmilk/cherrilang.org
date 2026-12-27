---
title: Scale Your Siri Shortcut Projects
nav_exclude: true
layout: home
nav_order: 1
---

<div class="box cherri-3 mb-6">
<div class="intro">
<img src="/assets/cherri_3_icon.webp" width="64" height="64" alt="">
<p class="fs-6 fw-700 text-grey-lt-000">Cherri 3 is here</p>
<p class="text-grey-dk-000">Three big upgrades to the language and its tools.</p>
<a href="/whats-new" class="btn btn-primary fs-5 label-cherri-3">What's new?</a>
</div>
</div>

<div class="box cherri-3 get-started mb-6" markdown="1">

## <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-wand-sparkles"></use></svg> AI skill {#ai-skill}

The Cherri skill helps your coding agent write Cherri code, with a quick syntax reference, a list of known gotchas, and
lookups in your local clone of these docs. It works with any agent that supports the `SKILL.md` format. For example, to
install it for Claude Code:

```bash
git clone https://github.com/electrikmilk/cherri-skill ~/.claude/skills/cherri
```

[View on GitHub](https://github.com/electrikmilk/cherri-skill){: .btn .btn-primary .label-cherri-3 }
[View on RoutineHub](https://routinehub.co/skill/cherrilang/){: .btn }

</div>

## Hello World Example

```cherri
/* Hello, Cherri! */

#define glyph smileyFace
#define color yellow

#include 'actions/math'

function greet(text name) {
    output("Lucky you, {@name}!")
}

const roll = randomNumber(1, 6)

if roll == 6 {
    alert(greet("winner"), "Jackpot")
} else if roll >= 4 {
    show("Nice roll: {roll}")
} else {
    show("Better luck next time!")
}
```

## Why Cherri?

<div class="feature-grid">
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-laptop"></use></svg>
<h3 id="desktop-development">Desktop development</h3>
<p>Build Shortcuts on your laptop or desktop with the tools you already know.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-layers"></use></svg>
<h3 id="maintain-large-projects">Maintain large projects</h3>
<p>Includes, functions, and more keep large Shortcut projects smaller so they're easier to maintain.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-git-branch"></use></svg>
<h3 id="version-control">Version control</h3>
<p>Version control your project and never lose work again.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-graduation-cap"></use></svg>
<h3 id="easy-to-learn">Easy to learn</h3>
<p>Familiar syntax if you've used another programming language.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-type"></use></svg>
<h3 id="type-checking">Type checking</h3>
<p>Catch type errors when you compile, not when your Shortcut runs.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-bug"></use></svg>
<h3 id="easier-debugging">Easier debugging</h3>
<p>Cherri is designed to translate naturally into Shortcut actions as much as possible.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-feather"></use></svg>
<h3 id="small-shortcuts">Small Shortcuts</h3>
<p>Compiles to the smallest Shortcut possible and reduces memory use when it runs.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-package"></use></svg>
<h3 id="packages">Packages</h3>
<p>Share actions and functions as packages anyone can install from a Git repo.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-import"></use></svg>
<h3 id="import-shortcuts">Import Shortcuts</h3>
<p>Convert an existing Shortcut to Cherri code from a file or iCloud link.</p>
</div>
</div>

{% assign benchmarks = site.data.benchmarks %}
{% assign headline_size = benchmarks.sizes | where: "actions", benchmarks.headline.actions | first %}
{% assign slowest_ms = benchmarks.sizes | map: "min_ms" | sort | last | times: 1.0 %}
{% assign tick_steps_ms = "1,2,5,10,20,50,100,200,500,1000,2000,5000,10000" | split: "," %}
{% comment %}Leave room after the slowest bar for its time label{% endcomment %}
{% assign axis_max_ms = slowest_ms | divided_by: 0.8 %}
{% for tick_step_text in tick_steps_ms %}
{% assign tick_step_ms = tick_step_text | plus: 0 %}
{% assign tick_count = axis_max_ms | divided_by: tick_step_ms | floor %}
{% if tick_count <= 5 %}{% break %}{% endif %}
{% endfor %}

## How fast is it?

Cherri on average compiles in under a second, offset only by signing.

<figure class="box benchmark-chart">
<figcaption>
Cherri {{ benchmarks.cherri.version }} compiles {% include number_with_commas.html number=headline_size.actions %}
actions in {% include benchmark_time.html ms=headline_size.min_ms %}, about {{ headline_size.actions | times: 1.0 |
divided_by: headline_size.min_ms | round }}k actions per second. Times vary with signing.
</figcaption>
<div class="benchmark-plot" style="--tick-width: {{ tick_step_ms | times: 100.0 | divided_by: axis_max_ms }}%">
<span class="benchmark-axis-title">Number of actions</span>
<div class="benchmark-bars">
{%- for size in benchmarks.sizes %}
<div class="benchmark-track"><span class="benchmark-bar" style="width: {{ size.min_ms | times: 100.0 | divided_by: axis_max_ms }}%">{% include number_with_commas.html number=size.actions %}</span><span class="benchmark-time">{% include benchmark_time.html ms=size.min_ms %}</span></div>
{%- endfor %}
</div>
<div class="benchmark-axis" aria-hidden="true">
{%- for tick_index in (0..tick_count) %}
{%- assign tick_ms = tick_index | times: tick_step_ms %}
<span style="left: {{ tick_ms | times: 100.0 | divided_by: axis_max_ms }}%">{% include benchmark_time.html ms=tick_ms %}</span>
{%- endfor %}
</div>
</div>
</figure>

<details class="benchmark-note">
<summary>How these times were measured</summary>
<p>Measured on {{ benchmarks.machine.cpu }}, {{ benchmarks.machine.os }}, {{ benchmarks.machine.go }}, on {{
benchmarks.measured_on }}. Cherri {{ benchmarks.cherri.version }} built from <code>{{ benchmarks.cherri.ref }}</code> at
commit <code>{{ benchmarks.cherri.commit }}</code>. Each time is the fastest wall-clock time of the whole cherri process,
with signing skipped, out of {{ benchmarks.method.measured_runs }} runs after {{ benchmarks.method.warmup_runs }} warmup
runs. The programs mix variables, constants, math, if/else, repeat and for-each loops.</p>
</details>

## Language features
<br/>

[Read documentation](/language){: .btn }

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-square-function"></use></svg> Define functions {#define-functions}

Reuse logic across your Shortcut. Functions run in their own scope at the top of the Shortcut and are called with the
Run Shortcut action.

```cherri
function myFunc(text test) {
    output("{@test}")
}

@result = myFunc("Test")
show("{@result}")
```

[Learn more](language/functions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-files"></use></svg> Includes {#includes}

Split large Shortcut projects across multiple files and folders.

```cherri
#include 'other-file.cherri'
// ...
#include 'another-file.cherri'
```
{: .no-preview }

[Learn more](language/includes){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-package"></use></svg> Create packages {#create-packages}

Create 3rd party packages to share logic, functions, actions and more. Define 3rd party actions once in a package, and
anyone can install it from your Git repo.

```cherri
/* main.cherri in @electrikmilk/example */
action 'com.example.app.action' myCustomAction(text input: 'WFInput')

function myFunc(text test) {
    output("{@test}")
}
```
{: .no-preview }

```bash
cherri --install=@electrikmilk/example
```

```cherri
/* Included automatically when you compile */
myCustomAction("Test")
myFunc("Test")
```
{: .no-preview }

[Learn more](language/package-manager){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-type"></use></svg> Type checking and type inference {#type-checking-and-type-inference}

Catch type errors when you compile. Types are checked against Shortcuts, so you're warned when a type is used
incorrectly before your Shortcut runs.

```cherri
/* Declared types */
@string: text
@integer: number

/* Inferred types */
@txt = "Test"
@int = 37
```

[Learn more](language/types){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-calculator"></use></svg> Expressions wherever you need a value {#expressions-wherever-you-need-a-value}

New in Cherri 3
{: .label .label-cherri-3 }

Use expressions and inline action calls in action arguments, conditions, repeat counts, arrays and dictionaries.

```cherri
#include 'actions/text'

@price = 20
@quantity = 3

if @price * @quantity > 50 {
    alert(uppercase("Big order!"), "Order")
}

@summary = {"subtotal": @price * @quantity, "shipping": @quantity * 2}
```

[Learn more](language/expressions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-split"></use></svg> Native else if {#native-else-if}

New in Cherri 3
{: .label .label-cherri-3 }

`else if` compiles to the Shortcuts Otherwise If action. You can chain as many `else if` branches as you need. Requires iOS 27 or later.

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

[Learn more](language/control-flow#else-if){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-wrench"></use></svg> Define actions {#define-actions}

Define your own versions of standard or 3rd party actions.

```cherri
action 'alert' showConfirm(text alert: 'WFAlertActionMessage')

showConfirm("Are you sure?")
```

[Learn more](language/action-definitions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-clipboard-copy"></use></svg> Copy-paste automatically {#copy-paste-automatically}

Macros copy and paste code for you when you compile.

```cherri
#include 'actions/network'

copy checkConnection {
    const online = isOnline()
    if !online {
        alert("No internet connection")
    }
}

// ...

paste checkConnection
```

[Learn more](language/copy-paste){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-wand-sparkles"></use></svg> Magic variables are constants {#magic-variables-are-constants}

Magic variables can't be changed, so Cherri uses constant syntax to use an action's output directly.

```cherri
#include 'actions/math'

const roll = randomNumber(1, 6)
show("You rolled {roll}")
```

[Learn more](language/variables-constants-globals#constants){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-braces"></use></svg> Add actions raw into your Shortcut {#add-actions-raw-into-your-shortcut}

Add a single custom-implemented or 3rd party action into your Shortcut with a Raw Action.

```cherri
rawAction("is.workflow.actions.gettext", {
     "WFTextActionText": "Hello, world!"
})
```

[Learn more](language/raw-actions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-contact"></use></svg> Generate vCards for menus {#generate-vcards-for-menus}

Give menu items a title, subtitle and optional image. `makeVCard()` creates a text action in the vCard format.

```cherri
makeVCard("Title", "Subtitle")
```

[Learn more](language/vcards){: .btn }

## Tools

<div class="tool-grid">
<div class="box tool-card">
<h3 id="playground">Playground</h3>
<p>Try Cherri in your browser without installing anything.</p>
<a href="https://playground.cherrilang.org" target="_blank" class="btn btn-primary">Open playground</a>
</div>
<div class="box tool-card">
<h3 id="macos-app">macOS app</h3>
<p>Write, build and run Cherri on your Mac, with action search, preview and Shortcut import.</p>
<a href="https://github.com/electrikmilk/cherri-macos-app/releases/latest" target="_blank" class="btn btn-primary">Download for macOS</a>
</div>
<div class="box tool-card">
<h3 id="vs-code-extension">VS Code extension</h3>
<p>Syntax highlighting and file icons for Cherri files.</p>
<a href="https://marketplace.visualstudio.com/items?itemName=electrikmilk.cherri-vscode-extension" target="_blank" class="btn btn-primary">Install extension</a>
</div>
<div class="box tool-card">
<h3 id="glyphs-search">Glyphs search</h3>
<p>Generate a Shortcut icon for Cherri outside of Shortcuts.</p>
<a href="https://glyphs.cherrilang.org" target="_blank" class="btn btn-primary">Generate an icon</a>
</div>
</div>

<div class="box get-started">
<h2 id="get-started">Ready to get started?</h2>
<p class="text-grey-dk-000">Try Cherri in your browser, install it to build Shortcuts on your computer, or import a Shortcut you already have.</p>
<p class="fs-5 mb-0">
<a href="https://playground.cherrilang.org" target="_blank" class="btn btn-primary hero-button">Try Cherri</a>
<a href="/install" class="btn hero-button">Install</a>
<a href="/decompilation" class="btn hero-button">Import a Shortcut</a>
</p>
</div>

<div class="merch-ad mt-7">
<a href="https://cherrilang.redbubble.com/" target="_blank">
<img src="/assets/cherri-merch-ad.webp" width="1600" height="900" loading="lazy" alt="Support Cherri: get yourself a T-shirt, hat, socks, stickers and more from the Cherri merch shop">
</a>
</div>
