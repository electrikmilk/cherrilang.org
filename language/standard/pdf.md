---
title: PDF
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 15
---

# PDF Actions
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
> #include 'actions/pdf'
> ```

### Get PDF Text

Get text from PDF.

```cherri
getPDFText(variable pdfFile, bool ?richText = false, bool ?combinePages = true, text ?headerText, text ?footerText)
```
{: .no-preview }

---

### Make Image from PDF Page

Returns an image of the provided PDF.

```cherri
enum colorSpace {
    'RGB',
    'Gray',
}

makeImageFromPDFPage(variable pdf, colorSpace ?colorSpace = "RGB", text ?pageResolution = "300")
```
{: .no-preview }

---

### Make PDF

Make a PDF file using the provided input.

```cherri
enum PDFMergeBehaviors {
    'Append',
    'Shuffle',
}

makePDF(variable input, bool ?includeMargin = false, PDFMergeBehaviors ?mergeBehavior = "Append")
```
{: .no-preview }

---

### Optimize PDF

Returns a compressed version of the PDF.

```cherri
optimizePDF(variable pdfFile)
```
{: .no-preview }

---

### Split PDF

Splits a PDF into pages.

```cherri
splitPDF(variable pdf): array
```
{: .no-preview }
