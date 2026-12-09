import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import PlatformTenant from '../models/PlatformTenant.js';
import { provisionTenant } from '../services/provisioningService.js';
import { warmTenantCache } from '../utils/tenant.js';

const seed = async () => {
  await connectDB();

  // Ensure partial index on customDomain replaces any legacy sparse null index
  try {
    await PlatformTenant.collection.dropIndex('customDomain_1');
  } catch (_e) {}
  await PlatformTenant.syncIndexes();

  // 1. Ensure Control Plane Super Admin exists
  const adminEmail = 'superadmin@sapienceresto.com';
  let superAdmin = await User.findOne({ email: adminEmail });
  if (!superAdmin) {
    superAdmin = new User({
      name: 'Lena Fischer',
      email: adminEmail,
      phone: '+1 (212) 555-0100',
      role: 'admin',
      isEmailVerified: true,
      isVerified: true,
      isActive: true,
      hasAcceptedTerms: true,
      termsAcceptedAt: new Date()
    });
    superAdmin.setPassword('Admin@12345');
    await superAdmin.save();
    console.log('[SEED] Created Control Plane Super Admin:', adminEmail);
  } else {
    console.log('[SEED] Control Plane Super Admin already exists:', adminEmail);
  }

  // 2. Ensure Demo Tenant 1: Masala House (theme: masala)
  const existingMasala = await PlatformTenant.findOne({ tenantId: 'masala-house' }).lean();
  if (!existingMasala) {
    await provisionTenant({
      name: 'Masala House',
      subdomain: 'masala-house',
      cuisine: 'Indian',
      tagline: 'Royal Indian kitchen',
      headline: 'Slow-cooked curries, tandoor fire & real spice.',
      sub: 'Hand-ground masalas, clay-oven breads and dum biryani sealed the old way. Delivery, pickup or dine with us.',
      address: '1182 Lexington Ave, New York, NY',
      phone: '(212) 555-0148',
      hours: '11:30 AM – 11:00 PM',
      ownerName: 'Maya Patel',
      ownerEmail: 'owner@masalahouse.com',
      ownerPassword: 'Merchant@123',
      plan: 'growth',
      subscriptionStatus: 'active',
      themeConfig: {
        themeId: 'masala',
        primaryColor: '#7A1420',
        accentColor: '#F2B33D',
        bgColor: '#FBF6EF',
        darkColor: '#1B0D0A',
        cornerRadius: 18,
        promoCode: 'NAMASTE25',
        announcementText: 'Flat 25% off your first online order with NAMASTE25'
      },
      starterMenu: [
        { name: 'Butter Chicken', description: 'Tandoor-charred chicken in a velvety tomato-fenugreek makhani', price: 16.95, category: 'Curries', isVeg: false, isSpicy: true, isBestseller: true, imgKey: 'd1' },
        { name: 'Hyderabadi Dum Biryani', description: 'Aged basmati, saffron and slow-sealed lamb with raita', price: 18.50, category: 'Biryani', isVeg: false, isSpicy: true, isBestseller: true, imgKey: 'd2' },
        { name: 'Garlic Naan', description: 'Clay-oven flatbread brushed with roasted garlic and cultured butter', price: 3.95, category: 'Breads', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd3' },
        { name: 'Crispy Samosa Chaat', description: 'Spiced potato pastry, yogurt, tamarind and mint chutney', price: 7.95, category: 'Starters', isVeg: true, isSpicy: true, isBestseller: true, imgKey: 'd4' },
        { name: 'Tandoori Paneer Tikka', description: 'Char-grilled cottage cheese, bell peppers and smoky masala', price: 14.95, category: 'Tandoor', isVeg: true, isSpicy: true, isBestseller: false, imgKey: 'd5' },
        { name: 'Royal Mango Lassi', description: 'Alphonso mango yogurt smoothie with cardamom', price: 5.95, category: 'Drinks', isVeg: true, isSpicy: false, isBestseller: true, imgKey: 'd6' }
      ]
    });
    console.log('[SEED] Provisioned Masala House (masala-house)');
  } else {
    console.log('[SEED] Masala House already exists');
  }

  // 3. Ensure Demo Tenant 2: Sakura Zen (theme: kiku)
  const existingSakura = await PlatformTenant.findOne({ tenantId: 'sakura-zen' }).lean();
  if (!existingSakura) {
    await provisionTenant({
      name: 'Sakura Zen',
      subdomain: 'sakura-zen',
      cuisine: 'Japanese',
      tagline: 'Omakase & artisan ramen bar',
      headline: 'Precision sashimi, 18-hour tonkotsu & warm sake.',
      sub: 'Seasonal fish flown daily from Toyosu, hand-pulled noodles and binchotan yakitori in the heart of Soho.',
      address: '248 Mercer St, New York, NY',
      phone: '(212) 555-0182',
      hours: '12:00 PM – 11:30 PM',
      ownerName: 'Kenji Sato',
      ownerEmail: 'owner@sakurazen.com',
      ownerPassword: 'Merchant@123',
      plan: 'enterprise',
      subscriptionStatus: 'trial',
      themeConfig: {
        themeId: 'kiku',
        promoCode: 'SAKURA15',
        announcementText: 'Complimentary edamame on orders over $45'
      },
      starterMenu: [
        { name: 'Chef Omakase Nigiri Set', description: '8 pieces of seasonal nigiri brushed with aged nikiri soy', price: 29.00, category: 'Sushi & Nigiri', isVeg: false, isSpicy: false, isBestseller: true, imgKey: 'd1' },
        { name: 'Tonkotsu Black Garlic Ramen', description: '18-hour pork bone broth, chashu, ajitama egg, nori', price: 18.50, category: 'Ramen', isVeg: false, isSpicy: false, isBestseller: true, imgKey: 'd2' },
        { name: 'Crispy Spicy Tuna Rice', description: 'Seared sushi rice cakes, tobiko, jalapeno', price: 14.50, category: 'Small Plates', isVeg: false, isSpicy: true, isBestseller: true, imgKey: 'd4' },
        { name: 'Truffle Edamame', description: 'Steamed soy pods tossed with sea salt and white truffle oil', price: 7.50, category: 'Small Plates', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd5' },
        { name: 'Matcha Yuzu Cheesecake', description: 'Uji matcha Basque cheesecake with yuzu cream', price: 10.50, category: 'Desserts', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd7' },
        { name: 'Sparkling Yuzu Highball', description: 'Japanese citrus tonic over hand-carved ice', price: 6.95, category: 'Drinks', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd6' }
      ]
    });
    console.log('[SEED] Provisioned Sakura Zen (sakura-zen)');
  } else {
    console.log('[SEED] Sakura Zen already exists');
  }

  const count = await warmTenantCache();
  console.log(`[SEED] Control Plane cache warmed with ${count} tenant(s).`);
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error('[SEED ERROR]', err);
  process.exit(1);
});
