#!/bin/bash
set -e
cd "$(dirname "$0")"
echo "Publishing..."
dotnet publish -c Release -o ./publish
zip -r app.zip publish/
echo "Deploying to $DEPLOY_HOST..."
scp app.zip "$DEPLOY_USER@$DEPLOY_HOST:/var/www/app/"
ssh "$DEPLOY_USER@$DEPLOY_HOST" "cd /var/www/app && unzip -o app.zip && systemctl restart clinic-api"
echo "Deployed."
