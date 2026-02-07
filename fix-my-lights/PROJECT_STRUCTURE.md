# Fix My Lights - Project Structure

## Directory Structure

```
fix-my-lights/
│
├── backend/                      # Node.js + Express Backend
│   ├── src/
│   │   ├── controllers/          # Request handlers
│   │   │   ├── auth.controller.ts
│   │   │   ├── booking.controller.ts
│   │   │   ├── chat.controller.ts
│   │   │   ├── electrician.controller.ts
│   │   │   ├── product.controller.ts
│   │   │   ├── review.controller.ts
│   │   │   └── payment.controller.ts
│   │   │
│   │   ├── models/               # MongoDB Schemas
│   │   │   ├── User.model.ts
│   │   │   ├── Electrician.model.ts
│   │   │   ├── Booking.model.ts
│   │   │   ├── Review.model.ts
│   │   │   └── Product.model.ts
│   │   │
│   │   ├── routes/               # API Routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── booking.routes.ts
│   │   │   ├── chat.routes.ts
│   │   │   ├── electrician.routes.ts
│   │   │   ├── product.routes.ts
│   │   │   ├── review.routes.ts
│   │   │   └── payment.routes.ts
│   │   │
│   │   ├── middleware/           # Custom Middleware
│   │   │   ├── auth.middleware.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── rateLimiter.ts
│   │   │
│   │   ├── utils/                # Utility Functions
│   │   │   ├── sms.ts
│   │   │   ├── email.ts
│   │   │   └── cloudinary.ts
│   │   │
│   │   └── server.ts             # Main Server File
│   │
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/                     # Next.js Frontend
│   ├── src/
│   │   ├── pages/                # Next.js Pages
│   │   │   ├── index.tsx         # Home Page
│   │   │   ├── login.tsx         # Login Page
│   │   │   ├── register.tsx      # Registration
│   │   │   ├── dashboard/        # Dashboard Pages
│   │   │   ├── book-electrician/ # Booking Pages
│   │   │   ├── shop/             # E-commerce Pages
│   │   │   └── _app.tsx          # App Wrapper
│   │   │
│   │   ├── components/           # React Components
│   │   │   ├── AIChatbot.tsx     # AI Chat Component
│   │   │   ├── Header.tsx        # Navigation Header
│   │   │   ├── Footer.tsx        # Footer
│   │   │   ├── BookingCard.tsx   # Booking Display
│   │   │   ├── ProductCard.tsx   # Product Display
│   │   │   └── ElectricianCard.tsx
│   │   │
│   │   ├── services/             # API Services
│   │   │   └── api.ts            # Axios Config & APIs
│   │   │
│   │   ├── store/                # State Management
│   │   │   └── index.ts          # Zustand Store
│   │   │
│   │   └── styles/               # Styling
│   │       └── globals.css       # Global CSS
│   │
│   ├── public/                   # Static Assets
│   │   ├── images/
│   │   └── favicon.ico
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── next.config.js
│
├── database/                     # Database Documentation
│   └── schema.md
│
└── README.md                     # Project Documentation
```

## Backend Architecture

### Controllers
Handle business logic and request/response

### Models
MongoDB schemas with validation and methods

### Routes
API endpoint definitions

### Middleware
- **auth.middleware.ts**: JWT authentication
- **errorHandler.ts**: Centralized error handling
- **rateLimiter.ts**: API rate limiting

### Utils
Helper functions for external services

## Frontend Architecture

### Pages
Next.js file-based routing

### Components
Reusable React components

### Services
API calls using Axios

### Store
Global state management with Zustand

## Key Flows

### 1. Booking Flow
```
Customer → Select Electrician → Book Service → Pay → 
Electrician Accepts → Completes Job → Generates OTP → 
Customer Verifies OTP → Booking Complete
```

### 2. Payment Flow
```
Customer Books → Choose Payment Method →
  Online: Razorpay → Paid Immediately
  Cash: Pay on Service → After OTP Verification
```

### 3. OTP Flow
```
Electrician Completes → System Generates OTP → 
SMS to Customer → Customer Enters OTP → 
Job Confirmed → Payment Released
```

## Database Collections

1. **users** - All users (customers, electricians, admin)
2. **electricians** - Electrician profiles and details
3. **bookings** - Service bookings
4. **reviews** - Customer reviews
5. **products** - E-commerce products
6. **orders** - E-commerce orders

## API Patterns

All APIs follow consistent response format:

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Environment Setup

### Required Services
1. **MongoDB** - Database
2. **Cloudinary** - Image uploads
3. **Razorpay** - Payments
4. **Twilio** - SMS/OTP
5. **OpenAI** - AI Chatbot
6. **Gmail** - Email notifications

### Development
```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

### Production
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm start
```

## Security Considerations

1. All passwords hashed with bcrypt
2. JWT tokens for authentication
3. Rate limiting on sensitive endpoints
4. Input validation on all requests
5. CORS configured for frontend domain
6. Environment variables for secrets
7. HTTPS in production

## Testing Strategy

1. Unit tests for utilities
2. Integration tests for APIs
3. E2E tests for critical flows
4. Manual testing for UI/UX

## Deployment Checklist

- [ ] Set all environment variables
- [ ] Configure MongoDB Atlas
- [ ] Set up Cloudinary account
- [ ] Configure Razorpay keys
- [ ] Set up Twilio account
- [ ] Get OpenAI API key
- [ ] Configure email service
- [ ] Set up domain and SSL
- [ ] Configure CORS
- [ ] Test payment flow
- [ ] Test OTP delivery
- [ ] Monitor error logs
