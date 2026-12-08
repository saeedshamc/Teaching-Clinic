# پروژه جلسه ۹۷ — Markdown→HTML Converter

## صورت مسئله
یک Markdown to HTML converter کامل بسازید با معماری modular:

```
markdown_converter/
├── converter.rb      # Main converter class
├── tokenizer.rb      # Line tokenizer
├── renderer.rb       # HTML renderer
└── inline.rb         # Inline formatting
```

##rubric ارزیابی
- [ ] Headers h1-h6
- [ ] Bold/italic/code/links
- [ ] Lists (ul/ol) با nesting
- [ ] Code blocks
- [ ] Blockquotes
- [ ] Horizontal rules
- [ ] HTML escaping
- [ ] Modular architecture
