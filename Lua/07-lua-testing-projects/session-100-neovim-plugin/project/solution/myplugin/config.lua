-- myplugin/config.lua — Plugin configuration
local M = {
  statusline = {
    show_filetype = true,
    show_line = true,
    separator = " | ",
  },
  commands = {},
  keymaps = {},
}

function M.setup(opts)
  -- merge user config
  for k, v in pairs(opts or {}) do
    if type(v) == "table" and type(M[k]) == "table" then
      for k2, v2 in pairs(v) do
        M[k][k2] = v2
      end
    else
      M[k] = v
    end
  end
end

return M
