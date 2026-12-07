-- bot.lua — IRC Bot
local Bot = {}
Bot.__index = Bot

function Bot.new(client, config)
  return setmetatable({
    client = client,
    nick = config.nick or "LuaBot",
    channels = config.channels or {},
    users = {},
    running = false,
    commands = {},
    startTime = os.time(),
  }, Bot)
end

function Bot:registerCommand(name, fn)
  self.commands[name] = fn
end

function Bot:registerDefaults()
  self:registerCommand("help", function(bot, sender, channel, args)
    return "Commands: !help !ping !roll !8ball !joke !time !quit"
  end)
  
  self:registerCommand("ping", function(bot, sender, channel, args)
    return "pong!"
  end)
  
  self:registerCommand("roll", function(bot, sender, channel, args)
    local sides = tonumber(args[1]) or 6
    return "rolled a " .. sides .. ": " .. math.random(1, sides)
  end)
  
  self:registerCommand("8ball", function(bot, sender, channel, args)
    local answers = {
      "Yes", "No", "Maybe", "Ask again later",
      "Cannot predict now", "Don't count on it", "Signs point to yes"
    }
    return "Magic 8-ball says: " .. answers[math.random(#answers)]
  end)
  
  self:registerCommand("joke", function(bot, sender, channel, args)
    local jokes = {
      "Why do programmers prefer dark mode? Because light attracts bugs.",
      "There are only 10 types of people: those who understand binary and those who don't.",
      "A SQL query walks into a bar, approaches two tables and asks: 'May I join you?'"
    }
    return jokes[math.random(#jokes)]
  end)
  
  self:registerCommand("time", function(bot, sender, channel, args)
    return "Current time: " .. os.date("%H:%M:%S")
  end)
  
  self:registerCommand("uptime", function(bot, sender, channel, args)
    local uptime = os.time() - bot.startTime
    return "Uptime: " .. math.floor(uptime/60) .. " minutes"
  end)
end

function Bot:start()
  self.running = true
  self:registerDefaults()
  self.client:send("NICK " .. self.nick)
  self.client:send("USER " .. self.nick .. " 0 * :Lua Bot")
  for _, ch in ipairs(self.channels) do
    self.client:send("JOIN " .. ch)
  end
end

function Bot:tick()
  local line = self.client:receive()
  if not line then return end
  
  -- handle PING
  if line:match("^PING") then
    local server = line:match("PING :(.*)$") or "server"
    self.client:send("PONG :" .. server)
    return
  end
  
  -- parse PRIVMSG
  local sender, channel, message = self:parsePrivmsg(line)
  if not sender or not message then return end
  
  -- track users
  self.users[sender] = true
  
  -- check for command
  if message:sub(1,1) == "!" then
    self:handleCommand(sender, channel, message)
  end
end

function Bot:parsePrivmsg(line)
  -- :nick!user@host PRIVMSG #channel :message
  local sender = line:match("^:([^!]+)!")
  local channel = line:match("PRIVMSG (%S+) :")
  local message = line:match("PRIVMSG %S+ :(.+)$")
  return sender, channel, message
end

function Bot:handleCommand(sender, channel, message)
  -- parse !command args
  local parts = {}
  for word in message:gmatch("%S+") do table.insert(parts, word) end
  
  local cmdName = parts[1]:sub(2):lower()  -- remove !
  local args = {}
  for i = 2, #parts do table.insert(args, parts[i]) end
  
  local cmd = self.commands[cmdName]
  if cmd then
    local reply = cmd(self, sender, channel, args)
    if reply then
      self.client:send("PRIVMSG " .. channel .. " :" .. reply)
    end
  else
    self.client:send("PRIVMSG " .. channel .. " :Unknown command: " .. cmdName)
  end
end

function Bot:stop()
  self.running = false
  self.client:send("QUIT :Bot shutting down")
end

function Bot:stats()
  local userCount = 0
  for _ in pairs(self.users) do userCount = userCount + 1 end
  return {
    users = userCount,
    commands = #self.channels,
    uptime = os.time() - self.startTime,
  }
end

return Bot
