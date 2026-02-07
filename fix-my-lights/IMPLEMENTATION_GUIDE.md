# Fix My Lights - Implementation Guide

## Step-by-Step Setup Guide

### Phase 1: Local Development Setup (Day 1-2)

#### Step 1: Install Prerequisites
```bash
# Install Node.js (v18+)
# Download from nodejs.org

# Install MongoDB
# For Mac:
brew tap mongodb/brew
brew install mongodb-community

# For Windows:
# Download from mongodb.com/download-center/community

# Start MongoDB
mongod

# Verify installations
node --version
npm --version
mongo --version
```

#### Step 2: Clone and Setup Project
```bash
# Navigate to your projects folder
cd ~/projects

# Create the project structure (if starting fresh)
mkdir fix-my-lights
cd fix-my-lights

# Copy all files provided into this directory
```

#### Step 3: Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with basic local settings
nano .env
```

**Minimal .env for local development:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/fix-my-lights
JWT_SECRET=my-super-secret-jwt-key-12345
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000

# Leave other services for later
OPENAI_API_KEY=skip-for-now
TWILIO_ACCOUNT_SID=skip-for-now
```

```bash
# Start backend server
npm run dev

# Should see:
# ✅ MongoDB Connected Successfully
# 🚀 Server running on port 5000
```

#### Step 4: Frontend Setup
```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Create .env.local
cp .env.local.example .env.local

# Edit .env.local
nano .env.local
```

**Frontend .env.local:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

```bash
# Start frontend server
npm run dev

# Should see:
# ▲ Next.js 14.0.4
# - Local: http://localhost:3000
```

#### Step 5: Test Basic Setup
1. Open browser: `http://localhost:3000`
2. You should see the homepage
3. Test backend API: `http://localhost:5000/health`
   - Should return: `{"status":"OK","message":"Fix My Lights API is running"}`

---

### Phase 2: External Services Setup (Day 3-4)

#### Service 1: MongoDB Atlas (Cloud Database)

**Why?** Free cloud database, no local MongoDB needed in production

**Steps:**
1. Go to `mongodb.com`
2. Create free account
3. Create new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Add to `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/fix-my-lights
```

#### Service 2: Cloudinary (Image Uploads)

**Why?** Store electrician profiles, product images

**Steps:**
1. Go to `cloudinary.com`
2. Sign up (free tier: 25GB)
3. Dashboard → Account Details
4. Copy: Cloud Name, API Key, API Secret
5. Add to `.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Service 3: Razorpay (Payments)

**Why?** Accept online payments from customers

**Steps:**
1. Go to `razorpay.com`
2. Create business account
3. Get Test API Keys (Dashboard → Settings → API Keys)
4. Add to `.env`:
```env
RAZORPAY_KEY_ID=rzp_test_xxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxx
```
5. Add to frontend `.env.local`:
```env
NEXT_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxxx
```

**Test Mode:** Use test card: 4111 1111 1111 1111

#### Service 4: Twilio (SMS/OTP)

**Why?** Send OTP to customers for job completion

**Steps:**
1. Go to `twilio.com`
2. Sign up (free trial: $15 credit)
3. Get phone number
4. Dashboard → Account → API credentials
5. Add to `.env`:
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

**Note:** Trial account can only send to verified numbers

#### Service 5: OpenAI (AI Chatbot)

**Why?** Power the AI assistant for electrical queries

**Steps:**
1. Go to `platform.openai.com`
2. Create account
3. Add payment method ($5 minimum)
4. Generate API key
5. Add to `.env`:
```env
OPENAI_API_KEY=sk-xxxxxxxxxx
```

**Cost:** GPT-4: ~$0.03 per 1K tokens (very affordable)

#### Service 6: Gmail (Email Notifications)

**Why?** Send booking confirmations, receipts

**Steps:**
1. Enable 2-factor auth on Gmail
2. Generate App Password:
   - Google Account → Security → App Passwords
3. Add to `.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASSWORD=your_16_digit_app_password
```

---

### Phase 3: Testing Features (Day 5-6)

#### Test 1: User Registration
```bash
# Use Postman or curl
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "password": "test123",
    "userType": "customer"
  }'
```

#### Test 2: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'

# Copy the token from response
```

