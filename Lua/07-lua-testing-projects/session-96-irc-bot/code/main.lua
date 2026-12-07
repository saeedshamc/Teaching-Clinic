-- جلسه ۹۸ — IRC Bot
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Bot = require("bot")

print("=== IRC Bot Demo ===")
print("(mock server — no real connection)\n")

-- mock server responses
local mockServer = {
  {"PING :irc.server.com"},
  {":alice!user@host JOIN #test"},
  {":bob!user@host PRIVMSG #test :hello everyone"},
  {":alice!user@host PRIVMSG #test :!help"},
  {":bob!user@host PRIVMSG #test :!ping"},
  {":alice!user@host PRIVMSG #test :!roll"},
  {":alice!user@host PRIVMSG #test :!8ball will it rain"},
  {":bob!user@host PRIVMSG #test :!joke"},
  {":alice!user@host PRIVMSG #test :!time"},
  {"PING :irc.server.com"},
}

local function createMockClient()
  local sent = {}
  return {
    sent = sent,
    send = function(self, data)
      table.insert(sent, data)
      print("  → " .. data)
    end,
    receive = function(self)
      if #mockServer > 0 then
        return table.remove(mockServer, 1)
      end
      return nil
    end,
  }
end

local client = createMockClient()
local bot = Bot.new(client, {
  nick = "TestBot",
  channels = {"#test"},
})

-- run
bot:start()

for i = 1, 10 do
  bot:tick()
end

print("\n=== Bot responses sent:", #client.sent, "===")
print("\nSESSION98-OK")
