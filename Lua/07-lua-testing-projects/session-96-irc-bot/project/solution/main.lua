-- پروژهٔ جلسه ۹۸ — Advanced IRC Bot
local Bot = require("bot")

print("=== Advanced IRC Bot Demo ===")

-- mock server با سناریوهای مختلف
local mockServer = {
  "PING :irc.server.com",
  ":alice!user@host JOIN #general",
  ":bob!user@host JOIN #general",
  ":alice!user@host PRIVMSG #general :hello!",
  ":alice!user@host MODE #general +o alice",
  ":bob!user@host PRIVMSG #general :!help",
  ":alice!user@host PRIVMSG #general :!roll 20",
  ":bob!user@host PRIVMSG #general :!topic",
  ":alice!user@host PRIVMSG #general :!users",
  ":bob!user@host PRIVMSG #general :!8ball is lua fun",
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
      if #mockServer > 0 then return table.remove(mockServer, 1) end
      return nil
    end,
  }
end

local client = createMockClient()
local bot = Bot.new(client, {
  nick = "AdvancedBot",
  channels = {"#general"},
})

-- add custom commands
bot:registerCommand("topic", function(bot, sender, channel, args)
  return "Current topic: Lua Programming Discussion"
end)

bot:registerCommand("users", function(bot, sender, channel, args)
  local count = 0
  for _ in pairs(bot.users) do count = count + 1 end
  return "Users in channel: " .. count
end)

bot:start()
for i = 1, 15 do bot:tick() end

print("\nBot stats:")
local stats = bot:stats()
print("  users tracked:", stats.users)
print("  channels:", stats.commands)
print("  uptime:", stats.uptime, "s")

print("\nDONE")
