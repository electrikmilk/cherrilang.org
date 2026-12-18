---
title: Cryptography
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 5
---

# Cryptography Actions
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

{: .note }
> To use actions in this category, use this include statement:
>
> ```
> #include 'actions/crypto'
> ```

### Base 64 Decode

Base 64 decodes input.

```cherri
base64Decode(variable input): variable
```
{: .no-preview }

---

### Base 64 Encode

Base 64 encodes input.

```cherri
enum base64LineBreakMode {
    'Every 76 Characters',
    'Every 64 Characters',
    'None',
}

base64Encode(variable encodeInput, base64LineBreakMode ?breakMode = "Every 76 Characters"): text
```
{: .no-preview }

---

### Hash

Generate a hash of type using input.

```cherri
enum hashType {
    'MD5',
    'SHA1',
    'SHA256',
    'SHA512',
}

hash(variable input, hashType ?type = "MD5"): text
```
{: .no-preview }
