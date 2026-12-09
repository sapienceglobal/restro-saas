import Inventory from '../models/Inventory.js';
import Restaurant from '../models/Restaurant.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';

const getModels = (req) => ({
  Inventory: req.getModel?.('Inventory') || Inventory,
  Restaurant: req.getModel?.('Restaurant') || Restaurant,
});

const verifyOwnership = async (RestaurantModel, restaurantId, user) => {
  if (user.role === 'admin') return;
  if (user.restaurantId && user.restaurantId.toString() === restaurantId.toString()) return;
  const owns = await RestaurantModel.exists({ _id: restaurantId, ownerId: user._id });
  if (!owns) throw new AppError('Not authorized for this restaurant', 403);
};

export const getInventory = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { restaurantId } = req.params;

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, restaurantId, req.user);
  }

  const items = await Inventory.find({ restaurantId, isActive: true }).sort({ name: 1 }).lean();
  res.success(response, { data: items });
});

export const createInventoryItem = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { restaurantId } = req.params;
  const data = req.body;

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, restaurantId, req.user);
  }

  const existing = await Inventory.findOne({ restaurantId, name: data.name, isActive: true });
  if (existing) {
    throw new AppError('Item with this name already exists in inventory', 400);
  }

  const item = await Inventory.create({ ...data, restaurantId });
  res.created(response, { data: item, message: 'Inventory item added' });
});

export const updateInventoryItem = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { itemId } = req.params;
  const data = req.body;

  const item = await Inventory.findById(itemId);
  if (!item) throw new AppError('Item not found', 404);

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, item.restaurantId, req.user);
  }

  const updated = await Inventory.findByIdAndUpdate(itemId, data, { new: true, runValidators: true });
  res.success(response, { data: updated });
});

export const receiveShipment = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { itemId } = req.params;
  const { quantity, costPerUnit, supplier } = req.body;

  const qty = Number(quantity);
  if (!qty || qty <= 0) throw new AppError('Invalid quantity', 400);

  const item = await Inventory.findById(itemId);
  if (!item) throw new AppError('Item not found', 404);

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, item.restaurantId, req.user);
  }

  const unitCost = Number(costPerUnit || item.costPerUnit || 0);
  const totalCost = qty * unitCost;

  item.quantity += qty;
  item.lastRestockedAt = new Date();
  if (costPerUnit !== undefined) item.costPerUnit = unitCost;

  item.purchases.push({
    quantity: qty,
    costPerUnit: unitCost,
    totalCost,
    supplier: supplier || item.supplier?.name || null,
    purchasedBy: req.user._id
  });

  await item.save();
  res.success(response, { data: item, message: 'Shipment received' });
});

export const logWastage = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { itemId } = req.params;
  const { quantity, reason } = req.body;

  const qty = Number(quantity);
  if (!qty || qty <= 0) throw new AppError('Invalid quantity', 400);

  const item = await Inventory.findById(itemId);
  if (!item) throw new AppError('Item not found', 404);

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, item.restaurantId, req.user);
  }

  if (item.quantity < qty) {
    throw new AppError('Cannot waste more than current stock', 400);
  }

  item.quantity -= qty;
  item.wastageLog.push({
    quantity: qty,
    reason,
    loggedBy: req.user._id
  });

  await item.save();
  res.success(response, { data: item, message: 'Wastage logged' });
});

export const deleteInventoryItem = asyncHandler(async (req, response) => {
  const { Inventory, Restaurant } = getModels(req);
  const { itemId } = req.params;

  const item = await Inventory.findById(itemId);
  if (!item) throw new AppError('Item not found', 404);

  if (req.user.role === 'merchant') {
    await verifyOwnership(Restaurant, item.restaurantId, req.user);
  }

  item.isActive = false;
  await item.save();
  res.success(response, { message: 'Item removed from inventory' });
});
