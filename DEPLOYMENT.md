# Deployment Guide

This guide explains how to deploy the Dress Collection React application to various platforms.

## Prerequisites

- Node.js v14 or higher
- npm or yarn
- Git
- An account on your chosen hosting platform

## Local Development

### Setup

```bash
git clone https://github.com/Sudeep5363/dress-collection.git
cd dress-collection
npm install
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Building

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Deployment Options

### 1. Vercel (Recommended for React)

Vercel is optimized for React applications and offers seamless deployment.

**Steps:**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure settings (use defaults)
6. Click "Deploy"

Your app will be live with a Vercel URL!

**Environment Variables:**
- Set any needed variables in Vercel dashboard
- They'll be automatically available in your app

### 2. Netlify

Another popular choice for React applications.

**Steps:**

1. Build the project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub account
5. Select your repository
6. Set build command: `npm run build`
7. Set publish directory: `build`
8. Click "Deploy site"

### 3. GitHub Pages

Free hosting directly from GitHub.

**Steps:**

1. Update `package.json`:
```json
"homepage": "https://yourusername.github.io/dress-collection"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy scripts to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

4. Deploy:
```bash
npm run deploy
```

### 4. Traditional Hosting (Shared/VPS)

For hosting on traditional web services:

1. Build the project: `npm run build`
2. Upload the `build` folder to your web server
3. Configure your web server to serve `index.html` for all routes
4. Set appropriate cache headers for assets

**Apache Configuration (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx Configuration:**
```nginx
location / {
  try_files $uri /index.html;
}
```

### 5. Docker Deployment

Create a `Dockerfile` for containerized deployment:

```dockerfile
FROM node:16-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t dress-collection .
docker run -p 80:80 dress-collection
```

## Performance Optimization

### For Production

1. **Enable Gzip Compression**
```bash
npm install --save-dev compression-webpack-plugin
```

2. **Code Splitting**
   - Use React.lazy() for route-based splitting
   - Already optimized in create-react-app

3. **Asset Optimization**
   - Images are optimized during build
   - CSS/JS minified automatically

4. **CDN Usage**
   - Enable on your hosting platform
   - Serve assets from CDN for faster delivery

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=https://api.example.com
REACT_APP_ENV=production
```

Access in your code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Monitoring & Analytics

### Add Analytics

1. **Google Analytics**
```javascript
import ReactGA from 'react-ga';

ReactGA.initialize('GA_MEASUREMENT_ID');
ReactGA.pageview(window.location.pathname);
```

2. **Error Tracking**
   - Integrate Sentry for error monitoring
   - Set up error boundaries in React

## Troubleshooting Common Issues

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### White Screen on Production
- Check browser console for errors
- Verify `homepage` URL in package.json
- Check web server configuration

### API Requests Fail
- Configure CORS on backend
- Update API URLs for production
- Check network requests in DevTools

## Post-Deployment

1. Test all features in production
2. Monitor error logs
3. Check performance metrics
4. Set up automated backups
5. Configure SSL/HTTPS

## Continuous Deployment

Most platforms (Vercel, Netlify) support automatic deployment:

1. Push to main branch
2. Automatic build and deploy triggered
3. Live in minutes

---

For more help, check the [README.md](README.md) or [CONTRIBUTING.md](CONTRIBUTING.md)
