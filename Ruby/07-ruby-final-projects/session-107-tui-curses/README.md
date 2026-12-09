# جلسه ۱۰۷ — پروژه ۱۲: TUI Framework (ANSI)

## اهداف یادگیری
- ANSI escape sequences برای ترمینال
- Screen buffer و cursor positioning
- Widget system (Label, Input, Button, List, Progress)
- Event loop و keyboard input
- Layout management

## ANSI Escape Sequences

| Sequence | Function |
|---|---|
| `\e[H` | Cursor home |
| `\e[{row};{col}H` | Cursor position |
| `\e[{n}A/B/C/D` | Move cursor |
| `\e[2J` | Clear screen |
| `\e[?25l` | Hide cursor |
| `\e[?25h` | Show cursor |
| `\e[7m` | Reverse video |
| `\e[0m` | Reset |
| `\e[{fg};{bg}m` | Colors |

##rubric ارزیابی
- [ ] ANSI escape sequences
- [ ] Screen buffer
- [ ] Widget system
- [ ] Event loop
- [ ] Keyboard input handling
