#!/usr/bin/env bash
# Safe symlink/hardlink demo inside /tmp
set -eu
cd /tmp && rm -rf linkdemo && mkdir linkdemo && cd linkdemo
echo "real content" > target.txt
ln -s target.txt sym.txt
ln target.txt hard.txt
ls -li target.txt sym.txt hard.txt
echo "--- read through links ---"
cat sym.txt; cat hard.txt
echo "--- remove original name ---"
rm target.txt
cat hard.txt          # still works (same inode)
cat sym.txt 2>&1 || echo "symlink broken (expected)"
