---
title: FAQ
layout: default
nav_order: 8
---

# FAQ
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## What's a Shortcut?

A Shortcut is a custom automation created by users on Apple platforms (Mac, iPhone, etc.). It is composed of metadata and "actions," each performs a task on the device based on the configuration, similar to a programming language with functions and control flow. In this way, it becomes a way to program custom software for Apple devices without needing to write an app in Swift and wait for approval from the Apple App Store.

## What makes Cherri different from other Shortcuts programming languages?

Its primary platform is macOS. The restriction that Shortcuts must be signed, which unfortunately discontinued many iOS app-based Shortcut languages, has shown that a Shortcuts language will likely be more sustainable with fewer restrictions placed on macOS, as macOS can be used to sign Shortcuts.

This also creates a better developer experience, allowing Shortcuts to be built using the same desktop-class tools you are already familiar with (no tiny tapping only!).

This makes the project relatively independent of Apple platforms, as while it still requires signing, an app could be rejected, but the Cherri project cannot be prevented from being used to create Shortcuts in general.

## Signing Shortcuts on non-macOS Platforms

Future release
{: .label .label-purple }

Apple required signing in 2015; Shortcuts compiled since have required a macOS-specific binary that uses a proprietary archive format in order to run. Cherri is macOS-based, so as long as you are signed into iCloud, the `shortcuts` binary is currently bundled with macOS. Linux and Windows binaries bypass this only through a signing service, and Jellycuts and our playground site through HubSign.

On Windows and Unix-like systems, choose a signing service with the `--signing-server=` argument, then move the signed Shortcut onto an Apple device through the iCloud web app or a file server. Your Shortcut is uploaded to the service you choose:

- `--signing-server=shortcuty` uses [Shortcuty](https://github.com/Shortcuty/Signing-Server-API-Documentation), which needs no API key and only signs for `anyone`.
- `--signing-server=hubsign` uses HubSign, provided by [RoutineHub](https://routinehub.co). It requires a RoutineHub API key, which you provide using the `--routinehub-api-key=` argument.
- `--signing-server=URL` uses an alternative or local server running [shortcut-signing-server](https://github.com/scaxyz/shortcut-signing-server). See [signing](compiler/signing#other-servers) for servers that take a form upload.

Without one, the compiler lists these options and exits instead of signing.

## How Do I Get Reproducible Compiled Output?

By default, every compilation assigns random UUIDs to each action inside the `.shortcut` file. This means re-compiling the same source produces a binary-different file even when nothing changed, which makes version control diffs noisy and CI comparisons unreliable.

Pass `--derive-uuids` to make those UUIDs deterministic. They are derived from the workflow name and action salt using a content hash, so the same source always produces the same output.

```bash
cherri --derive-uuids main.cherri
```

## Can I Build & Run On...?

Of course, you can still build and run the compiler on any platform that the Go programming language will compile on. Outside macOS, choose a [signing service](#signing-shortcuts-on-non-macos-platforms) to sign the compiled Shortcut, or use `--skip-sign` to compile without signing.

Cherri is developed and tested primarily on macOS, so I can't make any strong guarantees about other platforms.

## Why No Mobile App?

Cherri is largely a single binary, chosen partly to prevent problems seen in earlier app-based Shortcuts projects.  

Our license requires any apps that don't bundle Cherri as a binary to be open source. Cherri cannot be installed on Apple mobile devices, and so would need to be statically bundled with an app, which I have only personally gotten working on macOS and have not attempted for an iOS or iPadOS app. However, hosting an App Store app on Apple’s platforms carries costs I cannot justify personally at this time.

I also do not want updates to be delayed by app reviews ending in rejection, possibly based on it being a Shortcuts builder signed by a 3rd party service.

The [playground.cherrilang.org](https://playground.cherrilang.org) site addresses this issue in most cases. You can use it on any device, including mobile devices or any browser-equipped system. It exports Shortcuts via HubSign, enabling use on any Apple platform device.

There is an unofficial Cherri iOS app, but it is not maintained alongside Cherri like the macOS app is, it comes with no official support or guarantees.

## How Do I Use Non-Standard Actions?

To get the parameters for an action in a Shortcut that you want to use, you first need to decode and decrypt it to the property list format.

Property lists are a key-value-based data format and are relatively easy to parse through if you are familiar with XML data formats, JSON, or at least HTML. If you are unfamiliar, a plist reader is recommended to view these files or to make parsing through them easier.

This is the data format Shortcuts uses to represent the state of the actions used and their parameters in a Shortcut file. However, Shortcut files are generally in a binary (encoded), encrypted (signed) format; they cannot be read without being converted to text and decrypted.

### Decompilation

If the action is not already implemented in Cherri, you can decompile a Shortcut containing the action into a [raw action](/language/raw-actions) using decompilation.

<a 
    href="/decompilation"
    target="_blank"
    class="btn btn-primary">
    Decompilation Documentation
</a>

### Download Property List from iCloud

1. Share the Shortcut and copy the iCloud Link to use the iCloud API to download the property list version.
2. [Here is a Shortcut](https://routinehub.co/shortcut/13252/) written in Cherri that shows how to download the property list using an iCloud Link to the Shortcut.

Look for a node with the key `WFWorkflowActions`. In text, this will be an `<array>` with a `<key>` above it containing `WFWorkflowActions`. Each `<dict>` is an action. Within the dictionary, there are two 

```xml
<key>WFWorkflowActions</key>
<array>
    <!-- Action -->
    <dict>
        <key>WFWorkflowActionIdentifier</key>
        <string>is.workflow.actions.alert</string>
        <key>WFWorkflowActionParameters</key>
        <dict>
            <key>WFAlertActionMessage</key>
            <string>Hello!</string>
        </dict>
    </dict>
    <!-- More actions... -->
</array>
```

### Using the Action Data

While an alert action exists, for demonstration purposes and to keep things simple, here is how you would use the **Alert** action data:

Below is this action in Cherri using a [raw action](/language/raw-actions). We use the `WFWorkflowActionParameters` key from above to make a dictionary value containing the same keys and values.

```cherri
rawAction("is.workflow.actions.alert", {
     "WFAlertActionMessage": "Hello!"
})
```

Or, you could define a reusable action using [action definitions](/language/action-definitions):

```cherri
action 'is.workflow.actions.setvariable' setVariable(text name: 'WFVariableName', variable input: 'WFInput')
```
{: .no-preview }

### Types Legend

| Property List | Cherri |
:--------| --------- |
| string  | text |
| integer  | number |
| real  | float |
| dictionary  | dictionary |
| array  | array |


## Project Roadmap

Here is an _idealistic_ roadmap for the project. Everything after task 5 is more of a "would be nice".

 - [x] ~~Be able to compile a working shortcut~~
 - [x] ~~Implement most paradigms (if/else, vars, globals, etc.)~~
 - [x] ~~Web editor/playground~~ [playground.cherrilang.org](https://playground.cherrilang.org)
 - [x] ~~Add a dedicated Mac web server to sign the Shortcuts made using~~ [playground.cherrilang.org](https://playground.cherrilang.org). ~~This way, anyone could use Cherri on any platform, making it accessible most notably to iOS users~~
 - [x] ~~9/10 "It just works" and compiles valid and runnable Shortcuts~~
 - [x] Decompilation - Convert Shortcut file to as functional as possible Cherri code.
 - [x] Implement **standard** actions included by default in Shortcuts.
 - [ ] Publish the [macOS app](https://github.com/electrikmilk/cherri-macos-app) on the Mac App Store
