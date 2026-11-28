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
<a href="/whats-new" class="btn btn-primary fs-5">What's new</a>
</div>
</div>

<div class="hero">
    <img src="/assets/cherri_icon.png" width="96" height="96" alt="Cherri Hero Image"/>
    <h1>Scale your Shortcut projects and maintain them long-term.</h1>
    <p class="text-grey-dk-000"><strong>Cherri</strong> (pronounced cherry) is a <a href="https://apps.apple.com/us/app/shortcuts/id1462947752" rel="noreferrer noopener" target="_blank">Siri Shortcuts</a> programming language that compiles directly to a signed Shortcut you can then run on your Apple devices.</p>
    <span class="fs-6">
    <a href="https://playground.cherrilang.org" target="_blank" class="btn btn-primary hero-button">Try Cherri</a>
    <a href="/install" class="btn hero-button">Install</a>
    </span>
</div>

```cherri
/* Hello, Cherri! */

#define glyph smileyFace
#define color yellow

@message = "Hello!"
alert("Message: {@message}", "Alert")
```

## Why Cherri?

<div class="feature-grid">
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-laptop"></use></svg>
<h3 id="desktop-development">Desktop development</h3>
<p>Build your Shortcuts on a laptop or desktop.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-layers"></use></svg>
<h3 id="maintain-large-projects">Maintain large projects</h3>
<p>File includes and helpful abstractions make large Shortcut projects easy to maintain.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-git-branch"></use></svg>
<h3 id="version-control">Version control</h3>
<p>Version control your project and never lose work again.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-graduation-cap"></use></svg>
<h3 id="easy-to-learn">Easy to learn</h3>
<p>Syntax similar to other languages.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-bug"></use></svg>
<h3 id="easier-debugging">Easier debugging</h3>
<p>Translates 1-1 to Shortcut actions as much as possible.</p>
</div>
<div class="box feature-card">
<svg aria-hidden="true" focusable="false"><use xlink:href="#svg-feather"></use></svg>
<h3 id="small-shortcuts">Small Shortcuts</h3>
<p>Optimized to create as small as possible Shortcuts and reduce memory usage at runtime.</p>
</div>
</div>

{% assign benchmarks = site.data.benchmarks %}
{% assign headline_size = benchmarks.sizes | where: "actions", benchmarks.headline.actions | first %}
{% assign slowest_ms = benchmarks.sizes | map: "min_ms" | sort | last %}
{% assign most_actions = benchmarks.sizes | map: "actions" | sort | last %}
{% capture widest_actions_label %}{% include number_with_commas.html number=most_actions %} actions{% endcapture %}

## How fast is it?

Cherri {{ benchmarks.cherri.version }} compiles {% include number_with_commas.html number=headline_size.actions %}
actions in {% include benchmark_time.html ms=headline_size.min_ms %}, about {{ headline_size.actions | times: 1.0 |
divided_by: headline_size.min_ms | round }}k actions per second.

<figure class="box benchmark-chart">
<figcaption>Fastest compile time by number of actions</figcaption>
<div class="benchmark-rows">
{%- for size in benchmarks.sizes %}
{%- assign last_bar_index = forloop.length | minus: 1 %}
{%- assign bar_share = size.min_ms | times: 100.0 | divided_by: slowest_ms %}
<div class="benchmark-row" style="grid-template-columns: {{ bar_share }}fr max-content {{ 100 | minus: bar_share }}fr; --bar-shade: {{ forloop.index0 | times: 100.0 | divided_by: last_bar_index }}%">
<span class="benchmark-bar">{% include benchmark_time.html ms=size.min_ms %}</span>
<span class="benchmark-label"><span>{% include number_with_commas.html number=size.actions %} actions</span><span class="benchmark-label-sizer" aria-hidden="true">{{ widest_actions_label }}</span></span>
</div>
{%- endfor %}
</div>
</figure>

