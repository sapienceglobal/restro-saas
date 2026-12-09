import mongoose from 'mongoose';

const PlatformInvoiceSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  tenantId: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  tenantName: {
    type: String,
    required: true,
    trim: true
  },
  ownerEmail: {
    type: String,
    lowercase: true,
    trim: true,
    default: ''
  },
  plan: {
    type: String,
    enum: ['starter', 'growth', 'enterprise'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  status: {
    type: String,
    enum: ['paid', 'open', 'past_due', 'void'],
    default: 'paid'
  },
  billingMode: {
    type: String,
    enum: ['stripe', 'sandbox', 'manual'],
    default: 'sandbox'
  },
  stripeSessionId: {
    type: String,
    default: null
  },
  periodStart: {
    type: Date,
    default: Date.now
  },
  periodEnd: {
    type: Date,
    default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  },
  paidAt: {
    type: Date,
    default: null
  }
}, { timestamps: true });

PlatformInvoiceSchema.index({ createdAt: -1 });

const PlatformInvoice = mongoose.model('PlatformInvoice', PlatformInvoiceSchema);
export default PlatformInvoice;
