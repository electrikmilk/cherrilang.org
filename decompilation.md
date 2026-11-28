---
title: Import Shortcut
layout: default
nav_order: 4
---

# Convert Shortcut to Cherri

Beta
{: .label .label-yellow }

Import and decompile a Shortcut from a file or iCloud link into Cherri code.

Use the `--import=` argument with an iCloud link or a local Shortcut file path. Both signed and unsigned Shortcut files are supported.

```console
cherri --import={URL or PATH}
```

<a 
    href="https://playground.cherrilang.org"
    target="_blank"
    class="btn btn-primary">
    Try it now in the playground!
</a>

## Output File

A file will then be saved with the Shortcut name in the iCloud API or the file name.

To change this, the `--output=` argument doubles as a way to set the output file for decompilation.

```console
cherri --import={URL or PATH} --output=path/to/output.cherri
```

## Current Status

This feature is currently in **Beta** and is not ready for production use, but most Shortcuts should be able to be converted into Cherri code.

Keep in mind this is mainly meant to be a starting point, and you may in some cases need to do some modifications to get it working.

### Caveats

These two features are currently not supported in Cherri and so cannot be decompiled:

- If a value relies on the output of a Get Variable action, you may need to fix it to reference the variable instead, but in most cases, this may not be an issue.
- Some required includes for standard actions may not be automatically added.

The Shortcut will still decompile, but you may see comments in the code or warnings about these caveats.

## Signed Imports

New in Cherri 3
{: .label .label-green }

Signed Shortcut files can be imported directly. Cherri detects a signed file and extracts the Shortcut from it, so there is no need to unsign it first.

```console
cherri --import=path/to/signed.shortcut
```

## Toolkit Database

The Shortcuts Toolkit DB is used to import actions from apps installed on macOS or a toolkit DB path given using the `--toolkit=` argument.

To always use raw actions for 3rd party actions, use the `--no-toolkit` argument.
