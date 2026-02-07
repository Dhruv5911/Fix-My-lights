# Fix My Lights - Deployment Checklist

## Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript errors resolved
- [ ] ESLint warnings fixed
- [ ] No console.logs in production code
- [ ] All TODO comments addressed
- [ ] Code reviewed and tested

### Security
- [ ] All API keys in environment variables
- [ ] No secrets in version control
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] SQL injection prevention
- [ ] XSS protection enabled
- [ ] HTTPS enforced
- [ ] Helmet.js configured
- [ ] Input validation on all endpoints

### Database
- [ ] MongoDB Atlas cluster created
- [ ] Database indexes created
- [ ] Connection string secured
- [ ] Backup strategy in place
- [ ] Test data removed

### Environment Variables

**Backend (.env):**
- [ ] PORT
- [ ] NODE_ENV=production
- [ ] MONGODB_URI
- [ ] JWT_SECRET (strong, unique)
- [ ] CLOUDINARY credentials
- [ ] RAZORPAY credentials
- [ ] TWILIO credentials
- [ ] OPENAI_API_KEY
- [ ] EMAIL configuration
- [ ] FRONTEND_URL

**Frontend (.env.local):**
- [ ] NEXT_PUBLIC_API_URL
- [ ] NEXT_PUBLIC_SOCKET_URL
- [ ] NEXT_PUBLIC_RAZORPAY_KEY

### External Services
- [ ] MongoDB Atlas configured
- [ ] Cloudinary account set up
- [ ] Razorpay test mode disabled
- [ ] Twilio phone verified
- [ ] OpenAI billing enabled
- [ ] Email SMTP configured

### Testing
- [ ] User registration works
- [ ] Login/logout works
- [ ] Booking creation works
- [ ] OTP generation/verification works
- [ ] Payment flow works
- [ ] AI chatbot responds
- [ ] File uploads work
- [ ] Email notifications send
- [ ] SMS notifications send
- [ ] Real-time updates work

---

## Deployment Steps

### Step 1: Prepare Code

```bash
# Commit all changes
git add .
git commit -m "Prepare for deployment"

# Push to GitHub
git push origin main
```

### Step 2: Deploy Backend (Railway)

1. **Create Railway Account**
   - Go to railway.app
   - Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose `fix-my-lights` repository
   - Select `backend` folder as root

3. **Configure Environment Variables**
   - Go to Variables tab
   - Add all .env variables
   - **Important:** Use production URLs

4. **Deploy**
   - Railway auto-deploys
   - Get deployment URL: `https://your-app.railway.app`

5. **Custom Domain (Optional)**
   - Settings → Domains
   - Add custom domain
   - Update DNS records

### Step 3: Deploy Frontend (Vercel)

1. **Create Vercel Account**
   - Go to vercel.com
   - Sign in with GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Import `fix-my-lights` repository
   - Select `frontend` folder

3. **Configure Build Settings**
   ```
   Framework Preset: Next.js
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

4. **Environment Variables**
   - Add all .env.local variables
   - Use production backend URL

5. **Deploy**
   - Click "Deploy"
   - Get URL: `https://your-app.vercel.app`

6. **Custom Domain**
   - Settings → Domains
   - Add custom domain

### Step 4: Configure Domain & SSL

1. **Buy Domain**
   - Namecheap, GoDaddy, etc.
   - Example: `fixmylights.com`

2. **Point Backend**
   - Create A record: `api.fixmylights.com` → Railway IP
   - Or CNAME: `api.fixmylights.com` → Railway URL

3. **Point Frontend**
   - Vercel provides DNS instructions
   - Usually: CNAME → `cname.vercel-dns.com`

4. **SSL Certificates**
   - Automatic with Vercel & Railway
   - Verify HTTPS works

### Step 5: Update Environment Variables

**Backend:**
```env
FRONTEND_URL=https://fixmylights.com
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=https://api.fixmylights.com/api
NEXT_PUBLIC_SOCKET_URL=https://api.fixmylights.com
```

