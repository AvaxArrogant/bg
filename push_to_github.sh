#!/bin/bash

# Configure generic identity if not set
git config user.email "ai@downtowners.com"
git config user.name "Downtowners AI"

# Initialize and add files
git init
git add .
git commit -m "Initial commit: Enhanced and rethemed Downtowners website with mobile-first design"
git branch -M main

# Set remote (handling existing remote)
if git remote | grep -q "origin"; then
    git remote set-url origin git@github.com:AvaxArrogant/bg.git
else
    git remote add origin git@github.com:AvaxArrogant/bg.git
fi

# Push
echo "Pushing to GitHub..."
git push -u origin main
