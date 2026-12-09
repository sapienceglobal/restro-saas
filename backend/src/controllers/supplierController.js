import Supplier from '../models/Supplier.js';
import Restaurant from '../models/Restaurant.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';

const getModels = (req) => ({
  Supplier: req.getModel?.('Supplier') || Supplier,
  Restaurant: req.getModel?.('Restaurant') || Restaurant,
});

const ensureSupplierAccess = async (req, restaurantId) => {
  if (!req.user) throw new AppError('Not authorized', 401);
  if (req.user.role === 'admin') return;
  if (req.user.restaurantId?.toString() === String(restaurantId)) return;
  if (req.user.role === 'merchant') {
    const { Restaurant: RestaurantModel } = getModels(req);
    const owns = await RestaurantModel.exists({ _id: restaurantId, ownerId: req.user._id });
    if (owns) return;
  }
  throw new AppError('You can only manage resources for your own restaurant', 403);
};

export const getSuppliers = asyncHandler(async (req, response) => {
  const { Supplier: SupplierModel } = getModels(req);
  const { restaurantId } = req.params;
  await ensureSupplierAccess(req, restaurantId);

  const suppliers = await SupplierModel.find({ restaurantId, isActive: true }).sort({ name: 1 });
  res.success(response, { data: suppliers });
});

export const createSupplier = asyncHandler(async (req, response) => {
  const { Supplier: SupplierModel } = getModels(req);
  const { restaurantId } = req.params;
  await ensureSupplierAccess(req, restaurantId);

  const supplier = await SupplierModel.create({ ...req.body, restaurantId });
  res.created(response, { data: supplier, message: 'Supplier created' });
});

export const updateSupplier = asyncHandler(async (req, response) => {
  const { Supplier: SupplierModel } = getModels(req);
  const { id } = req.params;
  const supplier = await SupplierModel.findById(id);
  if (!supplier) throw new AppError('Supplier not found', 404);
  await ensureSupplierAccess(req, supplier.restaurantId);

  const updates = { ...req.body };
  delete updates._id;
  delete updates.restaurantId;
  Object.assign(supplier, updates);
  await supplier.save();
  res.success(response, { data: supplier, message: 'Supplier updated' });
});

export const deleteSupplier = asyncHandler(async (req, response) => {
  const { Supplier: SupplierModel } = getModels(req);
  const { id } = req.params;
  const supplier = await SupplierModel.findById(id);
  if (!supplier) throw new AppError('Supplier not found', 404);
  await ensureSupplierAccess(req, supplier.restaurantId);

  supplier.isActive = false;
  await supplier.save();
  res.success(response, { message: 'Supplier deleted' });
});
