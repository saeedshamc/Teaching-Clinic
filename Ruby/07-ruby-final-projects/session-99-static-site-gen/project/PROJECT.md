# پروژه جلسه ۹۹ — Static Site Generator

## صورت مسئله
یک Static Site Generator کامل بسازید با معماری modular:

```
site_gen/
├── markdown.rb       # Markdown converter
├── template.rb       # ERB renderer
├── generator.rb      # Site generator
├── front_matter.rb   # YAML front matter parser
└── main.rb           # CLI entry
```

##rubric ارزیابی
- [ ] Markdown → HTML conversion
- [ ] ERB layout template
- [ ] Front matter parsing (title, date, tags)
- [ ] Directory traversal
- [ ] Index generation با sorted pages
- [ ] 404 page
- [ ] Clean output structure
