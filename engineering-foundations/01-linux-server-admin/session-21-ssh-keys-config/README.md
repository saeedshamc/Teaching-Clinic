# جلسهٔ ۲۱ — SSH: Keys و Config

## اهداف یادگیری
- key-based authentication (چرا بهتر از password)
- `ssh-keygen` با algorithmهای مختلف
- `~/.ssh/config` برای Host aliases
- `authorized_keys` format و options
- agent forwarding

## پیش‌نیازها
- جلسه‌های ۱۹–۲۰ (networking)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا key auth؟

- پسورد brute-force می‌شود؛ private key نه
- می‌توانید passphrase روی key بگذارید (رمزنگاری key)
- `ssh-agent` passphrase را cache می‌کند
- authorized_keys granular control دارد

## مبحث ۲ — ساخت کلید

```bash
ssh-keygen -t ed25519 -C "my-laptop"          # بهترین — modern default
ssh-keygen -t rsa -b 4096 -C "legacy"        # RSA برای سیستم‌های قدیمی
ssh-keygen -t ecdsa -b 521 -C "ec"           # ECDSA
ssh-keygen -p ~/.ssh/old_key                  # add/change passphrase
ssh-keygen -y -f ~/.ssh/key                   # derive public from private
ssh-keygen -lf ~/.ssh/key.pub                 # fingerprint
```

**Ed25519** را استفاده کنید مگر دلیلی برای RSA باشد.

## مبحث ۳ — اتصال اولیه

```bash
# کپی public key به server
ssh-copy-id user@host           # یا دستی:
cat ~/.ssh/id_ed25519.pub | ssh user@host 'mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys'

# connect
ssh user@host
ssh -i ~/.ssh/custom_key user@host
ssh -p 2222 user@host           # non-standard port
```

## مبحث ۴ — ~/.ssh/config

`src/ssh_config_sample` — Host blocks:

```sshconfig
Host ef-vm
    HostName 192.168.1.100
    User alice
    IdentityFile ~/.ssh/ef_vm_key
    IdentitiesOnly yes

Host *.internal.example.com
    User deploy
    ProxyJump bastion.example.com
```

بعد: `ssh ef-vm` به‌جای تایپ کامل.

## مبحث ۵ — authorized_keys

هر خط: `[options] keytype base64 comment`

```
from="192.168.1.0/24",no-pty ssh-ed25519 AAAA... deploy@laptop
command="/usr/local/bin/git-shell" ssh-ed25519 AAAA... ci-bot
```

Options: `from=`, `no-pty`, `no-agent-forwarding`, `command=`, `restrict`.

## مبحث ۶ — ssh-agent

```bash
eval $(ssh-agent)          # start agent
ssh-add ~/.ssh/id_ed25519  # add key (passphrase prompt once)
ssh-add -l                 # list
ssh-add -D                 # delete all
```

## کد
- `src/ssh_config_sample` — Host aliases
- `src/authorized_keys_sample` — با options
- `src/sshkey_parse.py` + tests — parser برای authorized_keys و ssh_config (۴ تست پاس)
- `src/ssh-lab.sh` — تولید کلید + تست اتصال local در ef-vm

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `Permission denied (publickey)` | key نیست در authorized_keys | `ssh -v` ببینید کدام key offer شد |
| `bad permissions` | ~/.ssh یا authorized_keys permission غلط | `chmod 700 ~/.ssh && chmod 600 authorized_keys` |
| key کار نمی‌کند بعد از کپی | line break/encoding | `cat -A` چک کنید — یک line باشد |
| agent key offer نمی‌کند | agent پاک شده | `ssh-add -l` |
| `Too many authentication failures` |_keys زیاد offer می‌شود | `IdentitiesOnly yes` در config |

## بهترین Practices
- ed25519 برای keys جدید
- passphrase روی keys مهم
- `IdentitiesOnly yes` برای جلوگیری از offer بیش از حد
- `authorized_keys` با `from=` و `restrict` برای restricted access
- هرگز private key را commit نکنید — فقط `.pub`

## جمع‌بندی

SSH key auth و config را مسلط شدید — برای sessionهای hardening/tunnels بعدی لازم است.

**جلسهٔ بعدی:** session-22 — SSH hardening

## لینک‌های مرتبط
- `Bash/` — ssh commands
- `06-web-cyber-security/session-152` — SSH در security context
