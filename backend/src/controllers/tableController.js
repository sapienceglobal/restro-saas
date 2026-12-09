import mongoose from 'mongoose';
import Table from '../models/Table.js';
import Order from '../models/Order.js';
import Restaurant from '../models/Restaurant.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';

const getModels = (req) => ({
  Table: req.getModel?.('Table') || Table,
  Order: req.getModel?.('Order') || Order,
  Restaurant: req.getModel?.('Restaurant') || Restaurant,
});

const DEFAULT_STARTER_TABLES = [
  { tableNumber: 'T1', capacity: 2, floor: 'Main', positionX: 10, positionY: 10, shape: 'square' },
  { tableNumber: 'T2', capacity: 2, floor: 'Main', positionX: 120, positionY: 10, shape: 'round' },
  { tableNumber: 'T3', capacity: 4, floor: 'Main', positionX: 230, positionY: 10, shape: 'square' },
  { tableNumber: 'T4', capacity: 4, floor: 'Main', positionX: 10, positionY: 120, shape: 'rectangle' },
  { tableNumber: 'T5', capacity: 6, floor: 'Patio', positionX: 140, positionY: 120, shape: 'rectangle' },
  { tableNumber: 'T6', capacity: 8, floor: 'Private Dining', positionX: 280, positionY: 120, shape: 'round' },
];

const ensureTableRestaurantAccess = async (user, restaurantId, req) => {
  if (!user) throw new AppError('Not authorized', 401);
  if (user.role === 'admin') return;
  if (user.restaurantId?.toString() === restaurantId?.toString()) return;
  if (user.role === 'merchant' && req) {
    const { Restaurant: RestaurantModel } = getModels(req);
    const owns = await RestaurantModel.exists({ _id: restaurantId, ownerId: user._id });
    if (owns) return;
  }
  throw new AppError('Forbidden: You can only manage tables for your own restaurant', 403);
};

/**
 * @desc    get all tables for a restaurant
 * @route   GET /api/tables/:restaurantId
 * @access  Private (Merchant/Admin/Employee or Customer for reservation floor selection)
 */
export const getTables = asyncHandler(async (req, response) => {
  const { Table: TableModel, Order: OrderModel } = getModels(req);
  const { restaurantId } = req.params;
  const isStaffOrMerchant = ['merchant', 'admin', 'staff', 'manager'].includes(req.user?.role);

  if (isStaffOrMerchant) {
    await ensureTableRestaurantAccess(req.user, restaurantId, req);
    let tables = await TableModel.find({ restaurantId, isActive: true })
      .populate({ path: 'currentOrderId', select: 'orderNumber status subtotal total items', model: OrderModel })
      .sort('tableNumber');

    if (tables.length === 0 && mongoose.Types.ObjectId.isValid(restaurantId)) {
      const anyCount = await TableModel.countDocuments({ restaurantId });
      if (anyCount === 0) {
        await TableModel.insertMany(
          DEFAULT_STARTER_TABLES.map((t) => ({ ...t, restaurantId }))
        ).catch(() => {});
        tables = await TableModel.find({ restaurantId, isActive: true })
          .populate({ path: 'currentOrderId', select: 'orderNumber status subtotal total items', model: OrderModel })
          .sort('tableNumber');
      }
    }
    return res.success(response, { data: tables });
  }

  // Customers viewing tables for reservations never receive other diners' order details
  const tables = await TableModel.find({ restaurantId, isActive: true })
    .select('tableNumber capacity floor positionX positionY shape status isActive restaurantId')
    .sort('tableNumber');
  res.success(response, { data: tables });
});

/**
 * @desc    create a new table
 * @route   POST /api/tables
 * @access  Private (Merchant/Admin)
 */
export const createTable = asyncHandler(async (req, response) => {
  const { Table: TableModel } = getModels(req);
  const { restaurantId, tableNumber, capacity, floor, positionX, positionY, shape } = req.body;
  const targetRestaurantId = restaurantId || req.user?.restaurantId;
  await ensureTableRestaurantAccess(req.user, targetRestaurantId, req);

  const exists = await TableModel.findOne({ restaurantId: targetRestaurantId, tableNumber });
  if (exists) {
    if (!exists.isActive) {
      exists.isActive = true;
      if (capacity) exists.capacity = capacity;
      if (floor) exists.floor = floor;
      if (shape) exists.shape = shape;
      await exists.save();
      return res.created(response, { data: exists });
    }
    throw new AppError('Table number already exists', 400);
  }

  const table = await TableModel.create({
    restaurantId: targetRestaurantId,
    tableNumber,
    capacity,
    floor,
    positionX,
    positionY,
    shape
  });

  res.created(response, { data: table });
});

/**
 * @desc    update a table's details or position
 * @route   PUT /api/tables/:id
 * @access  Private (Merchant/Admin)
 */
