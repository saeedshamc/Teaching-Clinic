# پاسخ تمرین‌های جلسه ۱۰۲

## آسان
```lua
commands = {
  SaveAndFormat = function()
    vim.cmd("w")
    vim.lsp.buf.format()
  end,
}
```

### ۲. Statusline سفارشی
```lua
statusline = {
  show_git = true,
  show_diagnostics = true,
}
```

## سخت
```lua
vim.api.nvim_create_autocmd("LspAttach", {
  callback = function(ev)
    vim.keymap.set("n", "<leader>gd", vim.lsp.buf.definition)
  end,
})
```
