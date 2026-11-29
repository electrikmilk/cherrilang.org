---
title: Includes
layout: default
parent: Documentation
nav_order: 12
---

# Includes

Use the following syntax to include another Cherri file within a Cherri file.

```cherri
// (Note the single quotes)
#include 'path/to/include.cherri'
```
{: .no-preview }

{: .warning }
Be careful of conflicts between the included code and the current file.

- The file must exist and be a `.cherri` file.
- You can include Cherri files in files that you include, creating an include chain, but a single file can only be included once ever. Including it again is an error that names the path and shows the file and line of the repeated `#include`.
- A circular include (a file that includes a file that includes it, or a file that includes the main file) is an error for the same reason, because it includes a file a second time.
- A missing file is reported at the `#include` line, naming the file the error is in and the path that does not exist.
- You can include other Cherri files at any point in your Cherri file.

## How do they work?

Includes are expanded just before parsing your file. When an include is found, the file at the path is checked and,
if valid, the include is replaced with the contents of that file. Checking then continues from the start of those
contents, so includes in the included file are found next.

## Include paths

An include path is resolved relative to the directory of the file that contains the `#include`. This is true for
your main file, for nested files in a folder, and for files inside a [package](/language/package-manager).

For example, `lib/a.cherri` including `'b.cherri'` reads `lib/b.cherri`:

```
// lib/a.cherri
#include 'b.cherri'
```

{: .warning }
A nested file that wrote a path relative to the project root, for example `'lib/b.cherri'` from inside `lib/`, now
writes `'b.cherri'`.

## Including files in a parent directory

`..` goes up from the directory of the file that contains the `#include`.

```
// lib/a.cherri
#include '../up.cherri'
```

## Including files from elsewhere

Absolute paths are used as they are, so a file from elsewhere on the filesystem can be included.

## Standard library

The standard library includes (`#include 'actions/<category>'` and `#include 'stdfunc'`) are not affected by any of
the above. Only paths starting with `actions/` are standard library categories, so a folder in your project like
`actionsKit/` is included like any other folder.
