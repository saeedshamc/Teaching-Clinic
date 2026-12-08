# جلسه ۹۷ — پروژه ۲: Markdown→HTML Converter

## اهداف یادگیری
- Tokenizer و Parser برای markdown
- Regex برای inline formatting
- Block-level parsing (headers, lists, code blocks)
- HTML escaping
- ساختار modular

## پشتیبانی‌شده features

| Markdown | HTML |
|---|---|
| `# Heading` | `<h1>Heading</h1>` |
| `**bold**` | `<strong>bold</strong>` |
| `*italic*` | `<em>italic</em>` |
| `` `code` `` | `<code>code</code>` |
| `[text](url)` | `<a href="url">text</a>` |
| `- item` | `<ul><li>item</li></ul>` |
| `1. item` | `<ol><li>item</li></ol>` |
| ` ``` ` | `<pre><code>...</code></pre>` |

##rubric ارزیابی
- [ ] Headers (h1-h6)
- [ ] Bold و italic
n- [ ] Inline code
- [ ] Links
- [ ] Lists (ordered/unordered)
- [ ] Code blocks
- [ ] HTML escaping
- [ ] Paragraphs
