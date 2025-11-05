#!/bin/bash

# Script to push Burial Savings clone to GitHub
echo "🚀 Pushing Burial Savings clone to GitHub..."

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
fi

# Add all files
echo "Adding files to git..."
git add .

# Commit changes
echo "Committing changes..."
git commit -m "Fix: Remove @tailwindcss/postcss dependency and update PostCSS config"

# Add remote origin if not exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "Adding remote origin..."
    git remote add origin https://github.com/daroustamian-web/burial-test.git
fi

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main

echo "✅ Successfully pushed to GitHub!"
echo "🌐 Your repository: https://github.com/daroustamian-web/burial-test"
echo "🚀 Vercel will automatically redeploy!"
