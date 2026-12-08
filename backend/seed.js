require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Hub.deleteMany({});
  await Hub.insertMany([
    { name: 'Ahmedabad Central', city: 'Ahmedabad', pincode: '380001', isOperational: true },
    { name: 'Surat East', city: 'Surat', pincode: '395001', isOperational: true },
    { name: 'Rajkot West', city: 'Rajkot', pincode: '360001', isOperational: false }
  ]);
  console.log('Seeded 3 hubs');
  await mongoose.disconnect();
}
seed().catch(error => { console.error(error); process.exit(1); });
