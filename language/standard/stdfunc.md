---
title: Standard Functions
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 25
---

# Standard Library of Functions

You can use the Cherri Standard Library of [functions](/language/functions) using the following syntax:

```cherri
#include 'stdfunc'
```
{: .no-preview }

This will give you access to the following functions. Note that functions are only included with your Shortcut if you use them.

## Scripting

### Choose from vCard

Prompt the user to choose from an array of [vCards](/language/vcards) with a prompt. Returns the chosen vCard item.

```cherri
chooseFromVCard(array items, text prompt)
```
{: .no-preview }

**Example Usage**

```cherri
#include 'stdfunc'

#include 'actions/text'
#include 'actions/web'

@items = []
repeat i for 3 {
  @items += makeVCard("Title", "Subtitle")
}

chooseFromVCard(@items, "Choose From Items")
```

---

### Run JavaScript

Runs the JavaScript code in `script` and returns the output.

```cherri
runJS(text script)
```
{: .no-preview }

**Basic Usage**

```cherri
#include 'stdfunc'

#include 'actions/text'
#include 'actions/web'

const jsonStr = '{\"name\": \"John\", \"age\": 30\}'

const code = "
    const json = JSON.parse('{jsonStr}')
    document.body.append(document.createTextNode(json.name));
"

const jsResult = runJS(code)

show(jsResult)
```

**Embedded JS File**

You can also use [`embedFile()`](/language/standard/builtin#base64-encode-file) to encode a large JS file into your Shortcut without needing to paste it.

`index.js`
```javascript
function output(output) {
    const text = document.createElement('div');
    text.innerText = output;
    document.body.appendChild(text);
}

output('Hello, World!');
```

`js.cherri`
```cherri
#include 'stdfunc'

#include 'actions/crypto'
#include 'actions/text'
#include 'actions/web'

const jsFile = embedFile("path/to/index.js")
const jsCode = base64Decode(jsFile)

@result = runJS(jsCode)

show(result)
```
{: .no-preview }
