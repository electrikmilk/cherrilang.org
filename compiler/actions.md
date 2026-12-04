---
title: Adding Actions
layout: default
parent: Contributing
nav_order: 2
---

# Defining Actions

## Action Definitions

The easiest way to add actions from Shortcuts in Cherri is to define reusable actions using action definitions:

```cherri
action 'is.workflow.actions.setvariable' setVariable(text name: 'WFVariableName', variable input: 'WFInput')
```
{: .no-preview }

This can also be used with packages to create 3rd party action libraries.

[Learn more](/language/action-definitions){: .btn }

{: .note }
When contributing actions, if an action has a complex number of arguments, try your best to split the action into multiple actions using the `default` keyword to reduce the number of arguments and complexity.

## Raw Actions

You could also use either [functions](/language/functions) or [pastables](/language/copy-paste) to wrap a [raw action](/language/raw-actions).

## 3rd-party Distribution

Action definitions, raw actions wrapped in functions, or copy-pastes can then be included in a Cherri file and included either by our package manager, file sharing, or even git submodules.

[Learn more](/distribution){: .btn }

---

## Built-in Definitions

If an action needs additional logic, conditional parameters, etc., then that logic will need to be written in code in the compiler, which will require some understanding of Go.

It might be a little complicated to understand at first, but it's mostly an analog to action definitions, just in a Go struct. Standard actions are declared in Cherri in the [`actions`](https://github.com/electrikmilk/cherri/tree/main/actions) directory, and their Go logic is in [`actions_std.go`](https://github.com/electrikmilk/cherri/blob/main/actions_std.go).

Only standard actions should be defined in the compiler. Do not add 3rd-party actions as Go code, as they would become outdated. Define them with [action definitions](/language/action-definitions) in a Cherri package instead.

Actions are kept in the `actions` map, which has a key of type `string` and a value of type `*actionDefinition`.

```go
type actionDefinition struct {
	doc                selfDoc
	identifier         string
	appIdentifier      string
	overrideIdentifier string
	parameters         []parameterDefinition
	check              checkFunc
	makeParams         paramsFunc     // makeParams overrides automatic handling of arguments for custom logic based on the arguments collected.
	appendParams       map[string]any // appendParams allows for adding additional parameters not based on the provided arguments without affecting automatic handling.
	appendParamsFunc   paramsFunc     // appendParamsFunc allows for adding additional parameters based on the provided arguments without disabling automatic handling.
	decomp             func(action *ShortcutAction) (arguments []string)
	appIntent          appIntent
	outputType         tokenType
	defaultAction      bool // Default action for this identifier during decompilation.
	macOnly            bool
	nonMacOnly         bool
	minVersion         float64
	maxVersion         float64
	parsed             bool // parsed is false for an action defined only in Go, and is how a second Cherri definition of the same name is detected as a duplicate.
	internal           bool // internal marks a Cherri declaration that attaches to the logic of a compiler-defined action.
}
```

