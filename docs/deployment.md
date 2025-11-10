# E-Commerce Application - Deployment Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Environment Setup](#environment-setup)
4. [Database Deployment](#database-deployment)
5. [Backend Deployment](#backend-deployment)
6. [Frontend Deployment](#frontend-deployment)
7. [CI/CD Pipeline](#cicd-pipeline)
8. [Monitoring & Maintenance](#monitoring--maintenance)
9. [Troubleshooting](#troubleshooting)

---

## Overview

This guide covers deploying the e-commerce application to production using various hosting platforms.

### Deployment Architecture

```
┌──────────────────────────────────────────────┐
│          Cloudflare / CDN (Optional)          │
│              Static Asset Cache               │
└──────────────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
┌───────▼───────┐          ┌────────▼────────┐
│   Frontend    │          │    Backend      │
│  Vercel/      │◄────────►│   Heroku/       │
│  Netlify      │   API    │   Railway       │
└───────────────┘          └─────────────────┘
                                    │
                           ┌────────▼────────┐
                           │  MongoDB Atlas  │
                           │   (Database)    │
                           └─────────────────┘
```

### Recommended Platforms

| Component | Recommended | Alternatives |
|-----------|-------------|--------------|
| Frontend | Vercel | Netlify, AWS S3 + CloudFront |
| Backend | Railway | Heroku, Render, AWS EC2 |
| Database | MongoDB Atlas | AWS DocumentDB |
| CDN | Cloudflare | AWS CloudFront, Fastly |
| File Storage | Cloudinary | AWS S3, DigitalOcean Spaces |

---

## Prerequisites

### Required Accounts
- ✅ GitHub account (code repository)
- ✅ MongoDB Atlas account (database)
- ✅ Vercel account (frontend hosting)
- ✅ Railway/Heroku account (backend hosting)
- ✅ Cloudinary account (image hosting - optional)

### Required Tools
```bash
Node.js >= 16.x
npm >= 8.x
Git >= 2.x
```

### Domain & SSL (Optional but Recommended)
- Custom domain name
- SSL certificate (provided free by hosting platforms)

---

## Environment Setup

### Environment Variables

#### Backend (.env)
```env
# Server Configuration
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_ultra_secure_jwt_secret_minimum_32_characters_random_string
JWT_EXPIRE=30d

# Frontend URL (for CORS)
CLIENT_URL=https://your-frontend-domain.com

# Email Configuration (if using email features)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Payment Gateway (future)
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

#### Frontend (.env)
```env
# API Configuration
REACT_APP_API_URL=https://your-backend-domain.com/api

# App Configuration
REACT_APP_NAME=E-Commerce Store
REACT_APP_VERSION=1.0.0

# Analytics (optional)
REACT_APP_GA_TRACKING_ID=UA-XXXXXXXXX-X

# Feature Flags
REACT_APP_ENABLE_REVIEWS=true
REACT_APP_ENABLE_WISHLIST=true
```

### Generate Secure Secrets

```bash
# Generate JWT Secret (Node.js)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Or use OpenSSL
openssl rand -base64 64
```

---

## Database Deployment

### MongoDB Atlas Setup

#### 1. Create Production Cluster

```bash
1. Log in to MongoDB Atlas
2. Click "Build a Cluster"
3. Select Cloud Provider and Region
   - Recommended: Same region as backend server
   - Choose AWS, GCP, or Azure
4. Cluster Tier: M10 or higher for production
5. Cluster Name: ecommerce-production
6. Click "Create Cluster"
```

#### 2. Configure Network Access

```bash
# For production, add your server's IP address
1. Go to Network Access
2. Click "Add IP Address"
3. Add your backend server's IP
   - Or use 0.0.0.0/0 (not recommended for production)
```

#### 3. Create Database User

```bash
1. Go to Database Access
2. Click "Add New Database User"
3. Username: ecommerce_prod_user
4. Password: Generate strong password
5. Privileges: Read and write to any database
6. Click "Add User"
```

#### 4. Get Connection String

```bash
1. Go to Clusters → Connect
2. Choose "Connect your application"
3. Copy connection string
4. Replace <password> with actual password
5. Add /ecommerce to specify database name

Example:
mongodb+srv://ecommerce_prod_user:PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

#### 5. Configure Indexes

```javascript
// Connect to MongoDB Atlas via Compass or Shell
// Create these indexes for performance

// Products collection
db.products.createIndex({ name: "text", description: "text" });
db.products.createIndex({ category: 1, price: 1 });
db.products.createIndex({ rating: -1 });
db.products.createIndex({ createdAt: -1 });

// Users collection
db.users.createIndex({ email: 1 }, { unique: true });

// Orders collection
db.orders.createIndex({ user: 1, createdAt: -1 });
db.orders.createIndex({ status: 1 });

// Reviews collection
db.reviews.createIndex({ product: 1, createdAt: -1 });
```

#### 6. Set Up Backups

```bash
1. In Atlas, go to Backup
2. Enable "Continuous Backup"
3. Set retention period (default: 2 days)
4. Configure backup schedule
```

---

## Backend Deployment

### Option 1: Railway (Recommended)

#### Step 1: Prepare Backend

```bash
# 1. Create Procfile in backend root
web: node src/server.js

# 2. Ensure package.json has start script
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}

# 3. Create .railwayignore
node_modules/
.env
.git/
*.log
```

#### Step 2: Deploy to Railway

```bash
# Via Railway Dashboard
1. Go to railway.app
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your backend repository
5. Railway auto-detects Node.js

# Or via Railway CLI
npm install -g @railway/cli
railway login
railway init
railway up
```

#### Step 3: Configure Environment Variables

```bash
# In Railway Dashboard
1. Go to your project
2. Click "Variables"
3. Add all environment variables from .env
   - NODE_ENV=production
   - PORT=5000
   - MONGODB_URI=...
   - JWT_SECRET=...
   - CLIENT_URL=...
```

#### Step 4: Configure Domain

```bash
1. In Railway, go to "Settings"
2. Click "Generate Domain"
   - Gets: your-app.up.railway.app
3. Or add custom domain:
   - Add CNAME record: backend.yourdomain.com
```

#### Step 5: Deploy

```bash
# Railway automatically deploys on git push
git push origin main

# Or manual deploy via CLI
railway up
```

---

### Option 2: Heroku

#### Step 1: Install Heroku CLI

```bash
# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login
```

#### Step 2: Create Heroku App

```bash
cd backend
heroku create your-app-name-backend

# Add Node.js buildpack
heroku buildpacks:set heroku/nodejs
```

#### Step 3: Configure Environment Variables

```bash
# Set env variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="your_mongodb_uri"
heroku config:set JWT_SECRET="your_jwt_secret"
heroku config:set CLIENT_URL="https://your-frontend.com"

# View all config
heroku config
```

#### Step 4: Create Procfile

```bash
# Create Procfile in backend root
echo "web: node src/server.js" > Procfile
```

#### Step 5: Deploy

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit"

# Deploy to Heroku
git push heroku main

# Or from specific branch
git push heroku develop:main

# View logs
heroku logs --tail
```

#### Step 6: Scale Dynos

```bash
# Scale to 1 dyno (free tier)
heroku ps:scale web=1

# For production, use hobby or standard dynos
heroku ps:type hobby
```

---

### Option 3: Render

#### Step 1: Connect Repository

```bash
1. Go to render.com
2. Click "New +" → "Web Service"
3. Connect GitHub repository
4. Select backend repository
```

#### Step 2: Configure Build

```bash
# Build Command
npm install

# Start Command
node src/server.js

# Environment
Node
```

#### Step 3: Add Environment Variables

```bash
# In Render Dashboard, add:
NODE_ENV=production
MONGODB_URI=your_connection_string
JWT_SECRET=your_secret
CLIENT_URL=your_frontend_url
```

#### Step 4: Deploy

```bash
# Render auto-deploys on git push
# Or click "Manual Deploy" in dashboard
```

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Configure Build

```bash
# In frontend directory
# Vercel automatically detects React

# Optional: Create vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/static/(.*)",
      "headers": {
        "cache-control": "public, max-age=31536000, immutable"
      }
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

#### Step 3: Deploy via Dashboard

```bash
1. Go to vercel.com
2. Click "Add New Project"
3. Import from GitHub
4. Select frontend repository
5. Configure:
   - Framework Preset: Create React App
   - Build Command: npm run build
   - Output Directory: build
   - Install Command: npm install
```

#### Step 4: Add Environment Variables

```bash
# In Vercel Dashboard → Settings → Environment Variables
REACT_APP_API_URL=https://your-backend.railway.app/api
REACT_APP_NAME=E-Commerce Store
```

#### Step 5: Deploy via CLI (Alternative)

```bash
cd frontend

# First deployment
vercel

# Production deployment
vercel --prod

# Set environment variables
vercel env add REACT_APP_API_URL production
```

#### Step 6: Configure Custom Domain

```bash
1. In Vercel Dashboard → Domains
2. Add your domain: www.yourdomain.com
3. Update DNS records as instructed:
   - Type: A
   - Name: @
   - Value: 76.76.21.21
   
   - Type: CNAME
   - Name: www
   - Value: cname.vercel-dns.com
```

---

### Option 2: Netlify

#### Step 1: Configure Build

```bash
# Create netlify.toml in frontend root
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  REACT_APP_API_URL = "https://your-backend.com/api"
```

#### Step 2: Deploy via Dashboard

```bash
1. Go to netlify.com
2. Click "Add new site"
3. Import from Git
4. Select repository
5. Configure build settings (auto-detected)
6. Click "Deploy site"
```

#### Step 3: Deploy via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

---

### Build Optimization

#### Frontend Build Optimization

```bash
# In package.json, add:
{
  "scripts": {
    "build": "react-scripts build",
    "build:analyze": "source-map-explorer 'build/static/js/*.js'"
  }
}

# Analyze bundle size
npm install --save-dev source-map-explorer
npm run build:analyze
```

#### Enable Compression

```bash
# Backend: Add compression middleware
npm install compression

// In server.js
const compression = require('compression');
app.use(compression());
```

#### Enable Caching

```javascript
// Frontend: Service Worker for PWA
// Backend: Cache headers

// Express cache headers
app.use((req, res, next) => {
  if (req.url.startsWith('/static/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'no-cache');
  }
  next();
});
```

---

## CI/CD Pipeline

### GitHub Actions

#### Create Workflow File

**Location:** `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        cache-dependency-path: |
          frontend/package-lock.json
          backend/package-lock.json
    
    - name: Install Backend Dependencies
      run: |
        cd backend
        npm ci
    
    - name: Run Backend Tests
      run: |
        cd backend
        npm test
    
    - name: Install Frontend Dependencies
      run: |
        cd frontend
        npm ci
    
    - name: Run Frontend Tests
      run: |
        cd frontend
        npm test -- --watchAll=false
    
    - name: Build Frontend
      run: |
        cd frontend
        npm run build
      env:
        REACT_APP_API_URL: ${{ secrets.REACT_APP_API_URL }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to Railway
      uses: bervProject/railway-deploy@main
      with:
        railway_token: ${{ secrets.RAILWAY_TOKEN }}
        service: backend

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v25
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
        vercel-args: '--prod'
        working-directory: ./frontend
```

#### Configure Secrets

```bash
# In GitHub Repository → Settings → Secrets
# Add the following secrets:

RAILWAY_TOKEN          # From Railway dashboard
VERCEL_TOKEN           # From Vercel settings
VERCEL_ORG_ID         # From Vercel
VERCEL_PROJECT_ID     # From Vercel
REACT_APP_API_URL     # Backend API URL
```

---

## Post-Deployment Checklist

### ✅ Verification Steps

```bash
1. [ ] Backend health check
   - Visit: https://your-backend.com/api/health
   - Expected: { "status": "ok" }

2. [ ] Database connection
   - Check logs for MongoDB connection success
   - Verify collections exist in Atlas

3. [ ] Frontend loads
   - Visit: https://your-frontend.com
   - Check browser console for errors

4. [ ] API connectivity
   - Test login/register from frontend
   - Verify CORS is properly configured

5. [ ] Environment variables
   - Confirm all secrets are set correctly
   - Check JWT_SECRET is strong

6. [ ] SSL/HTTPS
   - Ensure both frontend and backend use HTTPS
   - Check for mixed content warnings

7. [ ] Performance
   - Run Lighthouse audit
   - Check page load times

8. [ ] Error tracking
   - Verify error logging is working
   - Test 404 and 500 error pages
```

### Testing Endpoints

```bash
# Test backend health
curl https://your-backend.com/api/health

# Test authentication
curl -X POST https://your-backend.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Test products endpoint
curl https://your-backend.com/api/products
```

---

## Monitoring & Maintenance

### Application Monitoring

#### 1. Railway/Heroku Logs

```bash
# Railway
railway logs

# Heroku
heroku logs --tail --app your-app-name
```

#### 2. Error Tracking (Sentry)

```bash
# Install Sentry
npm install @sentry/node @sentry/react

# Backend setup (server.js)
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

// Frontend setup (index.js)
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

#### 3. Uptime Monitoring

```bash
# Use UptimeRobot (free)
1. Go to uptimerobot.com
2. Add monitor for backend URL
3. Add monitor for frontend URL
4. Set alert contacts
```

#### 4. Performance Monitoring

```bash
# Google Analytics for frontend
# Add to public/index.html

<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Database Maintenance

```bash
# MongoDB Atlas
1. Monitor in Atlas Dashboard
2. Check connection count
3. Review slow queries
4. Verify backups are running
5. Check disk usage and upgrade tier if needed
```

### Security Updates

```bash
# Regular updates
npm outdated              # Check for outdated packages
npm audit                 # Check for vulnerabilities
npm audit fix             # Fix vulnerabilities

# Update dependencies
npm update
npm install package@latest
```

---

## Scaling Strategy

### Horizontal Scaling

#### Backend Scaling

```bash
# Railway
- Upgrade to higher tier plan
- Enable auto-scaling based on CPU/Memory

# Heroku
heroku ps:scale web=2  # Scale to 2 dynos
heroku ps:type standard-1x  # Upgrade dyno type
```

#### Database Scaling

```bash
# MongoDB Atlas
1. Upgrade cluster tier (M10 → M20 → M30)
2. Enable sharding for large datasets
3. Add read replicas
4. Configure auto-scaling
```

### Caching Layer (Future)

```bash
# Add Redis for caching
# Deploy Redis on Railway/Heroku
# Use for:
- Session storage
- API response caching
- Rate limiting
```

---

## Backup & Recovery

### Database Backup

```bash
# MongoDB Atlas Auto-Backup
- Continuous backup enabled by default
- Point-in-time recovery available
- Retention: 2-30 days (configurable)

# Manual Backup
mongodump --uri="mongodb+srv://..." --out=./backup

# Restore
mongorestore --uri="mongodb+srv://..." ./backup
```

### Code Backup

```bash
# Git repository (primary backup)
git push origin main

# Create release tags
git tag -a v1.0.0 -m "Production release v1.0.0"
git push origin v1.0.0
```

### Disaster Recovery Plan

```bash
1. Restore database from latest backup
2. Redeploy application from git repository
3. Verify environment variables
4. Test critical functionality
5. Update DNS if needed
6. Communicate with users
```

---

## Troubleshooting

### Common Issues

#### 1. CORS Errors

```bash
# Symptoms
- Browser console: "CORS policy" error
- API requests fail from frontend

# Solution
# Backend: Update CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

# Verify CLIENT_URL matches frontend URL exactly
```

#### 2. Environment Variables Not Working

```bash
# Symptoms
- Undefined values in code
- Database connection fails

# Solution
# Ensure variables are set in hosting platform
# For frontend: MUST start with REACT_APP_
# Rebuild after adding/changing env vars
```

#### 3. Database Connection Timeouts

```bash
# Symptoms
- "MongoNetworkError" or "connection timeout"

# Solution
1. Check network access whitelist in Atlas
2. Verify connection string is correct
3. Check database user credentials
4. Ensure IP address is allowed
```

#### 4. Build Failures

```bash
# Symptoms
- Deployment fails during build

# Solution
# Check build logs
# Common fixes:
npm ci --legacy-peer-deps
npm run build -- --max-old-space-size=4096
```

#### 5. 404 Errors on Refresh

```bash
# Symptoms
- React app works, but refresh causes 404

# Solution
# Add redirect rules

# Vercel: vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}

# Netlify: netlify.toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Cost Estimation

### Free Tier Setup

```
Frontend (Vercel):     $0/month
Backend (Railway):     $5/month (500 hours)
Database (Atlas M0):   $0/month
Total:                 $5/month
```

### Production Setup

```
Frontend (Vercel Pro): $20/month
Backend (Railway Pro): $20/month
Database (Atlas M10):  $57/month
CDN (Cloudflare):      $0-20/month
Total:                 ~$100-120/month
```

### Scalability Costs

```
At 10,000 users/month:  ~$150/month
At 100,000 users/month: ~$500-1000/month
```

---

## Rollback Procedure

### Quick Rollback

```bash
# Railway
railway rollback

# Heroku
heroku releases
heroku rollback v123

# Vercel (via dashboard)
1. Go to Deployments
2. Find previous working deployment
3. Click "Promote to Production"

# Or via CLI
vercel rollback https://your-app-xxxxx.vercel.app
```

---

## Security Checklist

```bash
✅ Environment Variables
   - Never commit .env files
   - Use strong JWT secrets (32+ characters)
   - Rotate secrets periodically

✅ HTTPS/SSL
   - Force HTTPS on all endpoints
   - HSTS headers enabled

✅ Rate Limiting
   - Implement on API endpoints
   - Protect against brute force

✅ Input Validation
   - Sanitize all user inputs
   - Validate on both client and server

✅ Authentication
   - Strong password requirements
   - JWT expiration configured
   - Secure cookie settings

✅ CORS
   - Whitelist specific origins
   - Don't use wildcard in production

✅ Dependencies
   - Regular security audits
   - Keep packages updated

✅ Database
   - Use strong credentials
   - Restrict network access
   - Enable backups
```

---

## Documentation & Support

### Internal Documentation
- Architecture: `docs/architecture.md`
- API Docs: `docs/api-documentation.md`
- User Guide: `docs/user-guide.md`

### External Resources
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
- [Heroku Dev Center](https://devcenter.heroku.com)

---

**Version:** 1.0  
**Last Updated:** January 2025  
**Contact:** DevOps Team