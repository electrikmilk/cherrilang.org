---
title: Includes and packages
layout: default
parent: Contributing
nav_order: 7
---

# Includes and packages
{: .no_toc }

Packages and includes are resolved before parsing, as part of [building the full source](/compiler/compilation#building-the-full-source). Packages go first, because installing a package turns it into an `#include` line that the include step then resolves.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Packages

This runs when there is an `info.plist` in the current directory. See the [package manager](/language/package-manager) for how to use packages.

```mermaid
flowchart TD
    start["Compile starts"] --> manifest{"info.plist in the current directory?"}
    manifest -- no --> basic
    manifest -- yes --> installed{"Folder exists in ./packages?"}
    installed -- yes --> include
    installed -- no --> clone["Clone the repository<br/>depth 5, single branch"]
    clone --> valid{"main.cherri and info.plist exist?"}
    valid -- no --> warn["Print a warning"]
    valid -- yes --> nested["Install the package's own<br/>dependencies the same way"]
    warn --> include
    nested --> include["Add an include for each direct dependency:<br/>#include './packages/@author/name/main.cherri'"]
    include --> basic["Add #include 'actions/basic'"]
    basic --> includes["Resolve includes"]
```

- A package signature `@author/name` is cloned from `https://github.com/author/cherri-name.git`. A package can set a different host.
- Each package is installed at most once per compile.
- Only direct dependencies get an include line. Dependencies of dependencies are installed but not included.
- A failed install only prints a warning. The compile then stops when the package's `main.cherri` cannot be found.
- Compiling never asks whether to trust a package. The trust prompt only runs for `--install`.

## Includes

```mermaid
flowchart TD
    scan["Scan the source for #include"] --> found{"Found one?"}
    found -- no --> done["Continue building the full source"]
    found -- yes --> inpkg{"Is the line from a package file?"}
    inpkg -- yes --> prefix["Prefix the path with<br/>packages/@author/name/"]
    inpkg -- no --> dup
    prefix --> dup{"Path already included?"}
    dup -- yes --> err["Error: path has already been included"]
    dup -- no --> kind{"Path starts with actions/?"}
    kind -- yes --> std["Read the embedded standard library category"]
    kind -- no --> sf{"Path is stdfunc?"}
    sf -- yes --> stdf["Read the embedded standard functions"]
    sf -- no --> file["Read the file"]
    std --> splice
    stdf --> splice
    file --> splice["Replace the #include line with the file's lines"]
    splice --> scan
```

| Path | Read from |
|---|---|
| `actions/category` | The standard library built into the compiler. An unknown category is an error. |
| `stdfunc` | The standard functions built into the compiler. |
| Anything else | A file on disk. It must end in `.cherri`. |

- File paths are relative to the folder of the file you compile. A path containing `..` is used as written instead.
- An include inside a package file is relative to that package's folder, so `actions/...` there looks in the package, not the standard library.
- An included file can contain its own includes. The scan repeats until none are left.
- Every spliced line remembers the file and line it came from, so errors point at the included file.
