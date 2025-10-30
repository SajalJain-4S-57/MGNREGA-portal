# 🇮🇳 Our Voice, Our Rights - MGNREGA Dashboard

A production-ready web application for tracking MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) performance across districts of Madhya Pradesh.

## 🎯 Features

- **District-wise Data**: View MGNREGA metrics for any district in Madhya Pradesh
- **Key Metrics**: Workers employed, job cards issued, expenditure, works completed
- **Visual Charts**: Monthly performance trends with interactive charts
- **Bilingual Support**: Hindi and English labels throughout
- **Mobile Responsive**: Works seamlessly on all devices
- **Secure API**: API key hidden on server-side using Next.js API routes
- **Fast Loading**: Optimized with caching and modern React patterns

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Hosting**: Vercel (serverless)
- **Data Source**: data.gov.in MGNREGA API

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- MGNREGA API key from data.gov.in
- Git installed
- Vercel account (free)

## 🚀 Local Development Setup

### Step 1: Clone or Create Project
```bash
# Create new directory
mkdir our-voice-our-rights
cd our-voice-our-rights

# Initialize git
git init

# Copy all project files into this directory
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- Next.js and React
- Tailwind CSS
- Recharts for data visualization
- All required dev dependencies

### Step 3: Configure Environment Variables

1. **Create `.env.local` file** in the root directory:
```bash
cp .env.example .env.local
```

2. **Edit `.env.local`** and add your API key:
```env
MGNREGA_API_KEY=your_actual_api_key_here
```

⚠️ **IMPORTANT**: Never commit `.env.local` to Git. It's already in `.gitignore`.

### Step 4: Update API Endpoint

Open `pages/api/district/[name].js` and update line 46 with the actual MGNREGA API endpoint:
```javascript
const apiUrl = `https://api.data.gov.in/resource/YOUR_RESOURCE_ID?api-key=${apiKey}&filters[district]=${encodeURIComponent(name)}&format=json&limit=100`
```

Replace `YOUR_RESOURCE_ID` with your actual resource ID from data.gov.in.

### Step 5: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the dashboard! 🎉

## 📤 Deployment to Vercel

### Step 1: Push to GitHub

1. **Create a new repository** on GitHub (don't initialize with README)

2. **Push your code**:
```bash
git add .
git commit -m "Initial commit: MGNREGA dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/our-voice-our-rights.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub

2. **Click "Add New Project"**

3. **Import your GitHub repository**

4. **Configure project**:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

5. **Add Environment Variable**:
   - Click "Environment Variables"
   - Name: `MGNREGA_API_KEY`
   - Value: Your actual API key
   - Select all environments (Production, Preview, Development)
   - Click "Add"

6. **Click "Deploy"**

Vercel will build and deploy your app. It takes 1-2 minutes.

### Step 3: Access Your Live App

Once deployed, Vercel gives you a URL like:
```
https://our-voice-our-rights.vercel.app
```

Your app is now live! 🚀

## 🔒 Security Notes

✅ **API Key is Secure**: The key is stored in environment variables and only accessible server-side

✅ **No Client Exposure**: The key never appears in client-side JavaScript

✅ **Git Ignored**: `.env.local` is in `.gitignore` and won't be committed

✅ **Vercel Environment**: Vercel encrypts environment variables

## 📱 Usage Guide

1. **Select District**: Choose your district from the dropdown
2. **Fetch Data**: Click the "Fetch Data" button
3. **View Metrics**: See key performance indicators in colorful cards
4. **Analyze Trends**: Scroll down to view monthly performance charts
5. **Interpret Data**: Use the performance summary for quick insights

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  'gov-blue': { ... },
  'gov-orange': { ... },
  // Add your custom colors
}
```

### Add More Districts

Districts are defined in `components/DistrictSelector.js` in the `MP_DISTRICTS` array.

### Modify Metrics

Edit `components/MetricsCards.js` to add/remove metrics:
```javascript
const metrics = [
  // Add your custom metrics here
]
```

## 🐛 Troubleshooting

### Issue: "API key not configured"

**Solution**: Make sure `MGNREGA_API_KEY` is set in:
- `.env.local` for local development
- Vercel environment variables for production

### Issue: Data not loading

**Solution**: 
1. Check browser console for errors
2. Verify API endpoint URL in `/pages/api/district/[name].js`
3. Test API key directly on data.gov.in
4. Check network tab for API response

### Issue: Build fails on Vercel

**Solution**:
1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Verify Next.js configuration
4. Check for TypeScript errors (if using TypeScript)

## 📚 Project Structure
```
our-voice-our-rights/
├── pages/
│   ├── _app.js                        # Root app component
│   ├── index.js                       # Home page
│   └── api/
│       └── district/
│           └── [name].js              # API route for fetching data
├── components/
│   ├── Header.js                      # App header
│   ├── StateDistrictSelectorV2.js     # District dropdown
│   ├── MetricsCards.js                # Metrics display
│   ├── PerformanceChart.js            # Charts component
│   └── LoadingSpinner.js              # Loading indicator
├── styles/
│   └── globals.css                    # Global styles + Tailwind
├── .env.local                         # Environment variables (git-ignored)
├── .env.example                       # Example env file
├── next.config.js                     # Next.js configuration
├── tailwind.config.js                 # Tailwind configuration
└── package.json                       # Dependencies
```

## 🤝 Contributing

This project is open for improvements! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

This project is built for public good and transparent governance.

## 🙏 Acknowledgments

- Data source: [data.gov.in](https://www.data.gov.in)
- Built for the citizens of Madhya Pradesh
- Inspired by the spirit of MGNREGA

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Check the troubleshooting section above
- Review Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)

---

**Made with ❤️ for transparent governance in India**

🇮🇳 Jai Hind!