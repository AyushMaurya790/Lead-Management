const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Lead = require('../models/Lead');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    // Clear existing data
    await User.deleteMany({});
    await Lead.deleteMany({});
    console.log('Cleared existing data');

    // Create Admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Admin created - Email: admin@example.com, Password: admin123');

    // Create regular users
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user'
    });
    console.log('User 1 created - Email: john@example.com, Password: user123');

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'user123',
      role: 'user'
    });
    console.log('User 2 created - Email: jane@example.com, Password: user123');

    // Create sample leads
    const leads = [
      {
        name: 'Alice Johnson',
        email: 'alice@company.com',
        phone: '+1-555-0101',
        source: 'Website',
        message: 'Interested in enterprise plan',
        status: 'New',
        assignedTo: user1._id
      },
      {
        name: 'Bob Williams',
        email: 'bob@startup.com',
        phone: '+1-555-0102',
        source: 'Referral',
        message: 'Looking for CRM solution',
        status: 'Contacted',
        assignedTo: user1._id
      },
      {
        name: 'Carol Davis',
        email: 'carol@business.com',
        phone: '+1-555-0103',
        source: 'Social Media',
        message: 'Need demo for team',
        status: 'Qualified',
        assignedTo: user2._id
      },
      {
        name: 'David Brown',
        email: 'david@tech.com',
        phone: '+1-555-0104',
        source: 'Email Campaign',
        message: 'Pricing inquiry',
        status: 'New',
        assignedTo: user2._id
      },
      {
        name: 'Emma Wilson',
        email: 'emma@corp.com',
        phone: '+1-555-0105',
        source: 'Cold Call',
        message: 'Integration questions',
        status: 'Converted',
        assignedTo: user1._id
      }
    ];

    await Lead.insertMany(leads);
    console.log('Sample leads created');

    console.log('\n=== SEED DATA COMPLETE ===');
    console.log('\nTest Credentials:');
    console.log('Admin - Email: admin@example.com, Password: admin123');
    console.log('User 1 - Email: john@example.com, Password: user123');
    console.log('User 2 - Email: jane@example.com, Password: user123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
