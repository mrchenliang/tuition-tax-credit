# Deployment Guide

This guide covers deploying the Provincial Tuition Tax Credit Calculator to various platforms.

## Quick Deploy to Vercel

1. **Push to GitHub**: Ensure your code is pushed to a GitHub repository
2. **Import to Vercel**: 
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
3. **Deploy**: Vercel will automatically detect Next.js and deploy

No additional configuration needed - the `vercel.json` file handles everything!

## Environment Variables

This project doesn't require any environment variables. All configuration is built-in.

## Build Commands

- **Build**: `npm run build`
- **Start**: `npm start`
- **Dev**: `npm run dev`

## Platform-Specific Instructions

### Vercel (Recommended)
- Automatic detection and deployment
- Zero configuration needed
- Free tier available

### Netlify
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Deploy!

### Docker
```bash
# Build image
docker build -t tuition-calculator .

# Run container
docker run -p 3000:3000 tuition-calculator
```

### Manual/Server Deployment
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start
```

## Pre-Deployment Checklist

- [ ] All dependencies are listed in `package.json`
- [ ] No environment variables required (or documented if needed)
- [ ] Build completes successfully (`npm run build`)
- [ ] Linting passes (`npm run lint`)
- [ ] All features tested locally

## Post-Deployment

After deployment, verify:
- Calculator loads correctly
- Province selector works
- Calculations are accurate
- Mobile responsiveness works
- No console errors
