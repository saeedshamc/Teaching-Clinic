-- vim_stub.lua — Minimal vim API simulation for standalone testing
local vim = {
  current = {
    buffer = {name="", filetype="", line=1, col=1},
    window = {},
  },
  g = {},
  o = {},
  bo = {},
  wo = {},
  fn = {},
  api = {},
  lsp = {},
  treesitter = {},
  _autocmds = {},
  _commands = {},
  _keymaps = {},
}

function vim.api.nvim_create_autocmd(event, opts)
  vim._autocmds[event] = opts.callback or function() end
end

function vim.api.nvim_create_user_command(name, fn, opts)
  vim._commands[name] = {callback=fn, opts=opts or {}}
end

vim.keymap = {}

function vim.keymap.set(mode, lhs, rhs, opts)
  vim._keymaps[lhs] = {mode=mode, rhs=rhs, opts=opts or {}}
end

function vim.api.nvim_buf_get_name(buf)
  return vim.current.buffer.name
end

function vim.api.nvim_buf_get_option(buf, opt)
  return vim.current.buffer[opt] or ""
end

function vim.api.nvim_win_get_cursor(win)
  return {vim.current.buffer.line, vim.current.buffer.col}
end

function vim.fn.getcwd()
  return "/home/user/project"
end

function vim.fn.fnamemodify(name, mod)
  return name
end

function vim.fn.mode()
  return "n"
end

function vim.fn.line(...)
  return vim.current.buffer.line
end

function vim.fn.expand(...)
  return vim.current.buffer.name
end

function vim.trigger_autocmd(event)
  local cb = vim._autocmds[event]
  if cb then cb({buf=vim.current.buffer}) end
end

return vim
