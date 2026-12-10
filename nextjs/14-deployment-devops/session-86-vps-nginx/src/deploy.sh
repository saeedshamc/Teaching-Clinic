#!/bin/bash
# deploy.sh — deploy Next.js on VPS

set -e
cd /var/www/my-app

git pull origin main
npm ci
npm run build
pm2 restart my-app
pm2 save
