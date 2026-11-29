---
title: Includes and packages
layout: default
parent: Contributing
nav_order: 8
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
    manifest -- yes --> next{"Next package in the list"}
    next -- none left --> includes
    next --> visited{"Already visited this compile?"}
    visited -- yes --> next
    visited -- no --> installed{"Folder exists in ./packages?"}
    installed -- yes --> deps
    installed -- no --> clone["Clone the repository<br/>depth 5, single branch"]
    clone --> valid{"main.cherri and info.plist exist?"}
    valid -- no --> warn["Print a warning"]
    warn --> next
    valid -- yes --> deps["Install the package's own<br/>dependencies the same way"]
    deps --> next
    includes["Add an include for every package and dependency, once each,<br/>dependencies before the packages that need them:<br/>#include './packages/@author/name/main.cherri'"] --> basic["Add #include 'actions/basic' to the top"]
    basic --> resolve["Resolve includes"]
```

- A package signature `@author/name` is cloned from `https://github.com/author/cherri-name.git`. A package can set a different host.
- Every dependency listed in an `info.plist` is checked when the file is read. A user or name that has characters other than letters, numbers, `_`, `.` and `-`, or is made only of dots, stops the compile.
- Each package is installed at most once per compile.
- The dependencies of a package are installed whether the package was just installed or was already in `./packages`.
- Dependencies of dependencies are included too. Each package is included once, after the packages it depends on, so a package can use an enum or app that a dependency declares. A dependency cycle stops at the first package seen twice.
- A failed install only prints a warning, and that package's dependencies are skipped. The compile then stops when the package's `main.cherri` cannot be found.
- Compiling never asks whether to trust a package. The trust prompt only runs for `--install`, and only for the package being installed.

## Includes

```mermaid
flowchart TD
    scan["Scan the source for #include,<br/>skipping strings and comments"] --> found{"Found one?"}
    found -- no --> done["Continue building the full source"]
    found -- yes --> inpkg{"Is the including file in a package?"}
    inpkg -- no --> kind{"Path starts with actions/<br/>or is stdfunc?"}
    kind -- yes --> dup
    kind -- no --> resolve
    inpkg -- yes --> resolve["Resolve the path from the folder<br/>of the including file"]
    resolve --> inside{"In a package and the path<br/>leaves the package folder?"}
    inside -- yes --> leave["Error: outside package"]
    inside -- no --> dup{"Path already included,<br/>or the main file?"}
    dup -- yes --> err["Error: path has already been included"]
    dup -- no --> read["Read the standard library,<br/>standard functions or file"]
    read --> splice["Replace the #include line with the file's lines"]
    splice --> again["Continue scanning from the first spliced line"]
    again --> found
```

| Path | Read from |
|---|---|
| `actions/category` | The standard library built into the compiler. An unknown category is an error. |
| `stdfunc` | The standard functions built into the compiler. |
| Anything else | A file on disk. It must exist and end in `.cherri`. |

- The path must be a raw string (`'...'`). A double-quoted path is an error.
- A relative path is resolved from the folder of the file that contains the `#include`, and `..` goes up from there. An absolute path is used as written.
- Lines the compiler generated, such as the package includes, resolve from the folder of the file you compile.
- Inside a package, `actions/...` and `stdfunc` are ordinary paths in the package, not the standard library. A path that resolves outside the package's folder is an error that names the include, the resolved path and the package.
- Including the same path twice, or including the file you compile, is an error. This also catches circular includes.
- The `#include` line is spliced in place, and scanning continues from the first line of the included file. Its own includes are found next, before the rest of the including file.
- Every spliced line remembers the file and line it came from, so errors point at the included file.
