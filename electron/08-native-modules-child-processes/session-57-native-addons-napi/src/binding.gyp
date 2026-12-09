{
  "targets": [{
    "target_name": "native_demo",
    "sources": ["native/addon.cc"],
    "include_dirs": ["<!@(node -p \"require('node-addon-api').include\")"]
  }]
}