Measured on {{ benchmarks.machine.cpu }}, {{ benchmarks.machine.os }}, {{ benchmarks.machine.go }}, on {{
benchmarks.measured_on }}. Cherri {{ benchmarks.cherri.version }} built from `{{ benchmarks.cherri.ref }}` at commit
`{{ benchmarks.cherri.commit }}`. Each time is the fastest wall-clock time of the whole cherri process, with signing
skipped, out of {{ benchmarks.method.measured_runs }} runs after {{ benchmarks.method.warmup_runs }} warmup runs. The
programs mix variables, constants, math, if/else, repeat and for-each loops.
{: .benchmark-note }

## Tools

<div class="tool-grid">
<div class="box tool-card">
<h3 id="vs-code-extension">VS Code extension</h3>
<p>Provides syntax highlighting and file icon.</p>
<a href="https://marketplace.visualstudio.com/items?itemName=electrikmilk.cherri-vscode-extension" target="_blank" class="btn btn-primary">Install VS Code Extension</a>
</div>
<div class="box tool-card">
<h3 id="macos-app">macOS app</h3>
<p>You can build and run the Xcode project locally.</p>
<a href="https://github.com/electrikmilk/cherri-macos-app" target="_blank" class="btn btn-primary">View Source on GitHub</a>
</div>
<div class="box tool-card">
<h3 id="glyphs-search">Glyphs search</h3>
<p>Use the glyphs search site to easily generate a Shortcut icon for Cherri outside of Shortcuts.</p>
<a href="https://glyphs.cherrilang.org" target="_blank" class="btn btn-primary">Generate Your Shortcut Icon</a>
</div>
</div>

## How does it work?

Cherri is designed to be easy to learn and use, and is likely similar to a language that you are already familiar with.

[Read Documentation](/language){: .btn }

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-wand-sparkles"></use></svg> Magic variables are constants {#magic-variables-are-constants}

As Magic Variables cannot be changed, use the typical constant syntax found in many languages to use the output of an
action directly.

```cherri
const int = 37
show("{int}")
```

[Learn more](language/variables-constants-globals#constants){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-files"></use></svg> Includes {#includes}

Include multiple files and files within folders, etc., to create and maintain large Shortcut projects.

```cherri
#include 'other-file.cherri'
// ...
#include 'another-file.cherri'
```
{: .no-preview }

[Learn more](language/includes){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-square-function"></use></svg> Define Functions {#define-functions}

Functions run within their own scope at the top of the Shortcut, called via the Run Shortcut action.

```cherri
function myFunc(text test) {
    output("{@test}")
}

@result = myFunc("Test")
show("{@result}")
```

[Learn more](language/functions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-wrench"></use></svg> Define actions {#define-actions}

Define your own version of Standard actions or 3rd party actions.

```cherri
action 'alert' showConfirm(text alert: 'WFAlertActionMessage')

showConfirm("Are you sure?")
```

[Learn more](language/action-definitions){: .btn }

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

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-clipboard-copy"></use></svg> Copy-paste automatically {#copy-paste-automatically}

Macros exist to copy and paste code automatically at compile-time.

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

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-braces"></use></svg> Add Actions Raw into your Shortcut {#add-actions-raw-into-your-shortcut}

Add a single custom-implemented or 3rd party action into your Shortcut with a Raw Action.

```cherri
rawAction("is.workflow.actions.gettext", {
     "WFTextActionText": "Hello, world!"
})
```

[Learn more](language/raw-actions){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-contact"></use></svg> Generate VCards for menus {#generate-vcards-for-menus}

Creates a text action in the VCard format based on the arguments. It also supports images.

```cherri
makeVCard("Title", "Subtitle")
```

[Learn more](language/vcards){: .btn }

---

### <svg class="heading-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-type"></use></svg> Type system and type inference {#type-system-and-type-inference}

Types are checked to match Shortcuts to ensure the compiled Shortcut will work when run and warn you when your defined
types are used incorrectly.

```cherri
/* Declared types */
@string: text
@integer: number

/* Inferred types */
@txt = "Test"
@int = 37
```

[Learn more](language/types){: .btn }
