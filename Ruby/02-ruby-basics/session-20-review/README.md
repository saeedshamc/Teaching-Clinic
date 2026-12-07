# جلسه ۲۰ — مرور و Capstone فاز ۱

## اهداف یادگیری
- مرور تمام مفاهیم فاز ۱
- ترکیب types، strings، arrays، hashes، loops، methods، blocks، exceptions، regex، IO
- پروژهٔ نهایی: Task Manager CLI
- Best practices و patterns

## مرور فاز ۱

### Types
- Integer، Float، String، Symbol، Array، Hash، Range، nil، true/false
- Type checking: `is_a?`, `kind_of?`, `instance_of?`, `respond_to?`
- Conversion: `to_i`, `to_f`, `to_s`, `to_a`, `to_h`, `to_sym`

### Strings
- Interpolation: `"#{var}"`
- Methods: `upcase`, `downcase`, `strip`, `split`, `join`, `gsub`, `sub`, `tr`
- Comparison: `==`, `<=>`, `include?`, `start_with?`, `end_with?`
- Heredocs: `<<~TEXT`, `<<'RAW'`

### Arrays
- Construction: `[1, 2, 3]`, `Array.new`, `(1..5).to_a`
- Access: `arr[0]`, `arr[-1]`, `arr.first`, `arr.last`, `arr[1..3]`
- Iteration: `each`, `map`, `select`, `reject`, `find`, `find_index`, `count`
- Operations: `+`, `-`, `*`, `&`, `|`, `flatten`, `compact`, `uniq`
- Sorting: `sort`, `sort_by`, `reverse`, `shuffle`

### Hashes
- Construction: `{key: value}`, `Hash.new`, `Hash[]`
- Access: `hash[:key]`, `hash.fetch`, `hash.dig`
- Iteration: `each`, `each_key`, `each_value`, `map`, `select`, `reject`
- Operations: `merge`, `merge!`, `invert`, `to_a`, `to_h`
- Default values: `Hash.new(0)`, `Hash.new { |h,k| h[k] = [] }`

### Ranges
- `(1..5)`, `(1...5)`, `(5..)`, `(..5)`
- Methods: `first`, `last`, `begin`, `end`, `size`, `step`, `include?`, `cover?`
- Iteration: `each`, `map`, `select`, `inject`
- Case/when with ranges

### Conditionals
- `if/elsif/else`, `unless`, `case/when`, ternary, modifier
- Truthiness: only `nil` and `false` are falsy
- `&&`, `||`, `!`, `&.`

### Loops
- `while`, `until`, `times`, `upto`, `downto`, `step`
- `each`, `each_with_index`, `loop do`
- Control: `break`, `next`, `redo`, `retry`
- Accumulation: `inject`, `each_with_object`

### Methods
- Parameters: positional, default, splat, keyword, `**kwargs`
- Return values: implicit, explicit, multiple
- Blocks: `yield`, `&block`, `block_given?`
- Visibility: `public`, `protected`, `private`
- `method_missing`, `respond_to_missing?`

### Procs و Lambdas
- `proc { }`, `lambda { }`, `->(x) { }`
- Closures، callbacks، memoization، method objects
- Arity differences

### Blocks
- `{ }` vs `do...end`
- Parameters و destructuring
- `yield` vs `&block`
- Custom iterators، resource management، transactions

### Enumerables
- `include Enumerable`
- Core methods: `map`, `select`, `reject`, `find`, `inject`, `each_with_object`
- Lazy enumerables: `.lazy`, `.force`
- Custom enumerables

### Exceptions
- `raise`, `rescue`, `ensure`, `retry`
- Custom exceptions: `< StandardError`
- Exception hierarchy
- Error handling patterns

### Regex
- Literal: `/pattern/`, flags: `i`, `m`, `x`
- Methods: `match?`, `match`, `scan`, `gsub`, `sub`, `split`
- Capture groups: `()`, `(?<name>)`, backreferences
- Lookahead/Lookbehind

### IO
- File read/write: `File.read`, `File.write`, `File.open`
- Modes: `r`, `w`, `a`, `r+`, `w+`, `a+`, `rb`, `wb`
- Operations: `File.exist?`, `File.size`, `Dir.glob`, `Dir.mkdir`
- STDIN/STDOUT/STDERR، StringIO، Tempfile، Binary IO

## Capstone: Task Manager CLI

یک Task Manager CLI بنویسید که:
- tasks را با JSON ذخیره کند
- add، list، complete، delete commands داشته باشد
- search و filter را پشتیبانی کند
- error handling و validation داشته باشد
- stats را نمایش دهد

## کد این جلسه

`code/main.rb` — مرور مفاهیم کلیدی + capstone demo.
