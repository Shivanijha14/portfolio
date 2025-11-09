# Deployment Guide

This guide will help you deploy your portfolio website to various platforms.

## Quick Start

After building your project, the `dist` folder contains all the static files needed for deployment.

```bash
npm run build
```

## Deployment Options

### 1. Vercel (Recommended - Easiest)

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   vercel
   ```

3. **Deploy via GitHub**:
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

### 2. Netlify

1. **Via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy
   netlify deploy --prod
   ```

2. **Via Netlify Dashboard**:
   - Push your code to GitHub
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" > "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

### 3. GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to repository Settings > Pages
   - Select source: `gh-pages` branch
   - Save

### 4. Firebase Hosting

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase**:
   ```bash
   firebase init hosting
   ```
   - Select existing or create new project
   - Public directory: `dist`
   - Single-page app: Yes
   - Automatic builds: No

3. **Deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

### 5. AWS S3 + CloudFront

1. **Build and upload**:
   ```bash
   npm run build
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

2. **Configure CloudFront** for better performance

### 6. Traditional Web Server

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload contents of `dist` folder** to your web server via FTP/SFTP

3. **Configure your server** to serve `index.html` for all routes (for React Router compatibility)

## Environment Variables

If you need environment variables, create a `.env` file:

```env
VITE_API_URL=your_api_url
VITE_CONTACT_EMAIL=your_email@example.com
```

Access them in your code with `import.meta.env.VITE_API_URL`

## Custom Domain

Most hosting platforms allow you to add a custom domain:

1. **Vercel/Netlify**: Add domain in project settings
2. **GitHub Pages**: Add CNAME file in repository
3. **Firebase**: Add domain in Hosting settings

## Post-Deployment Checklist

- [ ] Test all links and navigation
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Verify all images load correctly
- [ ] Check social media links
- [ ] Test form submissions
- [ ] Verify SEO meta tags (if added)

## Troubleshooting

### Build Fails
- Check Node.js version (should be 16+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for syntax errors in components

### 404 Errors on Refresh
- Configure your server to redirect all routes to `index.html`
- This is automatically handled by Vercel/Netlify

### Assets Not Loading
- Check if paths are correct
- Ensure `public` folder files are accessible
- Verify base path in `vite.config.js` if deploying to subdirectory

## Performance Optimization

After deployment, consider:

1. **Enable compression** (gzip/brotli) - usually automatic on modern hosts
2. **Use CDN** for faster global access
3. **Optimize images** before uploading
4. **Enable caching** headers
5. **Monitor with tools** like Google PageSpeed Insights

## Need Help?

- Check the main [README.md](README.md) for more information
- Review Vite documentation: [vitejs.dev](https://vitejs.dev)
- Contact through the portfolio contact form

Happy deploying! 🚀
