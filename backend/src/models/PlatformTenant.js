import mongoose from 'mongoose';

const PlatformTenantSchema = new mongoose.Schema({
  tenantId: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[a-z0-9][a-z0-9_-]{1,62}$/, 'Invalid tenantId']
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  cuisine: {
    type: String,
    default: 'Restaurant',
    trim: true
  },
  tagline: {
    type: String,
    default: '',
    trim: true
  },
  headline: {
    type: String,
    default: '',
    trim: true
  },
  sub: {
    type: String,
    default: '',
    trim: true
  },
  badge: {
    type: String,
    default: 'Open for delivery & pickup',
    trim: true
  },
  subdomain: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  customDomain: {
    type: String,
    lowercase: true,
    trim: true,
    default: undefined
  },
  domainStatus: {
    verified: { type: Boolean, default: false },
    sslStatus: {
      type: String,
      enum: ['none', 'pending_dns', 'provisioning', 'active'],
      default: 'none'
    },
    verificationToken: { type: String, default: '' },
    verifiedAt: { type: Date, default: null }
  },
  dbName: {
    type: String,
    required: true
  },
  ownerName: {
    type: String,
    required: true,
    trim: true
  },
  ownerEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  ownerPhone: {
    type: String,
    default: '',
    trim: true
  },
  ownerUserId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },
  stripeAccountId: {
    type: String,
    default: '',
    trim: true
  },
  plan: {
    type: String,
    enum: ['starter', 'growth', 'enterprise'],
    default: 'growth'
  },
  mrr: {
    type: Number,
    default: 79
  },
  subscriptionStatus: {
    type: String,
    enum: ['trial', 'active', 'past_due', 'suspended', 'cancelled'],
    default: 'trial'
  },
  trialEndsAt: {
    type: Date,
    default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
  },
  themeConfig: {
    themeId: { type: String, default: 'masala' },
    primaryColor: { type: String, default: '' },
    accentColor: { type: String, default: '' },
    bgColor: { type: String, default: '' },
    darkColor: { type: String, default: '' },
    headingFont: { type: String, default: '' },
    bodyFont: { type: String, default: '' },
    cornerRadius: { type: Number, default: 18 },
    heroLayout: { type: String, default: '' },
    cardStyle: { type: String, default: '' },
    announcementEnabled: { type: Boolean, default: true },
    announcementText: { type: String, default: '' },
    promoCode: { type: String, default: 'WELCOME10' },
    logoUrl: { type: String, default: '' },
    heroBannerUrl: { type: String, default: '' },
    applyToMobileApp: { type: Boolean, default: true }
  },
  contact: {
    address: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    hours: { type: String, default: '11:00 AM – 10:30 PM' },
    whatsapp: { type: String, default: '' }
  },
  entitlements: {
    onlineOrdering: { type: Boolean, default: true },
    reservations: { type: Boolean, default: true },
    catering: { type: Boolean, default: true },
    pos: { type: Boolean, default: true },
    kds: { type: Boolean, default: true },
    loyalty: { type: Boolean, default: true },
    customDomain: { type: Boolean, default: true },
    mobileApp: { type: Boolean, default: false }
  }
}, { timestamps: true });

PlatformTenantSchema.index({ subscriptionStatus: 1, createdAt: -1 });
PlatformTenantSchema.index({ 'themeConfig.themeId': 1 });
PlatformTenantSchema.index(
  { customDomain: 1 },
  { unique: true, partialFilterExpression: { customDomain: { $type: 'string' } } }
);

const PlatformTenant = mongoose.model('PlatformTenant', PlatformTenantSchema);
export default PlatformTenant;
