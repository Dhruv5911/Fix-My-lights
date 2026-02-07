# Fix My Lights - Complete Platform

A full-stack platform connecting electricians with customers, featuring service booking, e-commerce, payments, and AI chatbot assistance.

## 🎯 Features

### Core Features
- **Dual Dashboard System**
  - Customer Dashboard: Book services, track orders, manage payments
  - Electrician Dashboard: Receive jobs, manage availability, track earnings

- **Service Booking**
  - Browse verified electricians by skill, rating, and location
  - Real-time booking system
  - Flexible payment options (Online/Cash)
  - OTP verification for job completion

- **E-commerce Platform**
  - Shop electrical products (wires, switches, fans, ACs, etc.)
  - Product catalog with search and filters
  - Shopping cart and order management
  - Integrated payment gateway

- **AI Chatbot**
  - Electrical advice and troubleshooting
  - Product recommendations
  - Query resolution
  - 24/7 availability

- **Rating & Review System**
  - Customer reviews for electricians
  - Rating-based electrician ranking
  - Review responses from electricians

- **Payment Integration**
  - Razorpay integration for online payments
  - Cash on service option
  - Secure payment processing
  - Refund management

- **Real-time Notifications**
  - Socket.io for live updates
  - Booking status changes
  - SMS notifications for OTP
  - Email confirmations

## 🛠 Tech Stack

### Backend
- **Framework**: Node.js + Express + TypeScript
- **Database**: MongoDB
- **Authentication**: JWT + bcrypt
- **Payment**: Razorpay
- **AI**: OpenAI GPT-4
- **SMS**: Twilio
- **Real-time**: Socket.io
- **File Upload**: Cloudinary

### Frontend
- **Framework**: Next.js 14 + React + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Forms**: React Hook Form
- **Icons**: React Icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn
- Git

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd fix-my-lights
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your credentials
nano .env
```

**Required Environment Variables:**

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/fix-my-lights
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/fix-my-lights

# JWT
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRE=7d

# Cloudinary (sign up at cloudinary.com)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Razorpay (sign up at razorpay.com)
RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-secret

# Twilio (sign up at twilio.com)
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=your-twilio-number

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# OpenAI (sign up at openai.com)
OPENAI_API_KEY=your-openai-api-key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**Start Backend Server:**

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

Server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Edit .env.local file
nano .env.local
```

**Frontend Environment Variables:**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
NEXT_PUBLIC_RAZORPAY_KEY=your-razorpay-key-id
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key (optional)
```

**Start Frontend Server:**

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

Frontend will run on `http://localhost:3000`

### 4. Database Setup

If using local MongoDB:

```bash
# Start MongoDB
mongod

# Create database (will be created automatically on first connection)
```

If using MongoDB Atlas:
1. Create account at mongodb.com
2. Create a cluster
3. Get connection string
4. Add to MONGODB_URI in .env

## 📱 API Documentation

### Authentication Endpoints

**Register User**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "userType": "customer",
  "address": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  }
}
```

**Login**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Current User**
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Booking Endpoints

**Create Booking**
```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "electricianId": "electrician_id",
  "serviceType": "AC Repair",
  "description": "AC not cooling properly",
  "address": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  },
  "scheduledDate": "2024-02-10T10:00:00Z",
  "paymentMethod": "online",
  "amount": 1500
}
```

**Get All Bookings**
```http
GET /api/bookings?status=pending&page=1&limit=10
Authorization: Bearer <token>
```

**Verify OTP (Customer)**
```http
PUT /api/bookings/:id/verify-otp
Authorization: Bearer <token>
Content-Type: application/json

{
  "otp": "123456"
}
```

### AI Chat Endpoints

**Chat with AI**
```http
POST /api/chat/ai
Content-Type: application/json

{
  "message": "Which wire size for 1.5 ton AC?",
  "conversationHistory": []
}
```

### Product Endpoints

**Get All Products**
```http
GET /api/products?category=Fans&page=1&limit=20
```

**Search Products**
```http
GET /api/products/search?q=ceiling+fan
```

## 🎨 Frontend Routes

- `/` - Home page
- `/login` - User login
- `/register` - User registration
- `/electrician/register` - Electrician registration
- `/dashboard` - User dashboard (customer/electrician)
- `/book-electrician` - Book electrician service
- `/electricians/:id` - Electrician profile
- `/shop` - E-commerce product listing
- `/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/orders` - Order history
- `/bookings` - Service bookings

## 👥 User Types & Permissions

### Customer
- Book electrician services
- Track service bookings
- Make payments (online/cash)
- Enter OTP to confirm completion
- Rate and review electricians
- Shop electrical products
- Chat with AI assistant

### Electrician
- Receive booking requests
- Accept/reject bookings
- Update availability
- Mark jobs as started/completed
- Generate OTP for customers
- View earnings
- Manage profile and skills
- Respond to reviews

### Admin (Future)
- Manage users
- Verify electricians
- Handle disputes
- View analytics
- Manage products

## 🔐 Security Features

- Password hashing with bcrypt
- JWT authentication
- HTTPS ready (SSL/TLS)
- Input validation & sanitization
- Rate limiting on APIs
- CORS protection
- SQL injection prevention
- XSS protection with Helmet.js

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Create account on deployment platform
2. Connect repository
3. Add environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Import project on Vercel/Netlify
3. Add environment variables
4. Deploy

### Database (MongoDB Atlas)

1. Create cluster on MongoDB Atlas
2. Get connection string
3. Add to backend environment variables

## 🐛 Common Issues & Solutions

**Issue: MongoDB connection error**
```
Solution: Ensure MongoDB is running or check Atlas connection string
```

**Issue: Port already in use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**Issue: CORS errors**
```
Solution: Check FRONTEND_URL in backend .env matches frontend URL
```

## 📝 Development Roadmap

### Phase 1 - MVP ✅ (Current)
- User authentication
- Basic booking system
- Payment integration
- OTP verification
- Simple dashboards

### Phase 2 - Enhancement (Next)
- Rating & review system
- Advanced search filters
- Email/SMS notifications
- Admin panel

### Phase 3 - E-commerce (Future)
- Full product catalog
- Shopping cart
- Order management
- Inventory system

### Phase 4 - AI Integration (Future)
- Enhanced chatbot
- Predictive maintenance
- Smart recommendations

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name - [your.email@example.com]

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Razorpay for payment gateway
- Twilio for SMS service
- All open-source contributors

---

**Need Help?** Contact support@fixmylights.com
