# 🚀 START HERE - Fix My Lights

## 📦 What's in This Package?

A complete website platform for connecting electricians with customers!

---

## 🎯 EASIEST WAY TO START (Choose Your System)

### 🪟 **WINDOWS USERS:**

1. **First Time Setup:**
   - Double-click `setup-windows.bat`
   - Wait for installation (2-5 minutes)
   - Edit `backend\.env` file (instructions will show)

2. **Every Time You Want to Run:**
   - Double-click `start-backend.bat` (opens first window)
   - Double-click `start-frontend.bat` (opens second window)
   - Open browser: http://localhost:3000
   - **Keep both windows open!**

---

### 🍎 **MAC/LINUX USERS:**

1. **First Time Setup:**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
   - Wait for installation (2-5 minutes)
   - Edit `backend/.env` file (instructions will show)

2. **Every Time You Want to Run:**
   ```bash
   # Terminal 1:
   ./start-backend.sh
   
   # Terminal 2 (open new terminal):
   ./start-frontend.sh
   ```
   - Open browser: http://localhost:3000
   - **Keep both terminals open!**

---

## ⚠️ BEFORE YOU START - Install These First:

### 1. Install Node.js (Required)
- **Windows/Mac:** https://nodejs.org/ 
- Download "LTS" version
- Install and restart computer
- **THIS IS REQUIRED - Nothing works without it!**

### 2. Install MongoDB (Choose ONE option)

**Option A: Easy Cloud Version (Recommended)**
- Go to: https://www.mongodb.com/cloud/atlas/register
- Create FREE account
- Create FREE cluster
- Get connection string
- Paste in `backend/.env` file

**Option B: Install on Your Computer**
- **Windows:** https://www.mongodb.com/try/download/community
- **Mac:** `brew install mongodb-community`

---

## 📚 Detailed Guides (If You Need Help)

1. **`COMPLETE_SETUP_GUIDE.md`** ← START HERE if you're new to coding
   - Step-by-step installation
   - Downloads with links
   - Troubleshooting

2. **`QUICK_START.md`** ← For experienced developers
   - Fast setup in 15 minutes

3. **`IMPLEMENTATION_GUIDE.md`** ← Full setup with all features
   - Add payment gateway
   - Add AI chatbot
   - Add SMS/OTP

4. **`README.md`** ← Complete project documentation

5. **`DEPLOYMENT_CHECKLIST.md`** ← Deploy to internet (go live)

---

## 🆘 Having Problems?

### "I don't have Node.js installed"
→ Read `COMPLETE_SETUP_GUIDE.md` - Step 1

### "I don't have MongoDB"
→ Read `COMPLETE_SETUP_GUIDE.md` - Step 2
→ Or use free cloud MongoDB Atlas

### "The scripts don't work"
→ Make sure you installed Node.js first
→ Make sure you're in the `fix-my-lights` folder

### "I see errors in the terminal"
→ Read the error message
→ Usually means missing dependencies: run `npm install`

### "Website doesn't load"
→ Make sure BOTH backend and frontend are running
→ Check both terminal windows for errors

---

## ✅ Quick Checklist

Before running the website:
- [ ] Node.js installed (check: `node --version`)
- [ ] MongoDB setup (local or cloud)
- [ ] Extracted the project files
- [ ] In the `fix-my-lights` folder
- [ ] Backend `.env` file configured
- [ ] Ran setup script

To run the website:
- [ ] Backend running (one terminal/window)
- [ ] Frontend running (another terminal/window)
- [ ] Browser open to http://localhost:3000

---

## 🎮 What You Can Do Now (Basic Setup)

✅ Visit the website
✅ Register as customer
✅ Register as electrician
✅ Login/Logout
✅ Browse pages
✅ Create bookings
✅ View dashboards

❌ Not working yet (needs API keys):
- Payment processing (need Razorpay)
- SMS/OTP (need Twilio)
- AI Chatbot (need OpenAI)
- Image uploads (need Cloudinary)

**To enable these:** Read `IMPLEMENTATION_GUIDE.md` - Step 6

---

## 💡 Pro Tips

1. **Always run setup script first** before trying to start servers
2. **Keep both terminal windows open** while using the website
3. **Read error messages** - they usually tell you what's wrong
4. **Use MongoDB Atlas** (cloud) - easier than local installation
5. **Start with basic features** - add payment/SMS later

---

## 📞 Need More Help?

1. Read `COMPLETE_SETUP_GUIDE.md` for detailed instructions
2. Check troubleshooting section in guides
3. Make sure all requirements are installed
4. Check that .env files are configured

---

## 🎯 Your Next Steps

1. ✅ Install Node.js (if not installed)
2. ✅ Setup MongoDB (cloud recommended)
3. ✅ Run setup script
4. ✅ Edit `.env` files
5. ✅ Start backend
6. ✅ Start frontend
7. ✅ Open http://localhost:3000
8. 🎉 Enjoy your website!

---

**You've got this! 🚀**

Everything you need is in this folder. Read `COMPLETE_SETUP_GUIDE.md` for step-by-step help!
