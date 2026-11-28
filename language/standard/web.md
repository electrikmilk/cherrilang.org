---
title: Web
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 23
---

# Web Actions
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
> #include 'actions/web'
> ```

### Open Custom X-Callback URL

```cherri
openCustomXCallbackURL(text url, text ?successKey, text ?cancelKey, text ?errorKey, text ?successURL)
```
{: .no-preview }

## Articles

### Get Article

Get article from webpage.

```cherri
getArticle(text webpage)
```
{: .no-preview }

---

### Get Article Detail

Get a detail about an article.

```cherri
getArticleDetail(variable article, text detail)
```
{: .no-preview }

## Giphy

### Get GIFs from Giphy

Gets a number of GIFs from Giphy for a search query.

```cherri
getGifs(text query, number ?gifs = 1)
```
{: .no-preview }

---

### Search Giphy

Gets GIFs from Giphy for a search query.

```cherri
searchGiphy(text query)
```
{: .no-preview }

## HTTP

### Download URL

Download the contents of a URL.

```cherri
downloadURL(text url, dictionary! ?headers): variable
```
{: .no-preview }

---

### File Request

Send a `method` file request to `url` with `body` and optional `headers.

```cherri
enum HTTPMethod {
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
}

fileRequest(text url, HTTPMethod ?method, variable ?body, dictionary! ?headers)
```
{: .no-preview }

---

### Form Request

Send a `method` request to `url` with `body` and optional `headers.

```cherri
enum HTTPMethod {
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
}

formRequest(text url, HTTPMethod ?method, dictionary! ?body, dictionary! ?headers)
```
{: .no-preview }

#### File fields

New in Cherri 3
{: .label .label-green }

A `body` value that is only a variable reference prefixed with `$` is sent as a file instead of text. This is the same `$` syntax [raw actions](/language/raw-actions#variable-values) use for variable values.

```cherri
@file = ShortcutInput
formRequest("https://example.com/upload", "POST", {
    "file": "${@file}",
    "title": "Photo"
})
```
{: .no-preview }

Use `{@file}` instead to send the variable as text. File fields are only supported at the top level of `body`, and a value that starts with `${` but is not a single variable reference is an error.

---

### JSON Request

Send a `method` JSON request to `url` with `body` and optional `headers.

```cherri
enum HTTPMethod {
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
}

jsonRequest(text url, HTTPMethod ?method, dictionary! ?body, dictionary! ?headers)
```
{: .no-preview }

## RSS

### Get RSS

Get RSS feed contents at URL. Limited by number of items.

```cherri
getRSS(number items, text url)
```
{: .no-preview }

---

### Get RSS Feeds

Get feeds from multiple URLs.

```cherri
getRSSFeeds(text urls)
```
{: .no-preview }

## Safari

### Add to Reading List

Add a link to the reading list.

```cherri
addToReadingList(text ...url)
```
{: .no-preview }

---

### Get Current URL

Get current URL in Safari.

```cherri
getCurrentURL()
```
{: .no-preview }

---

### Get Webpage Contents

Get contents of Webpage from Safari.

```cherri
getWebpageContents(text url)
```
{: .no-preview }

---

### Get Webpage Detail

Get a detail about a provided webpage.

```cherri
enum webpageDetail {
    'Page Contents',
    'Page Selection',
    'Page URL',
    'Name',
}

getWebPageDetail(variable webpage, webpageDetail detail)
```
{: .no-preview }

---

### Run JavaScript on Webpage

Run some custom JavaScript on the current webpage in Safari.

```cherri
runJavaScriptOnWebpage(text javascript)
```
{: .no-preview }

---

### Search Web

Search the web using a provided search engine and query.

```cherri
enum searchEngine {
    'Amazon',
    'Bing',
    'DuckDuckGo',
    'eBay',
    'Google',
    'Reddit',
    'Twitter',
    'Yahoo!',
    'YouTube',
}

searchWeb(searchEngine engine, text query)
```
{: .no-preview }

---

### Show Webpage

Show webpage using Safari.

```cherri
showWebpage(text url, bool ?useReader)
```
{: .no-preview }

## URLs

### Expand URL

Get the expanded version of a URL. For instance, returns the full URL for a short URL, or the URL which a URL immediately redirects to, etc.

```cherri
expandURL(text url)
```
{: .no-preview }

---

### Get URL Detail

Get a detail about a URL.

```cherri
enum URLDetail {
    'Scheme',
    'User',
    'Password',
    'Host',
    'Port',
    'Path',
    'Query',
    'Fragment',
}

getURLDetail(text url, URLDetail detail)
```
{: .no-preview }

---

### Get URL Headers

Get the headers from a URL.

```cherri
getURLHeaders(text url)
```
{: .no-preview }

---

### Get URLs

Get URLs from `input`.

```cherri
getURLs(text input): array
```
{: .no-preview }

---

### Open URL

Open URL in default browser.

```cherri
openURL(text url)
```
{: .no-preview }

---

### Open X-Callback URL

```cherri
openXCallbackURL(text url)
```
{: .no-preview }

---

### URL

Create a URL value.

```cherri
url(text ...url)
```
{: .no-preview }

---

### URL Decode

Decode text from URL encoding.

```cherri
urlDecode(text input): text
```
{: .no-preview }

---

### URL Encode

Encode text for a URL.

```cherri
urlEncode(text input): text
```
{: .no-preview }