Redeploy both after updating!

### Step 6: Database Migration

```bash
# Connect to production MongoDB
mongo "mongodb+srv://your-atlas-url"

# Create indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.electricians.createIndex({ skills: 1, workingAreas: 1 })
db.bookings.createIndex({ customerId: 1, status: 1 })
```

### Step 7: Seed Initial Data (Optional)

Create admin user, sample electricians, products:

```javascript
// Run this script to seed data
// seed.js

const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

// Create admin user
// Create sample electricians
// Create sample products
```

### Step 8: Test Production

- [ ] Visit website
- [ ] Register new user
- [ ] Login
- [ ] Book electrician
- [ ] Make test payment
- [ ] Verify OTP works
- [ ] Test AI chatbot
- [ ] Check email notifications
- [ ] Check SMS notifications
- [ ] Test on mobile devices

---

## Post-Deployment

### Monitoring

1. **Set up Sentry (Error Tracking)**
   ```bash
   npm install @sentry/node @sentry/react
   ```
   - Configure in backend & frontend
   - Monitor errors in real-time

2. **Google Analytics**
   - Add tracking code to frontend
   - Monitor user behavior

3. **Uptime Monitoring**
   - Use UptimeRobot (free)
   - Monitor `/health` endpoint

### Performance

1. **Enable Caching**
   - Redis for session storage
   - CDN for static assets

2. **Optimize Images**
   - Next/Image automatic optimization
   - Cloudinary transformations

3. **Database Optimization**
   - Add necessary indexes
   - Monitor slow queries

### Security

1. **Regular Updates**
   ```bash
   npm audit
   npm update
   ```

2. **Backup Strategy**
   - MongoDB Atlas automatic backups
   - Download monthly backups

3. **SSL Renewal**
   - Automatic with Vercel/Railway
   - Check expiry dates

### Marketing

- [ ] Submit to search engines
- [ ] Create social media accounts
- [ ] Set up Google My Business
- [ ] Create promotional materials
- [ ] Launch announcement

---

## Rollback Plan

If deployment fails:

1. **Revert to Previous Version**
   ```bash
   # Railway/Vercel both support rollback
   # Go to Deployments → Select previous version → Redeploy
   ```

2. **Database Rollback**
   ```bash
   # Restore from backup
   mongorestore --uri="mongodb+srv://..." --archive=backup.archive
   ```

3. **DNS Rollback**
   - Point domain back to old servers
   - DNS propagation: 5-60 minutes

---

## Maintenance Schedule

**Daily:**
- Check error logs
- Monitor uptime

**Weekly:**
- Review performance metrics
- Check user feedback
- Update content

**Monthly:**
- Security updates
- Database backups
- Performance optimization
- Feature updates

---

## Emergency Contacts

**Critical Services:**
- Railway Support: support@railway.app
- Vercel Support: support@vercel.com
- MongoDB Atlas: support@mongodb.com
- Razorpay: support@razorpay.com

**Escalation:**
1. Check service status pages
2. Review error logs
3. Contact support
4. Implement rollback if needed

---

## Success Criteria

**Week 1:**
- [ ] Zero deployment errors
- [ ] All features working
- [ ] SSL certificate active
- [ ] 99.9% uptime

**Month 1:**
- [ ] 100+ active users
- [ ] 50+ completed bookings
- [ ] Positive user feedback
- [ ] <500ms average response time

**Month 3:**
- [ ] 500+ active users
- [ ] Revenue positive
- [ ] 4+ star average rating
- [ ] Mobile app planning

---

## Scaling Strategy

**When to scale:**
- Response time > 1 second
- Database CPU > 80%
- Error rate > 1%

**How to scale:**
1. Upgrade MongoDB cluster
2. Add Redis caching
3. Implement CDN
4. Load balancing
5. Database sharding

---

**Deployment Date:** __________
**Deployed By:** __________
**Version:** 1.0.0
**Status:** ☐ Success  ☐ Issues  ☐ Rollback
