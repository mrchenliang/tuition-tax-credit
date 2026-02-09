# GitHub Pages Deployment Checklist

## ✅ Pre-Deployment Steps

1. **Verify Configuration**
   - [x] `next.config.js` has `output: 'export'`
   - [x] `images.unoptimized: true` is set
   - [x] GitHub Actions workflow exists (`.github/workflows/deploy.yml`)

2. **Test Build Locally** (Optional)
   ```bash
   npm run build
   # Check that 'out' directory is created
   ```

3. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Configure for GitHub Pages"
   git push origin main
   ```

## 🚀 Deployment Steps

1. **Enable GitHub Pages**
   - Go to repository → **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions** (NOT "Deploy from a branch")
   - Click **Save**

2. **Trigger Deployment**
   - Push any commit to `main` or `master` branch
   - Or manually trigger via **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**

3. **Monitor Deployment**
   - Go to **Actions** tab
   - Watch the workflow complete
   - Check for any errors

4. **Access Your Site**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`
   - First deployment may take 2-5 minutes

## 🔧 Configuration Notes

### If Your Repository Name is Different

If your repository is NOT named `tuition-tax-credit`, update `next.config.js`:

```javascript
basePath: '/your-actual-repo-name',
trailingSlash: true,
```

### Custom Domain

If using a custom domain:
1. Remove or comment out `basePath` in `next.config.js`
2. Add domain in GitHub Pages settings
3. Configure DNS as instructed

## ✅ Post-Deployment Verification

- [ ] Site loads correctly
- [ ] Calculator works
- [ ] Province selector functions
- [ ] Calculations are accurate
- [ ] Mobile responsive
- [ ] No console errors

## 🐛 Troubleshooting

**Build fails in Actions:**
- Check Actions tab for error details
- Verify Node.js version (should be 20)
- Ensure all dependencies are in `package.json`

**404 Errors:**
- Verify `basePath` matches repository name
- Check that `trailingSlash: true` is set if using basePath

**Assets not loading:**
- Clear browser cache
- Verify `images.unoptimized: true` is set
- Check browser console for errors

## 📝 Files Created for Deployment

- ✅ `.github/workflows/deploy.yml` - GitHub Actions workflow
- ✅ `next.config.js` - Configured for static export
- ✅ `GITHUB_PAGES_DEPLOY.md` - Detailed deployment guide
- ✅ `DEPLOY_CHECKLIST.md` - This checklist

Your project is ready to deploy! 🎉
