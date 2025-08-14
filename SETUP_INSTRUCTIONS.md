# MERN TV Store E-commerce Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Setup Steps

### 1. Environment Configuration

#### Server Environment (.env)
Create a `.env` file in the `Server` directory with the following variables:

```env
MONGO_URL=mongodb://localhost:27017/tv_ecommerce
PORT=5001
USER_ACCESS_TOKEN_SECRET=your_user_access_token_secret_key_here
USER_REFRESH_TOKEN_SECRET=your_user_refresh_token_secret_key_here
ADMIN_ACCESS_TOKEN_SECRET=your_admin_access_token_secret_key_here
ADMIN_EMAIL=admin@tvstore.com
ADMIN_PASSWORD=admin123
ADMIN_NAME=Admin
STRIPE_SECRET_KEY=your_stripe_secret_key_here
```

#### Client Environment (.env)
Create a `.env` file in the `Client` directory with:

```env
REACT_APP_BASE_URL=http://localhost:5001
REACT_APP_ADMIN_EMAIL=admin@tvstore.com
```

### 2. Install Dependencies

#### Server Dependencies
```bash
cd Server
npm install
```

#### Client Dependencies
```bash
cd Client
npm install
```

### 3. Database Setup

Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGO_URL` in the server `.env` file.

### 4. Initialize Database

#### Create Admin User
```bash
cd Server
npm run setup-admin
```

This will create an admin user with:
- Email: admin@tvstore.com
- Password: admin123

#### Add Sample Products
```bash
cd Server
npm run setup-products
```

### 5. Start the Application

#### Start Server
```bash
cd Server
npm run dev
```

The server will start on http://localhost:5001

#### Start Client
```bash
cd Client
npm start
```

The client will start on http://localhost:3000

## Features Fixed

### ✅ User Registration & Login
- Users can register with name, email, and password
- Passwords are properly hashed using bcrypt
- Users can login with their registered credentials
- JWT tokens are properly generated and managed

### ✅ Admin Authentication
- Admin users are distinguished from regular users
- Admin login uses the same endpoint but with different token secrets
- Admin users are redirected to dashboard, regular users to home

### ✅ Product Management
- Admin can view, add, edit, and delete products
- Products are properly categorized 
- Sample products are included for testing

### ✅ Cart & Wishlist
- Users can add/remove items from cart
- Users can add/remove items from wishlist
- Cart quantities can be updated

### ✅ Security
- CORS is properly configured
- JWT tokens are properly validated
- Refresh tokens are implemented
- Passwords are hashed

## Admin Access

To access the admin dashboard:
1. Register a new user or use the default admin
2. Login with admin credentials
3. You'll be redirected to `/dashboard` for admin functions

## Default Admin Credentials
- Email: admin@tvstore.com
- Password: admin123

## API Endpoints

### User Routes
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/products` - Get all products
- `GET /api/users/products/:id` - Get product by ID
- `POST /api/users/:id/cart` - Add to cart
- `GET /api/users/:id/cart` - View cart
- `POST /api/users/:id/wishlist` - Add to wishlist
- `GET /api/users/:id/wishlist` - View wishlist

### Admin Routes
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/users` - Get all users
- `GET /api/admin/orders` - Get all orders

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the MONGO_URL in .env file

2. **CORS Errors**
   - Server CORS is configured for http://localhost:3000
   - Ensure client is running on the correct port

3. **JWT Token Errors**
   - Check that all JWT secrets are set in .env
   - Ensure tokens are being sent in Authorization header

4. **Login Issues**
   - Make sure admin user is created using `npm run setup-admin`
   - Check that passwords match exactly

### Testing the Setup

1. **Test User Registration**
   - Go to http://localhost:3000/registration
   - Register a new user
   - Check MongoDB to confirm user is created

2. **Test User Login**
   - Go to http://localhost:3000/login
   - Login with registered credentials
   - Should redirect to home page

3. **Test Admin Login**
   - Login with admin@tvstore.com / admin123
   - Should redirect to dashboard

4. **Test Product Management**
   - Login as admin
   - Go to products section
   - Try adding, editing, and deleting products

## File Structure

```
MERN-Ecommerce-main/
├── Client/                 # React frontend
│   ├── src/
│   │   ├── Admin/         # Admin components
│   │   ├── Components/    # Reusable components
│   │   ├── Pages/         # Page components
│   │   └── Utils/         # Utilities
│   └── package.json
├── Server/                # Node.js backend
│   ├── Controllers/       # Route controllers
│   ├── Models/           # Database models
│   ├── Routes/           # API routes
│   ├── Middleware/       # Custom middleware
│   └── package.json
└── README.md
``` 