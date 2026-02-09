# Deploying to GitHub Pages

This guide will help you deploy the Tuition Tax Credit Calculator to GitHub Pages.

## Prerequisites

1. A GitHub account
2. Your code pushed to a GitHub repository

## Step-by-Step Deployment

### 1. Enable GitHub Pages in Repository Settings

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions** (not "Deploy from a branch")
4. Save the settings

### 2. Push Your Code

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically:
- Build your Next.js app as a static site
- Deploy it to GitHub Pages

Simply push your code to the `main` or `master` branch:

```bash
git add .
git commit -m "Configure for GitHub Pages deployment"
git push origin main
```

### 3. Monitor Deployment

1. Go to the **Actions** tab in your repository
2. Watch the workflow run
3. Once complete, your site will be live at:
   - `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME`

## Custom Domain (Optional)

If you want to use a custom domain:

1. Update `next.config.js` to remove or comment out `basePath`
2. Add your domain to GitHub Pages settings
3. Configure DNS as instructed by GitHub

## Repository Name Considerations

If your repository name is NOT `tuition-tax-credit`, you may need to update `next.config.js`:

1. Uncomment the `basePath` line
2. Set it to your repository name: `basePath: '/your-repo-name'`
3. Set `trailingSlash: true`

Example:
```javascript
basePath: '/my-tuition-calculator',
trailingSlash: true,
```

## Troubleshooting

### Build Fails
- Check the Actions tab for error messages
- Ensure all dependencies are in `package.json`
- Verify Node.js version matches (20.x)

### 404 Errors
- Check if `basePath` is correctly configured
- Ensure `trailingSlash: true` is set if using basePath
- Verify the `out` directory is being generated

### Assets Not Loading
- Clear browser cache
- Check that `images.unoptimized: true` is set in `next.config.js`
- Verify all paths are relative (Next.js handles this automatically with static export)

## Manual Deployment (Alternative)

If you prefer to deploy manually:

```bash
# Build the static site
npm run build

# The output will be in the 'out' directory
# You can then use GitHub Desktop or git to push the 'out' folder
# to the gh-pages branch
```

## Updating Your Site

Every time you push changes to the `main` branch, GitHub Actions will automatically rebuild and redeploy your site. No manual steps needed!
