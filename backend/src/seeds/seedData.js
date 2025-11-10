// backend/src/seeds/seedData.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@ecommerce.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1234567890'
    });

    // Create Customer User
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer',
      phone: '+0987654321'
    });

    console.log('✅ Users created');

    // Create Categories
    const electronics = await Category.create({
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and gadgets',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
    });

    const clothing = await Category.create({
      name: 'Clothing',
      slug: 'clothing',
      description: 'Fashion and apparel',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400'
    });

    const home = await Category.create({
      name: 'Home & Kitchen',
      slug: 'home-kitchen',
      description: 'Home essentials and kitchen items',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400'
    });

    const books = await Category.create({
      name: 'Books',
      slug: 'books',
      description: 'Books and literature',
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'
    });

    const sports = await Category.create({
      name: 'Sports & Outdoors',
      slug: 'sports-outdoors',
      description: 'Sports equipment and outdoor gear',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400'
    });

    console.log('✅ Categories created');

    // Create Products
    const products = [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Crystal clear sound quality and comfortable design for all-day wear.',
        price: 149.99,
        discountPrice: 119.99,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'
        ],
        stock: 50,
        brand: 'AudioTech',
        specifications: [
          { key: 'Battery Life', value: '30 hours' },
          { key: 'Connectivity', value: 'Bluetooth 5.0' },
          { key: 'Weight', value: '250g' }
        ],
        ratings: { average: 4.5, count: 128 },
        featured: true,
        tags: ['audio', 'wireless', 'bluetooth']
      },
      {
        name: 'Smart Watch Series 5',
        description: 'Advanced fitness tracking, heart rate monitoring, GPS, and sleep analysis. Water-resistant with a stunning AMOLED display.',
        price: 299.99,
        discountPrice: 249.99,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500'
        ],
        stock: 35,
        brand: 'TechFit',
        specifications: [
          { key: 'Display', value: '1.4" AMOLED' },
          { key: 'Battery', value: '7 days' },
          { key: 'Water Resistance', value: '5ATM' }
        ],
        ratings: { average: 4.7, count: 95 },
        featured: true,
        tags: ['smartwatch', 'fitness', 'wearable']
      },
      {
        name: 'Premium Cotton T-Shirt',
        description: 'Soft, breathable 100% organic cotton t-shirt. Available in multiple colors. Perfect for casual everyday wear.',
        price: 29.99,
        discountPrice: 19.99,
        category: clothing._id,
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500'
        ],
        stock: 100,
        brand: 'ComfortWear',
        specifications: [
          { key: 'Material', value: '100% Organic Cotton' },
          { key: 'Fit', value: 'Regular' },
          { key: 'Care', value: 'Machine Washable' }
        ],
        ratings: { average: 4.3, count: 67 },
        featured: false,
        tags: ['tshirt', 'cotton', 'casual']
      },
      {
        name: 'Designer Denim Jeans',
        description: 'Classic slim-fit denim jeans with premium stretch fabric. Durable and stylish for any occasion.',
        price: 79.99,
        category: clothing._id,
        images: [
          'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
          'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=500'
        ],
        stock: 60,
        brand: 'DenimCo',
        specifications: [
          { key: 'Fit', value: 'Slim' },
          { key: 'Material', value: 'Denim with Stretch' },
          { key: 'Wash', value: 'Dark Blue' }
        ],
        ratings: { average: 4.6, count: 82 },
        featured: false,
        tags: ['jeans', 'denim', 'pants']
      },
      {
        name: 'Stainless Steel Coffee Maker',
        description: 'Programmable 12-cup coffee maker with thermal carafe. Brew strength control and auto shut-off feature.',
        price: 89.99,
        discountPrice: 69.99,
        category: home._id,
        images: [
          'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500'
        ],
        stock: 40,
        brand: 'BrewMaster',
        specifications: [
          { key: 'Capacity', value: '12 cups' },
          { key: 'Material', value: 'Stainless Steel' },
          { key: 'Features', value: 'Programmable, Thermal Carafe' }
        ],
        ratings: { average: 4.4, count: 156 },
        featured: true,
        tags: ['coffee', 'kitchen', 'appliance']
      },
      {
        name: 'Non-Stick Cookware Set',
        description: '10-piece non-stick cookware set including pots, pans, and lids. Dishwasher safe and oven safe up to 400°F.',
        price: 159.99,
        discountPrice: 129.99,
        category: home._id,
        images: [
          'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500',
          'https://images.unsplash.com/photo-1584990347449-39bceb9a3885?w=500'
        ],
        stock: 25,
        brand: 'ChefPro',
        specifications: [
          { key: 'Pieces', value: '10' },
          { key: 'Coating', value: 'Non-Stick' },
          { key: 'Oven Safe', value: 'Up to 400°F' }
        ],
        ratings: { average: 4.5, count: 73 },
        featured: false,
        tags: ['cookware', 'kitchen', 'pots-pans']
      },
      {
        name: 'The Psychology of Money',
        description: 'Bestselling book about the psychology of money, wealth, and happiness. A must-read for financial literacy.',
        price: 24.99,
        discountPrice: 18.99,
        category: books._id,
        images: [
          'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500',
          'https://images.unsplash.com/photo-1512820790803--83ca734da645?w=500'
        ],
        stock: 75,
        brand: 'Publisher House',
        specifications: [
          { key: 'Pages', value: '256' },
          { key: 'Format', value: 'Paperback' },
          { key: 'Language', value: 'English' }
        ],
        ratings: { average: 4.8, count: 234 },
        featured: true,
        tags: ['finance', 'self-help', 'bestseller']
      },
      {
        name: 'Modern Web Development Book',
        description: 'Complete guide to modern web development with JavaScript, React, Node.js and more. Includes practical projects.',
        price: 39.99,
        discountPrice: 29.99,
        category: books._id,
        images: [
          'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
        ],
        stock: 50,
        brand: 'Tech Publishers',
        specifications: [
          { key: 'Pages', value: '512' },
          { key: 'Format', value: 'Hardcover' },
          { key: 'Level', value: 'Intermediate to Advanced' }
        ],
        ratings: { average: 4.6, count: 89 },
        featured: false,
        tags: ['programming', 'web-development', 'javascript']
      },
      {
        name: 'Yoga Mat Premium',
        description: 'Extra thick yoga mat with non-slip surface. Includes carrying strap. Perfect for yoga, pilates, and floor exercises.',
        price: 49.99,
        discountPrice: 39.99,
        category: sports._id,
        images: [
          'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'
        ],
        stock: 80,
        brand: 'FitLife',
        specifications: [
          { key: 'Thickness', value: '6mm' },
          { key: 'Material', value: 'TPE' },
          { key: 'Dimensions', value: '72" x 24"' }
        ],
        ratings: { average: 4.4, count: 112 },
        featured: false,
        tags: ['yoga', 'fitness', 'exercise']
      },
      {
        name: 'Dumbbell Set with Rack',
        description: 'Complete dumbbell set from 5-50 lbs with storage rack. Perfect for home gym and strength training.',
        price: 299.99,
        discountPrice: 249.99,
        category: sports._id,
        images: [
          'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500'
        ],
        stock: 20,
        brand: 'PowerFit',
        specifications: [
          { key: 'Weight Range', value: '5-50 lbs' },
          { key: 'Material', value: 'Cast Iron with Rubber Coating' },
          { key: 'Includes', value: 'Storage Rack' }
        ],
        ratings: { average: 4.7, count: 64 },
        featured: true,
        tags: ['dumbbells', 'strength-training', 'home-gym']
      },
      {
        name: '4K Ultra HD Smart TV 55"',
        description: 'Stunning 4K resolution with HDR support. Smart TV with built-in streaming apps. Voice control compatible.',
        price: 599.99,
        discountPrice: 499.99,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
          'https://images.unsplash.com/photo-1601944177325-f8867652837f?w=500'
        ],
        stock: 15,
        brand: 'VisionTech',
        specifications: [
          { key: 'Screen Size', value: '55 inches' },
          { key: 'Resolution', value: '4K Ultra HD' },
          { key: 'Smart Features', value: 'Yes, Built-in Apps' }
        ],
        ratings: { average: 4.6, count: 145 },
        featured: true,
        tags: ['tv', 'smart-tv', '4k']
      },
      {
        name: 'Mechanical Gaming Keyboard',
        description: 'RGB backlit mechanical keyboard with customizable keys. Cherry MX switches for optimal gaming performance.',
        price: 129.99,
        discountPrice: 99.99,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500'
        ],
        stock: 45,
        brand: 'GamePro',
        specifications: [
          { key: 'Switch Type', value: 'Cherry MX Red' },
          { key: 'Backlight', value: 'RGB' },
          { key: 'Connection', value: 'USB-C' }
        ],
        ratings: { average: 4.5, count: 98 },
        featured: false,
        tags: ['keyboard', 'gaming', 'mechanical']
      }
    ];

    await Product.insertMany(products);

    console.log('✅ Products created');
    console.log('\n📊 Seed Summary:');
    console.log(`   - Users: ${await User.countDocuments()}`);
    console.log(`   - Categories: ${await Category.countDocuments()}`);
    console.log(`   - Products: ${await Product.countDocuments()}`);
    console.log('\n🔐 Admin Credentials:');
    console.log('   Email: admin@ecommerce.com');
    console.log('   Password: admin123');
    console.log('\n👤 Customer Credentials:');
    console.log('   Email: john@example.com');
    console.log('   Password: password123');

  } catch (error) {
    console.error('❌ Seed Error:', error);
  } finally {
    mongoose.connection.close();
    console.log('\n✅ Database connection closed');
  }
};

connectDB().then(() => seedDatabase());