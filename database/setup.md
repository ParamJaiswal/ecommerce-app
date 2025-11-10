# MongoDB Atlas Database Setup Guide

## 📋 Prerequisites
- MongoDB Atlas account (free tier available)
- Internet connection
- Node.js installed on your system

## 🚀 Step-by-Step Setup

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Start Free" or "Sign In"
3. Create account or login with Google/GitHub

### 2. Create a New Cluster
1. Click "Build a Cluster"
2. Select **FREE** tier (M0 Sandbox)
3. Choose your preferred cloud provider and region (closest to you)
4. Cluster Name: `ecommerce-cluster` (or any name)
5. Click "Create Cluster" (takes 3-5 minutes)

### 3. Configure Database Access
1. Go to **Database Access** in left sidebar
2. Click "Add New Database User"
3. Authentication Method: **Password**
4. Username: `ecommerceAdmin` (or your choice)
5. Password: Generate secure password or create custom
   - **⚠️ SAVE THIS PASSWORD - You'll need it!**
6. Database User Privileges: **Read and write to any database**
7. Click "Add User"

### 4. Configure Network Access
1. Go to **Network Access** in left sidebar
2. Click "Add IP Address"
3. For development:
   - Click "Allow Access from Anywhere"
   - IP Address: `0.0.0.0/0`
   - (For production, use specific IP addresses)
4. Click "Confirm"

### 5. Get Connection String
1. Go to **Database** in left sidebar
2. Click "Connect" on your cluster
3. Select "Connect your application"
4. Driver: **Node.js**
5. Version: **4.1 or later**
6. Copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Configure Backend Environment
1. Open `backend/.env` file
2. Replace `MONGODB_URI` with your connection string:
   ```env
   MONGODB_URI=mongodb+srv://ecommerceAdmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```
3. Replace:
   - `<username>` → Your database username
   - `<password>` → Your database password
   - Add `/ecommerce` before the `?` to specify database name

### 7. Create Database and Collections
The application will automatically create collections when you run it, but you can manually create them:

1. In Atlas, click "Browse Collections"
2. Click "Add My Own Data"
3. Database name: `ecommerce`
4. Collections to create:
   - `users`
   - `products`
   - `categories`
   - `orders`
   - `reviews`
   - `wishlists`
   - `carts`

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['customer', 'admin']),
  phone: String,
  addresses: [{
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    isDefault: Boolean
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  discountPrice: Number,
  category: ObjectId (ref: Category),
  images: [String],
  stock: Number,
  brand: String,
  rating: Number,
  numReviews: Number,
  specifications: Object,
  tags: [String],
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Categories Collection
```javascript
{
  _id: ObjectId,
  name: String (unique),
  description: String,
  image: String,
  parentCategory: ObjectId (ref: Category, nullable),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  orderItems: [{
    product: ObjectId (ref: Product),
    name: String,
    quantity: Number,
    price: Number,
    image: String
  }],
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  paymentMethod: String,
  paymentResult: {
    id: String,
    status: String,
    updateTime: String,
    emailAddress: String
  },
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  status: String (enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  createdAt: Date,
  updatedAt: Date
}
```

### Reviews Collection
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product),
  user: ObjectId (ref: User),
  rating: Number (1-5),
  comment: String,
  images: [String],
  isVerifiedPurchase: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Wishlists Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  products: [ObjectId (ref: Product)],
  createdAt: Date,
  updatedAt: Date
}
```

### Carts Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User, nullable for guest carts),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalPrice: Number,
  expiresAt: Date (for guest carts),
  createdAt: Date,
  updatedAt: Date
}
```

## 🌱 Seeding Database with Sample Data

### Option 1: Using seed script
```bash
cd backend
npm run seed
```

### Option 2: Manual seeding
1. Go to Atlas Dashboard → Collections
2. Click "Insert Document"
3. Use the seed data from `database/seeds/` folder

## 🔍 Monitoring and Management

### View Data in Atlas
1. Dashboard → Database → Browse Collections
2. Select database: `ecommerce`
3. View/Edit documents in each collection

### Database Metrics
- Monitor in Atlas Dashboard
- View connections, operations, storage
- Set up alerts for issues

### Backup Strategy
- Atlas automatically backs up free tier clusters
- For manual backups: Database → Backup → On-Demand Snapshot

## 🛠️ Troubleshooting

### Connection Issues
1. **Error: "MongoNetworkError"**
   - Check network access whitelist (0.0.0.0/0 for dev)
   - Verify connection string is correct

2. **Error: "Authentication failed"**
   - Check username and password in connection string
   - Verify user has read/write permissions

3. **Error: "Database not found"**
   - Add database name in connection string: `/ecommerce?retryWrites...`

### Performance Optimization
1. Create indexes for frequently queried fields:
   ```javascript
   // In MongoDB Atlas → Collections → Indexes
   products: { name: "text", category: 1, price: 1 }
   users: { email: 1 }
   orders: { user: 1, createdAt: -1 }
   ```

2. Monitor slow queries in Atlas Performance Advisor

## 🔒 Security Best Practices

1. **Never commit credentials**
   - Keep `.env` in `.gitignore`
   - Use environment variables

2. **Use strong passwords**
   - Minimum 12 characters
   - Mix of letters, numbers, symbols

3. **Restrict IP access**
   - Use specific IPs for production
   - Avoid 0.0.0.0/0 in production

4. **Regular backups**
   - Enable automatic backups
   - Test restore procedures

5. **Monitor access logs**
   - Review in Atlas Security → Activity Feed

## 📚 Useful Commands

### Test Connection
```bash
# In backend directory
npm run test:db
```

### Reset Database
```bash
# Warning: Deletes all data
npm run db:reset
```

### View Connection Status
```bash
npm run db:status
```

## 🆘 Support Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Node.js Driver Docs](https://mongodb.github.io/node-mongodb-native/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB University](https://university.mongodb.com/) - Free courses

## ✅ Verification Checklist

- [ ] MongoDB Atlas account created
- [ ] Cluster created and running
- [ ] Database user created with credentials saved
- [ ] Network access configured (0.0.0.0/0 for dev)
- [ ] Connection string copied and configured in `.env`
- [ ] Backend connects successfully to database
- [ ] Collections created (auto or manual)
- [ ] Sample data seeded (optional)
- [ ] Can view data in Atlas dashboard

---

**Next Steps:** After completing database setup, proceed to run the backend server and test API endpoints.