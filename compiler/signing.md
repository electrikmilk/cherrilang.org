---
title: Signing
layout: default
parent: Contributing
nav_order: 7
---

# Signing Shortcuts

Apple has used an internal algorithm to "sign" Shortcuts since iOS 15 and macOS 12. It is required to sign a Shortcut to share/import them into the Shortcuts app and run them on Apple platforms.

This is built into the Shortcuts app, but must be implemented manually outside of it. The compiler runs the `shortcuts` binary, specifically with its `sign` subcommand.

We pass it the input path (`-i`) of the unsigned Shortcut, which is determined by where the input file is located. It is kept there if it is rejected by the binary which refuses to sign it for whatever reason, usually a formatting error.

We also pass it the output path (`-o`) for the Shortcut, which is defaulted to where the input file is located or can be set by the user using the `-o=` or `--output=` argument.

And finally, we pass it the signing mode (`-m`,) which is set to `contacts` by default (`people-who-know-me`) but can be set to `anyone` by the user using the `-s=` or `--share=` argument. The signing mode does not apply to signing services.

Future release
{: .label .label-purple }

If we are not running on Darwin (macOS kernel), or the `shortcuts` binary fails to sign the Shortcut, the compiler
lists the signing options and exits. It does not send your Shortcut to a signing service unless you ask it to. Outside
macOS, this happens before compiling.

## Signing services

Future release
{: .label .label-purple }

The `--signing-server=` argument uses a remote signing service, even on macOS.

{: .warning }
Your Shortcut is uploaded to the signing service. Publicly hosted services are operated by third parties, so how much you trust them with your Shortcut is up to you.

| Value | Service |
|---|---|
| `shortcuty` | [Shortcuty](https://github.com/Shortcuty/Signing-Server-API-Documentation). No API key needed, and it only signs for `anyone`, so `--share=contacts` is an error. |
| `hubsign` | RoutineHub's [HubSign](https://routinehub.co/membership), which requires a RoutineHub API key provided using the `--routinehub-api-key=` argument. |
| A URL | A server running [shortcut-signing-server](https://github.com/scaxyz/shortcut-signing-server), even a local one in theory (not tested). |

```bash
cherri file.cherri --signing-server=shortcuty
cherri file.cherri --signing-server=hubsign --routinehub-api-key=KEY
cherri file.cherri --signing-server=https://example.com/sign
```

### Other servers

By default, a server URL is sent the JSON that shortcut-signing-server takes. Add `--signing-api=form` to upload the
Shortcut as form data instead, in a field named `file`.

```bash
cherri file.cherri --signing-server=https://example.com/sign --signing-api=form
```

A request is retried, up to 3 attempts, if the service is rate limited, returns a server error, or answers with a web
page that has a `200` or `403` status, such as a Cloudflare challenge. Any other web page, such as a `404` from a wrong
URL, fails right away.
