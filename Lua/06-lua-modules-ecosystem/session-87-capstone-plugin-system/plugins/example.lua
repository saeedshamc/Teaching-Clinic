-- plugin_example.lua — نمونه plugin برای loadfile
return {
  name = "example",
  version = "1.0",
  description = "Example plugin loaded from file",
  
  init = function(app)
    print("example plugin: init")
    app.example = {loaded = true}
  end,
  
  update = function(app, dt)
    -- کار دوره‌ای
  end,
  
  shutdown = function(app)
    print("example plugin: shutdown")
  end,
}
