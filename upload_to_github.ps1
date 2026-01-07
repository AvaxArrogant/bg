# PowerShell script to initialize and push to GitHub

# Check if git is available
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not in the PATH. Please install Git to proceed."
    exit 1
}

# Initialize Git
Write-Host "Initializing Git repository..."
git init

# Add all files
Write-Host "Adding files..."
git add .

# Commit
Write-Host "Committing changes..."
git commit -m "Initial commit: Enhanced and rethemed Downtowners website with mobile-first design"

# Rename branch to main
git branch -M main

# Add remote
Write-Host "Adding remote origin..."
# Check if remote exists first to avoid error
if (git remote | Select-String "origin") {
    git remote set-url origin git@github.com:AvaxArrogant/bg.git
} else {
    git remote add origin git@github.com:AvaxArrogant/bg.git
}

# Push
Write-Host "Pushing to GitHub..."
git push -u origin main

Write-Host "Done!"