#### Test 3: Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "electricianId": "electrician_id_here",
    "serviceType": "AC Repair",
    "description": "AC not cooling",
    "address": {...},
    "scheduledDate": "2024-02-10T10:00:00Z",
    "paymentMethod": "cash",
    "amount": 1500
  }'
```

#### Test 4: AI Chatbot
```bash
curl -X POST http://localhost:5000/api/chat/ai \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Which wire size for 1.5 ton AC?"
  }'
```

---

### Phase 4: Production Deployment (Day 7-10)

#### Option 1: Deploy to Railway (Recommended for Backend)

**Why?** Free tier, easy deployment, includes database

**Steps:**
1. Push code to GitHub
2. Go to `railway.app`
3. "New Project" → "Deploy from GitHub"
4. Select repository
5. Add environment variables
6. Deploy!

**Costs:** Free tier → $5/month after

#### Option 2: Deploy to Vercel (Frontend)

**Why?** Free for Next.js, automatic deployments

**Steps:**
1. Push frontend to GitHub
2. Go to `vercel.com`
3. "Import Project"
4. Select repository
5. Add environment variables
6. Deploy!

**Costs:** Free tier (plenty for starting)

#### Option 3: Deploy to Render (Backend Alternative)

**Steps:**
1. Go to `render.com`
2. "New +" → "Web Service"
3. Connect GitHub
4. Add env variables
5. Deploy

**Costs:** Free tier available

---

### Phase 5: Domain & SSL (Day 11)

#### Get Domain
1. Buy domain from Namecheap/GoDaddy (~$10/year)
2. Point domain to deployment:
   - **Vercel:** Add custom domain in settings
   - **Railway:** Settings → Domains → Add custom domain

#### SSL Certificate
- Automatic with Vercel/Railway/Render
- They provide free SSL certificates

---

## Troubleshooting Common Issues

### Issue: "Cannot connect to MongoDB"
**Solution:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
mongod

# Or check Atlas connection string
```

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
```

### Issue: "CORS Error"
**Solution:**
- Check FRONTEND_URL in backend `.env` matches frontend URL
- Restart backend server

### Issue: "Payment not working"
**Solution:**
- Check Razorpay keys (test mode vs live mode)
- Verify keys in both backend and frontend

### Issue: "OTP not sending"
**Solution:**
- Check Twilio trial account limitations
- Verify recipient number is verified in Twilio
- Check Twilio balance

### Issue: "AI Chatbot not responding"
**Solution:**
- Verify OpenAI API key
- Check OpenAI account has credits
- Check API rate limits

---

## Next Steps After Setup

1. **Seed Database** with sample electricians and products
2. **Create Admin Panel** for managing users
3. **Add Analytics** (Google Analytics)
4. **Implement Email Templates** (Mjml/Handlebars)
5. **Add Push Notifications** (Firebase)
6. **Optimize Images** (Next/Image)
7. **Add Caching** (Redis)
8. **Set up CI/CD** (GitHub Actions)
9. **Add Monitoring** (Sentry for errors)
10. **Implement Backup Strategy**

---

## Cost Breakdown (Monthly)

**Free Tier:**
- MongoDB Atlas: Free (512MB)
- Cloudinary: Free (25GB)
- Vercel: Free
- Railway: Free (500 hours)
- **Total: $0**

**Minimal Paid:**
- Domain: ~$1/month
- MongoDB Atlas M10: $10/month
- Railway: $5/month
- OpenAI: ~$10/month (usage-based)
- Twilio: ~$5/month (usage-based)
- **Total: ~$30/month**

**Production Ready:**
- Domain: $1/month
- MongoDB Atlas M10: $10/month
- Vercel Pro: $20/month
- Railway: $20/month
- OpenAI: $50/month
- Twilio: $20/month
- Cloudinary Pro: $89/month
- **Total: ~$210/month**

---

## Success Metrics

**Week 1:**
- [ ] Both servers running locally
- [ ] User can register/login
- [ ] Database connected

**Week 2:**
- [ ] All external services configured
- [ ] Test booking flow working
- [ ] AI chatbot responding

**Week 3:**
- [ ] Deployed to production
- [ ] Custom domain working
- [ ] SSL certificate active

**Month 1:**
- [ ] 10+ electricians registered
- [ ] 50+ customers registered
- [ ] First successful bookings

---

**Need Help?** Create GitHub issue or contact support@fixmylights.com
