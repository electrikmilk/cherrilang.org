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

<div class="box" markdown="1">
- 🖥️ Laptop/Desktop based development
- 🚧 Easily maintain large Shortcut tool projects with file includes and helpful abstractions.
- 🗂️ Version control your project and never lose work again!
- 📦 Remote Git repo-based package manager built in, allowing for automatic inclusion and updates.
- 🎓 Easy to learn and syntax similar to other languages.
- 🐞 1-1 translation to Shortcut actions as much as possible to make debugging easier.
- 🪶 Optimized to create as small as possible Shortcuts and reduces memory usage at runtime.

<span class="fs-5">
[Read Documentation](/language){: .btn }
[Install](/install){: .btn .btn-primary }
</span>
</div>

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

### 🪄 Magic variables are constants

As Magic Variables cannot be changed, use the typical constant syntax found in many languages to use the output of an action directly.

```cherri
const int = 37
show("{int}")
```

[Learn more](language/variables-constants-globals#constants){: .btn }

### #️⃣ Includes

Include multiple files and files within folders, etc., to create and maintain large Shortcut projects.

```cherri
#include 'other-file.cherri'
// ...
#include 'another-file.cherri'
```
{: .no-preview }

[Learn more](language/includes){: .btn }

### 🔄 Define Functions

Functions run within their own scope at the top of the Shortcut, called via the Run Shortcut action.

```cherri
function myFunc(text test) {
    output("{@test}")
}

@result = myFunc("Test")
show("{@result}")
```

[Learn more](language/functions){: .btn }

### 🔧 Define actions

Define your own version of Standard actions or 3rd party actions.

```cherri
action 'alert' showConfirm(text alert: 'WFAlertActionMessage')

showConfirm("Are you sure?")
```

[Learn more](language/action-definitions){: .btn }

### 📦 Create packages

Create 3rd party packages to share logic, functions, actions and more. Define 3rd party actions once in a package, and anyone can install it from your Git repo.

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

### 📋 Copy-paste automatically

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

### 🥩 Add Actions Raw into your Shortcut

Add a single custom-implemented or 3rd party action into your Shortcut with a Raw Action.

```cherri
rawAction("is.workflow.actions.gettext", {
     "WFTextActionText": "Hello, world!"
})
```

[Learn more](language/raw-actions){: .btn }

### 📇 Generate VCards for menus

Creates a text action in the VCard format based on the arguments. It also supports images.

```cherri
makeVCard("Title", "Subtitle")
```

[Learn more](language/vcards){: .btn }

### 🔢 Type system and type inference

Types are checked to match Shortcuts to ensure the compiled Shortcut will work when run and warn you when your defined types are used incorrectly.

```cherri
/* Declared types */
@string: text
@integer: number

/* Inferred types */
@txt = "Test"
@int = 37
```

[Learn more](language/types){: .btn }
