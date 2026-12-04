---
title: Decompilation
layout: default
parent: Contributing
nav_order: 9
---

# Decompilation

The decompiler, [`decompile.go`](https://github.com/electrikmilk/cherri/blob/main/decompile.go), is meant to be a literal translation.

Do not decompile actions into notation unless it is very simple to do so and not doing so would be silly. Most compiled notation, like inline action calls, is something the compiler translates into actions.

The decompiler should have simple output that compiles. It is left up to the developer to use the [migration guide](/migration), etc. to convert it into shorthand idiomatic Cherri.
