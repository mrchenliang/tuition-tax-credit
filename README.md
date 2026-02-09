# Provincial Tuition Tax Credit Calculator

A Next.js web application to calculate federal and provincial tuition tax credit savings for all Canadian provinces and territories.

## Features

- Calculate federal tuition tax credit (15% of eligible tuition)
- Calculate provincial/territorial tax credits (varies by province)
- Support for all 13 provinces and territories
- Province selector to customize calculations
- Modern, responsive UI built with Shadcn UI and Tailwind CSS
- Real-time calculation with formatted currency display
- Information about eligible expenses and credit rules

## How It Works

The calculator uses both federal and provincial tax credit rates to determine your tax savings:

- **Federal Credit**: Tuition Paid × 15% (applies to all provinces)
- **Provincial Credit**: Tuition Paid × Provincial Rate (varies by province)
  - Some provinces (Alberta, Ontario, Saskatchewan) have eliminated provincial credits
  - Other provinces offer additional credits ranging from 4% to 20%
- **Total Savings**: Federal Credit + Provincial Credit

### Requirements

- Minimum $100 in eligible tuition per institution
- Must receive a T2202 form from your educational institution
- Only eligible expenses count (tuition, lab fees - NOT parking, meal plans, residence)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Shadcn UI** components
- **Radix UI** primitives

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── ui/              # Shadcn UI components
│   └── tuition-calculator.tsx  # Main calculator component
└── lib/
    └── utils.ts         # Utility functions
```

## Deployment

### GitHub Pages (Recommended for Static Hosting)

1. **Enable GitHub Pages**:
   - Go to your repository → **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**
   - Save settings

2. **Push your code**:
   ```bash
   git add .
   git commit -m "Configure for GitHub Pages"
   git push origin main
   ```

3. **Automatic Deployment**:
   - GitHub Actions will automatically build and deploy
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`
   - See `GITHUB_PAGES_DEPLOY.md` for detailed instructions

### Vercel (Alternative)

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy" - your app will be live in minutes!

The project includes a `vercel.json` configuration file for optimal deployment.

### Other Platforms

#### Netlify
1. Connect your Git repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Deploy!

#### Docker
```bash
# Build the Docker image
docker build -t tuition-calculator .

# Run the container
docker run -p 3000:3000 tuition-calculator
```

#### Manual Deployment
```bash
# Build the production bundle
npm run build

# Start the production server
npm start
```

## Important Notes

- This calculator provides estimates only. Consult a tax professional or the CRA for official tax advice.
- The federal tuition tax credit is non-refundable, meaning it can only reduce tax payable to zero.
- Unused credits can be carried forward to future years or transferred to family members (up to $5,000).