All types and helper functions associated with constructing actions and checking parsed argument inputs, etc. are
in [`action.go`](https://github.com/electrikmilk/cherri/blob/main/action.go).

### Internal actions

Keep only the logic in Go, and declare the action in Cherri with `internal`. The declaration inherits the `check`, `makeParams`, `appendParamsFunc` and `decomp` of the Go entry with the same name. Everything else comes from the declaration.

For example, this Go entry:

```go
"url": {
	makeParams: func(args []actionArgument) map[string]any {
		var urlItems []any
		for _, item := range args {
			urlItems = append(urlItems, paramValue(item, String))
		}

		return map[string]any{
			"Show-WFURLActionURL": true,
			"WFURLActionURL":      urlItems,
		}
	},
	decomp: decompInfiniteURLAction,
},
```

is declared in Cherri as:

```cherri
action internal url(text ...url)
```
{: .no-preview }

- The compiler errors on a declaration matching a Go entry without `internal`, or on `internal` with no Go entry.
- In an internal declaration, a parameter without `: 'key'` has no plist key. Write the key for parameters that should be written under their own name.
- Variadic parameters (`text ...url`, or `text ...?except` to allow zero values) are only allowed in internal actions, must be last, and cannot have a default value.

Actions in the `builtin` documentation category, such as `makeVCard` and `embedFile`, cannot be declared in Cherri and are defined entirely in Go.

### `doc`

The documentation of the action: its title, description, warning, category and subcategory.

### `identifier`

The identifier is the unique ending of the action's `WFWorkflowActionIdentifier`.

The identifier is optional if the name of the action lowercased already matches it. If no `identifier` is defined, the name is used instead, and its case is changed to lowercase.

In a declaration, the identifier is the quoted raw string before the name:

```cherri
action 'alert' showAlert(text message: 'WFAlertActionMessage')
```
{: .no-preview }

### `appIdentifier`

This sets the base bundle identifier of the action that will be prepended to the `identifier`. By default, this is `is.workflow.actions`, as most standard Shortcuts actions have this base identifier.

This is meant for stock apps not defined in Shortcuts. 3rd-party actions from user-installed apps should not be added to the compiler. Define them with action definitions in a Cherri package instead.

### `overrideIdentifier`

The full identifier, used verbatim. This is used for `rawAction` to allow it to override the identifier completely with the collected identifier string, and for declarations with a full identifier.

### `appIntent`

The app intent of the action, which adds the `AppIntentDescriptor` parameter. It is set by referencing an app intent in a declaration.

[Learn more](/language/action-definitions#app-intents){: .btn }

### `parameters`

Parameters are defined using a `parameterDefinition` for each parameter. Its `name` is used in documentation and error messages, and its `validType` is compared against the value type of the argument received in parsing. The parameters are also used to know the required arguments for the action. These checks happen during parsing, right after parsing the arguments for the action.

Parameters correlate almost directly to arguments.

```go
type parameterDefinition struct {
	name         string
	validType    tokenType
	key          string
	defaultValue any
	enum         string
	qty          bool
	ref          bool
	optional     bool
	infinite     bool
	literal      bool
}
```

| Field          | Declaration | Description                                                                                                                                                         |
|----------------|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `name`         | `message`   | The name of the argument shown in documentation, warnings, and errors.                                                                                              |
| `validType`    | `text`      | The type that the argument should match or evaluate to. If it is `Variable`, the type check is much more forgiving and acts more like any type could be entered. |
| `key`          | `: 'key'`   | The key in `WFWorkflowActionParameters` the argument is written to.                                                                                                |
| `defaultValue` | `= value`   | The default value. The argument is not required, and the user is warned if the value they enter is the same as the default.                                         |
| `enum`         | enum type   | The name of the enumeration the value is restricted to.                                                                                                             |
| `qty`          | `#`         | The argument is a quantity.                                                                                                                                         |
| `ref`          | `&`         | The argument accepts a reference.                                                                                                                                   |
| `optional`     | `?`         | The argument is not required.                                                                                                                                       |
| `infinite`     | `...`       | Any number of arguments can be entered for this parameter.                                                                                                          |
| `literal`      | `!`         | The argument must be a literal value, not a variable.                                                                                                               |

If `makeParams` is not set, the parameter value for each argument is made automatically using its `key`. Nothing is written for an argument that is not given, is `nil`, or whose parameter has no key.

The Shortcuts app does this with many parameters that it has a default value for, if an actions parameter is not specified, it fills in the gap and goes with the default value for that parameter for that action, as defined in the Shortcuts app itself for that action. This should be done when possible, as it makes for a much smaller Shortcut file on average.

### `check`

This field takes a `checkFunc`, which is a function that accepts the collected arguments (`[]actionArgument`) and the action definition. It is called when the action is checked at parsing.

### `makeParams`

This field takes a `paramsFunc`, which is a function that accepts the collected arguments and returns a `map[string]any`. It overrides the automatic handling of arguments, and what it returns is added to the `WFWorkflowActionParameters` dictionary for the action.

Use `argumentValue(args, idx)` to convert an argument based on its parameter definition, or `paramValue(arg, handleAs)` to convert it as a specific type.

### `appendParams`

Parameters that are always added to the action, without affecting automatic handling. In a declaration, this is the dictionary after the definition:

```cherri
action 'output' outputOrClipboard(text output: 'WFOutput') {
    "WFNoOutputSurfaceBehavior": "Copy to Clipboard"
}
```
{: .no-preview }

### `appendParamsFunc`

This takes a `paramsFunc` like `makeParams`, but only adds to the parameters of the action based on the arguments, without disabling automatic handling. Check the length of `args` before accessing an argument, as it may not have been given.

### `decomp`

Used for decompilation. It receives the action from the Shortcut and returns its arguments.

[Learn more](/compiler/decompilation){: .btn }

### `outputType`

Sets the output type for this action. This is used to type-check the usage of the output. In a declaration, add `: type` after the parameters.

### `defaultAction`

If multiple action definitions use the same identifier, this action is used by default during decompilation if no other actions match better. Set with the `default` keyword.

### `macOnly`

Sets whether or not this action is a macOS-only action. This is mainly used if `#define mac false` is set, so that we can error out and inform the user they are using a Mac-only action in a non-Mac Shortcut. Set with `mac` in a declaration.

### `nonMacOnly`

Sets whether or not this action is a iOS/iPadOS-only action. This is mainly used if `#define mac true` is set, so that we can error out and inform the user they are using a non-macOS-only action in a macOS Shortcut. Set with `!mac` in a declaration.

### `minVersion`

Sets the minimum version this action was added in. If the version set with `#define version` is lower than `minVersion`, we error out and inform the user they are using an action that is not in their target version.

### `maxVersion`

Sets the version after which this action was removed or significantly modified. If the target version is higher than `maxVersion`, we error out, otherwise the user is warned that the action has been deprecated.

### `parsed` and `internal`

These are set by the compiler. `parsed` is false for an action defined only in Go, and is how a second Cherri definition of the same name is detected as a duplicate. `internal` marks a declaration that attaches to the logic of a compiler-defined action.

---

When contributing actions, if an action has a complex number of arguments, try your best to split the action into
multiple actions to reduce the number of arguments and complexity.