export const updateTable = asyncHandler(async (req, response) => {
  const { Table: TableModel } = getModels(req);
  const existing = await TableModel.findById(req.params.id);
  if (!existing) throw new AppError('Table not found', 404);
  await ensureTableRestaurantAccess(req.user, existing.restaurantId, req);

  const updates = { ...req.body };
  delete updates._id;
  delete updates.restaurantId;
  const table = await TableModel.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  res.success(response, { data: table });
});

/**
 * @desc    delete (deactivate) a table
 * @route   DELETE /api/tables/:id
 * @access  Private (Merchant/Admin)
 */
export const deleteTable = asyncHandler(async (req, response) => {
  const { Table: TableModel } = getModels(req);
  const existing = await TableModel.findById(req.params.id);
  if (!existing) throw new AppError('Table not found', 404);
  await ensureTableRestaurantAccess(req.user, existing.restaurantId, req);

  await TableModel.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  res.success(response, { message: 'Table deleted successfully' });
});

export const moveTable = asyncHandler(async (req, response) => {
  const { Table: TableModel } = getModels(req);
  const { sourceTableId, targetTableId } = req.body;

  const sourceTable = await TableModel.findById(sourceTableId);
  const targetTable = await TableModel.findById(targetTableId);

  if (!sourceTable || !targetTable) throw new AppError('Table not found', 404);
  await ensureTableRestaurantAccess(req.user, sourceTable.restaurantId, req);
  await ensureTableRestaurantAccess(req.user, targetTable.restaurantId, req);
  if (sourceTable.restaurantId.toString() !== targetTable.restaurantId.toString()) {
    throw new AppError('Cannot move orders across different restaurants', 400);
  }
  if (sourceTable.status !== 'occupied') throw new AppError('Source table is not occupied', 400);
  if (targetTable.status === 'occupied') throw new AppError('Target table is already occupied', 400);

  // transfer order
  targetTable.currentOrderId = sourceTable.currentOrderId;
  targetTable.status = 'occupied';
  targetTable.occupiedAt = sourceTable.occupiedAt;

  // clear source
  sourceTable.currentOrderId = null;
  sourceTable.status = 'available';
  sourceTable.occupiedAt = null;

  await sourceTable.save();
  await targetTable.save();

  res.success(response, { message: 'Table moved successfully', targetTable });
});

export const mergeTables = asyncHandler(async (req, response) => {
  const { Table: TableModel } = getModels(req);
  const { mainTableId, mergeTableId } = req.body;

  const mainTable = await TableModel.findById(mainTableId);
  const mergeTable = await TableModel.findById(mergeTableId);

  if (!mainTable || !mergeTable) throw new AppError('Table not found', 404);
  await ensureTableRestaurantAccess(req.user, mainTable.restaurantId, req);
  await ensureTableRestaurantAccess(req.user, mergeTable.restaurantId, req);
  if (mainTable.restaurantId.toString() !== mergeTable.restaurantId.toString()) {
    throw new AppError('Cannot merge tables across different restaurants', 400);
  }
  if (mainTable.status !== 'occupied') throw new AppError('Main table must be occupied', 400);

  // actually transferring orders or just marking it as merged
  mergeTable.mergedWith = [...new Set([...(mergeTable.mergedWith || []), mainTable._id])];
  mergeTable.status = 'occupied';

  await mergeTable.save();

  res.success(response, { message: 'Tables merged successfully', mainTable, mergeTable });
});

/**
 * @desc    update table status (e.g., occupied, available, assign order)
 * @route   PUT /api/tables/:id/status
 * @access  Private (Merchant/Employee)
 */
export const updateTableStatus = asyncHandler(async (req, response) => {
  const { Table: TableModel, Order: OrderModel } = getModels(req);
  const existing = await TableModel.findById(req.params.id);
  if (!existing) throw new AppError('Table not found', 404);
  await ensureTableRestaurantAccess(req.user, existing.restaurantId, req);

  const { status, currentOrderId } = req.body;
  const updateData = { status };

  if (status === 'occupied') {
    updateData.occupiedAt = new Date();
    if (currentOrderId) updateData.currentOrderId = currentOrderId;
  } else if (status === 'available') {
    updateData.occupiedAt = null;
    updateData.currentOrderId = null;
  }

  const table = await TableModel.findByIdAndUpdate(req.params.id, updateData, { new: true })
    .populate({ path: 'currentOrderId', select: 'orderNumber status subtotal total items', model: OrderModel });
  if (!table) throw new AppError('Table not found', 404);

  // notify KDS / POS clients about table update
  const io = req.app.get('io');
  if (io) io.to(table.restaurantId.toString()).emit('table_update', table);

  res.success(response, { data: table });
});
