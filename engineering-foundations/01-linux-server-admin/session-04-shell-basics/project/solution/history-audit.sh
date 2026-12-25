#!/usr/bin/env bash
# Inspect your own shell history safely (read-only).
history | tail -20
echo "---"
cat ~/.bash_history 2>/dev/null | tail -10 || echo "no history file"
