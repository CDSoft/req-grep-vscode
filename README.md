# req-grep-vscode

VS Code extension to search requirements and references from the
[req](https://codeberg.org/cdsoft/req) traceability software.

This is the VS Code counterpart of
[req-grep.nvim](https://codeberg.org/cdsoft/req-grep.nvim).

Requirements and references are identified using tags in the following format:

```text
[xxx:yyy]
```

## Features

- Detects requirement and reference tags under the current cursor position.
- Searches for the corresponding requirements and references with a
  literal (fixed-string) search in the VS Code Search view.
- Starts a global regular-expression search when no tag is found under
  the cursor, restricted to the configured tag patterns.
- Provides a configurable command and keybinding.
- Respects `.gitignore` through the VS Code search settings
  (`search.useIgnoreFiles`).

## Requirements

- VS Code >= 1.85

## Installation

From source:

```sh
npm install
npm run compile
```

Then press `F5` in VS Code to launch an Extension Development Host, or
package the extension with [`vsce`](https://github.com/microsoft/vscode-vsce).

## Configuration

```json
{
  "req-grep.tags": ["[A-Za-z0-9._-]+"]
}
```

`req-grep.tags` contains the list of tag patterns to be searched globally
when no requirement is found under the cursor.

## Usage

Place the cursor anywhere inside a requirement or reference tag
(or everywhere else for a global search):

```text
Some text [xxx:yyy] some more text
```

Press `ctrl+alt+r` (`cmd+alt+r` on macOS) or run the command
`Req Grep: Search requirement or reference` from the Command Palette.

The extension extracts:

```text
:yyy]
```

and opens the VS Code Search view with a fixed-string search for this
identifier. When the cursor is not on a tag, it opens the Search view with
a regular-expression search matching all configured tags.

## License

GPL-3.0-or-later, same license as
[req-grep.nvim](https://codeberg.org/cdsoft/req-grep.nvim).
