-- unicode_utils.lua — Unicode-aware string utils
local U = {}

function U.charCount(s)
  return utf8.len(s) or 0
end

function U.charAt(s, n)
  local offset = utf8.offset(s, n)
  if not offset then return nil end
  local next_offset = utf8.offset(s, n + 1)
  if next_offset then
    return s:sub(offset, next_offset - 1)
  else
    return s:sub(offset)
  end
end

function U.reverse(s)
  local chars = {}
  for _, cp in utf8.codes(s) do
    table.insert(chars, utf8.char(cp))
  end
  local reversed = {}
  for i = #chars, 1, -1 do
    table.insert(reversed, chars[i])
  end
  return table.concat(reversed)
end

function U.truncate(s, n, suffix)
  suffix = suffix or "..."
  if U.charCount(s) <= n then return s end
  local result = {}
  local count = 0
  for _, cp in utf8.codes(s) do
    if count >= n - #suffix then break end
    table.insert(result, utf8.char(cp))
    count = count + 1
  end
  return table.concat(result) .. suffix
end

return U
