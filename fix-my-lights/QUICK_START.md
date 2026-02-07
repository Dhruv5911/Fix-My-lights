# 🚀 Quick Start Guide - Fix My Lights

## What You've Got

A complete, production-ready platform for connecting electricians with customers!

### ✅ Included Features:
- User authentication (Customer/Electrician)
- Service booking system with OTP verification
- Dual payment options (Online via Razorpay / Cash)
- E-commerce for electrical products
- AI chatbot for electrical queries
- Rating & review system
- Real-time notifications
- Responsive design
- Complete API documentation

---

## 🎯 3 Ways to Get Started

### Option 1: Quick Local Test (15 minutes)

Perfect for testing the system locally.

```bash
# 1. Install MongoDB and Node.js (if not installed)

# 2. Start Backend
cd fix-my-lights/backend
npm install
cp .env.example .env
# Edit .env: Set JWT_SECRET and MONGODB_URI
npm run dev

# 3. Start Frontend (new terminal)
cd fix-my-lights/frontend
npm install
cp .env.local.example .env.local
npm run dev

# 4. Visit http://localhost:3000
```

**Note:** AI chatbot and SMS won't work yet (needs API keys).

---

### Option 2: Full Local Setup (2-3 hours)

Complete setup with all features working.

**Follow:** `IMPLEMENTATION_GUIDE.md` → Phase 1 & 2

You'll set up:
- MongoDB Atlas (cloud database)
- Cloudinary (image uploads)
- Razorpay (payments - test mode)
- OpenAI (AI chatbot)
- Twilio (SMS/OTP)

**Cost:** Everything can run on free tiers initially!

---

### Option 3: Deploy to Production (1 day)

Launch your website live on the internet!

**Follow:** `DEPLOYMENT_CHECKLIST.md`

Deploy to:
- **Backend:** Railway.app (free tier)
- **Frontend:** Vercel.com (free tier)
- **Database:** MongoDB Atlas (free tier)

Get your own domain and SSL certificate.

---

## 📁 Important Files

**Start Here:**
- `README.md` - Complete overview
- `IMPLEMENTATION_GUIDE.md` - Step-by-step setup
- `PROJECT_STRUCTURE.md` - How code is organized
- `DEPLOYMENT_CHECKLIST.md` - Production deployment

**Backend:**
- `backend/src/server.ts` - Main server
- `backend/src/models/` - Database schemas
- `backend/src/controllers/` - Business logic
- `backend/.env.example` - Environment variables template

**Frontend:**
- `frontend/src/pages/index.tsx` - Home page
- `frontend/src/components/AIChatbot.tsx` - AI assistant
- `frontend/src/services/api.ts` - API calls
- `frontend/src/store/index.ts` - State management

---

## 🔑 Required API Keys

To get all features working, you'll need:

1. **MongoDB Atlas** (Free)
   - Sign up: mongodb.com
   - Get connection string

2. **Razorpay** (Free Test Mode)
   - Sign up: razorpay.com
   - Get test API keys

3. **OpenAI** (Paid, ~$5-10/month)
   - Sign up: platform.openai.com
   - Get API key

4. **Twilio** (Free Trial)
   - Sign up: twilio.com
   - Get free $15 credit

5. **Cloudinary** (Free)
   - Sign up: cloudinary.com
   - Get API credentials

**Don't worry!** Detailed instructions in `IMPLEMENTATION_GUIDE.md`

---

## 🎨 Customize Your Brand

1. **Logo & Colors**
   - Edit `frontend/tailwind.config.js`
   - Change primary color from orange to your brand color

2. **Website Name**
   - Find/replace "Fix My Lights" with your name
   - Update in all files

3. **Features**
   - Add/remove services in models
   - Modify pricing structure
   - Add new product categories

---

## 💰 Cost Breakdown

**Free Tier (Perfect for Testing):**
- MongoDB Atlas: Free (512MB)
- Cloudinary: Free (25GB storage)
- Vercel: Free (hosting)
- Railway: Free (500 hours/month)
- **Total: $0/month**

**Production Ready (~$30-50/month):**
- Domain: $10/year ($1/month)
- MongoDB: $10/month (or stay free)
- OpenAI: $10/month (usage-based)
- Twilio: $5/month (usage-based)
- Railway: $5/month
- **Total: ~$30/month**

---

## 🐛 Common First-Time Issues

**"Can't connect to MongoDB"**
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas connection string
```

**"Port already in use"**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**"Module not found"**
```bash
# Install dependencies
npm install
```

**"CORS error"**
- Check `FRONTEND_URL` in backend `.env` matches frontend URL
- Restart both servers

---

## 📞 Getting Help

1. **Read Documentation:**
   - Start with `README.md`
   - Check `IMPLEMENTATION_GUIDE.md`

2. **Check Common Issues:**
   - See troubleshooting in guides

3. **Test Each Component:**
   - Backend API endpoints first
   - Then frontend pages
   - Then integrations

---

## 🎯 Next Steps

**Day 1-2:**
- [ ] Get local development working
- [ ] Register test users
- [ ] Test booking flow

**Day 3-5:**
- [ ] Set up external services (MongoDB, Razorpay, etc.)
- [ ] Test all features end-to-end
- [ ] Customize branding

**Day 6-7:**
- [ ] Deploy to production
- [ ] Get custom domain
- [ ] Launch!

**Week 2+:**
- [ ] Add electricians to platform
- [ ] Add products to e-commerce
- [ ] Start marketing
- [ ] Gather user feedback

---

## 🏆 Success Checklist

**MVP Launch:**
- [ ] 5+ electricians registered
- [ ] 10+ products in catalog
- [ ] Website live with SSL
- [ ] All core features working
- [ ] Basic branding done

**First Month:**
- [ ] 50+ customers registered
- [ ] 20+ successful bookings
- [ ] Positive reviews
- [ ] Revenue > hosting costs

---

## 🚨 Important Notes

1. **Never commit .env files** to Git (they're in .gitignore)
2. **Use test mode** for Razorpay until you're ready to go live
3. **Start with free tiers** for all services
4. **Test thoroughly** before deploying to production
5. **Keep backups** of your database

---

## 📚 Learn More

**Technologies Used:**
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [Razorpay Integration](https://razorpay.com/docs/)
- [OpenAI API Docs](https://platform.openai.com/docs)

---

**Ready to build?** Start with `IMPLEMENTATION_GUIDE.md`!

**Questions?** Check the troubleshooting sections in each guide.

**Good luck! 🚀**
