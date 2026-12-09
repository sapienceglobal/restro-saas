import Employee from '../models/Employee.js';
import Restaurant from '../models/Restaurant.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';

const getModels = (req) => ({
  Employee: req.getModel?.('Employee') || Employee,
  Restaurant: req.getModel?.('Restaurant') || Restaurant,
  User: req.getModel?.('User') || User,
});

const verifyRestaurantOwnership = async (RestaurantModel, restaurantId, user) => {
  if (user.role === 'admin') return;
  if (user.restaurantId && user.restaurantId.toString() === restaurantId.toString()) return;
  const owns = await RestaurantModel.exists({ _id: restaurantId, ownerId: user._id });
  if (!owns) throw new AppError('Not authorized for this restaurant', 403);
};

export const getEmployees = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { restaurantId } = req.params;

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, restaurantId, req.user);
  }

  const employees = await Employee.find({ restaurantId, isActive: true })
    .populate('userId', 'name email')
    .sort({ firstName: 1 })
    .lean();

  res.success(response, { data: employees });
});

export const createEmployee = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { restaurantId } = req.params;
  const data = { ...req.body };

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, restaurantId, req.user);
  }

  if (!data.pin) {
    data.pin = Math.floor(1000 + Math.random() * 9000).toString();
  } else if (String(data.pin).length !== 4) {
    throw new AppError('PIN must be exactly 4 digits', 400);
  }

  const existingPin = await Employee.findOne({ restaurantId, pin: data.pin, isActive: true });
  if (existingPin) {
    throw new AppError('This PIN is already in use by another employee', 400);
  }

  const employee = await Employee.create({ ...data, restaurantId });
  res.created(response, { data: employee, message: 'Employee created' });
});

export const updateEmployee = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { employeeId } = req.params;
  const data = req.body;

  const emp = await Employee.findById(employeeId);
  if (!emp) throw new AppError('Employee not found', 404);

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, emp.restaurantId, req.user);
  }

  if (data.pin) {
    if (String(data.pin).length !== 4) throw new AppError('PIN must be exactly 4 digits', 400);
    const existingPin = await Employee.findOne({
      restaurantId: emp.restaurantId,
      pin: data.pin,
      isActive: true,
      _id: { $ne: employeeId }
    });
    if (existingPin) throw new AppError('This PIN is already in use by another employee', 400);
  }

  const updated = await Employee.findByIdAndUpdate(employeeId, data, { new: true, runValidators: true });
  res.success(response, { data: updated });
});

export const updateSchedule = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { employeeId } = req.params;
  const { schedule } = req.body;

  const emp = await Employee.findById(employeeId);
  if (!emp) throw new AppError('Employee not found', 404);

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, emp.restaurantId, req.user);
  }

  emp.schedule = schedule;
  await emp.save();

  res.success(response, { data: emp });
});

export const removeEmployee = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { employeeId } = req.params;

  const emp = await Employee.findById(employeeId);
  if (!emp) throw new AppError('Employee not found', 404);

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, emp.restaurantId, req.user);
  }

  emp.isActive = false;
  emp.terminationDate = new Date();
  await emp.save();

  res.success(response, { message: 'Employee terminated/removed' });
});

const findEmployeeByPin = async (EmployeeModel, restaurantId, pin) => {
  if (!restaurantId || !pin) {
    throw new AppError('PIN and Restaurant ID are required', 400);
  }

  const employee = await EmployeeModel.findOne({ restaurantId, isActive: true, pin });
  if (!employee) {
    throw new AppError('Invalid PIN', 401);
  }

  if (employee.pinLockedUntil && employee.pinLockedUntil > new Date()) {
    const minsLeft = Math.ceil((employee.pinLockedUntil - Date.now()) / 60000);
    throw new AppError(`PIN locked due to too many wrong attempts. Try again in ${minsLeft} minute(s).`, 429);
  }

  if (employee.pinFailedAttempts > 0 || employee.pinLockedUntil) {
    employee.pinFailedAttempts = 0;
    employee.pinLockedUntil = null;
    await employee.save();
  }

  return employee;
};

export const clockInWithPin = asyncHandler(async (req, response) => {
  const { Employee } = getModels(req);
  const { pin, restaurantId } = req.body;

  const employee = await findEmployeeByPin(Employee, restaurantId, pin);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeAttendanceIdx = employee.attendance.findIndex(a =>
    a.date >= today && a.clockIn && !a.clockOut
  );

  if (activeAttendanceIdx !== -1) {
    throw new AppError('Employee is already clocked in', 400);
  }

  employee.attendance.push({
    date: new Date(),
    clockIn: new Date(),
    status: 'present'
  });

  await employee.save();
  res.success(response, {
    data: employee,
    message: `Welcome ${employee.firstName}, you are clocked in.`
  });
});

export const clockOutWithPin = asyncHandler(async (req, response) => {
  const { Employee } = getModels(req);
  const { pin, restaurantId } = req.body;

  const employee = await findEmployeeByPin(Employee, restaurantId, pin);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeAttendanceIdx = employee.attendance.findIndex(a =>
    a.date >= today && a.clockIn && !a.clockOut
  );

  if (activeAttendanceIdx === -1) {
    throw new AppError('Employee is not currently clocked in', 400);
  }

  const attendance = employee.attendance[activeAttendanceIdx];
  attendance.clockOut = new Date();

  const ms = attendance.clockOut.getTime() - attendance.clockIn.getTime();
  attendance.hoursWorked = Number((ms / (1000 * 60 * 60)).toFixed(2));

  await employee.save();
  res.success(response, {
    data: employee,
    message: `Goodbye ${employee.firstName}, you are clocked out. Hours worked: ${attendance.hoursWorked}`
  });
});

export const verifyPin = asyncHandler(async (req, response) => {
  const { Employee } = getModels(req);
  const { pin, restaurantId } = req.body;
  const employee = await findEmployeeByPin(Employee, restaurantId, pin);
  res.success(response, { data: employee });
});

export const getPayrollReport = asyncHandler(async (req, response) => {
  const { Employee, Restaurant } = getModels(req);
  const { restaurantId } = req.params;

  if (req.user.role === 'merchant') {
    await verifyRestaurantOwnership(Restaurant, restaurantId, req.user);
  }

  const employees = await Employee.find({ restaurantId, isActive: true });

  const payroll = employees.map(emp => {
    const totalHours = emp.attendance.reduce((sum, record) => sum + (record.hoursWorked || 0), 0);
    const amountOwed = emp.payType === 'salary'
      ? emp.salary
      : totalHours * (emp.hourlyRate || 0);

    return {
      employeeId: emp._id,
      firstName: emp.firstName,
      lastName: emp.lastName,
      role: emp.role,
      payType: emp.payType,
      hourlyRate: emp.hourlyRate,
      salary: emp.salary,
      totalHours: Number(totalHours.toFixed(2)),
      amountOwed: Number(amountOwed.toFixed(2))
    };
  });

  res.success(response, { data: payroll });
});
