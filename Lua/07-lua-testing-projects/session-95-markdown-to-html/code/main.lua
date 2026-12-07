-- جلسه ۹۷ — Markdown to HTML
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local MD = require("markdown")

print("=== Markdown to HTML ===\n")

local md = [[# Welcome to Lua

This is a **bold** text and *italic* text.

## Features

- Fast and lightweight
- Easy to embed
- Great for games

## Code Example

```lua
local function hello()
  print("Hello, World!")
end
hello()
```

Inline `code` here.

## Links and Images

Check out [Lua.org](https://lua.org) for more.

![Lua Logo](https://lua.org/logo.png)

## Table

| Name | Age | City |
|------|-----|------|
| Ali  | 30  | Tehran |
| Sara | 25  | Shiraz |

> This is a blockquote.
> It can span multiple lines.
]]

print("--- Markdown Input ---")
print(md)
print("\n--- HTML Output ---")
local html = MD.convert(md)
print(html)

print("\nSESSION97-OK")
