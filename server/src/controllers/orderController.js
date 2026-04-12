import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const addDecimals = (num) => Number((Math.round(num * 100) / 100).toFixed(2));

export const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;

  if (!orderItems?.length) {
    res.status(400);
    throw new Error('No order items');
  }

  const productIds = orderItems.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const normalizedItems = orderItems.map((item) => {
    const product = products.find((p) => p._id.toString() === item.product);
    if (!product) throw new Error(`Product not found: ${item.product}`);
    if (product.countInStock < item.qty) throw new Error(`${product.name} is out of stock`);
    return {
      name: product.name,
      qty: Number(item.qty),
      image: product.image,
      price: product.price,
      product: product._id
    };
  });

  const itemsPrice = addDecimals(normalizedItems.reduce((acc, item) => acc + item.price * item.qty, 0));
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = addDecimals(itemsPrice * 0.08);
  const totalPrice = addDecimals(itemsPrice + shippingPrice + taxPrice);

  const order = await Order.create({
    user: req.user._id,
    orderItems: normalizedItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice
  });

  res.status(201).json(order);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json(order);
});

export const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(403);
    throw new Error('Not authorized to update this order');
  }

  const wasPaid = order.isPaid;
  order.isPaid = true;
  order.paidAt = Date.now();
  order.paymentResult = {
    id: req.body.id || `manual-${order._id}`,
    status: req.body.status || 'completed',
    updateTime: req.body.updateTime || new Date().toISOString(),
    emailAddress: req.body.emailAddress || req.user.email
  };

  if (!wasPaid) {
    for (const item of order.orderItems) {
      await Product.updateOne({ _id: item.product }, { $inc: { countInStock: -item.qty } });
    }
  }

  res.json(await order.save());
});

export const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.isDelivered = true;
  order.deliveredAt = Date.now();
  res.json(await order.save());
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name email').sort({ createdAt: -1 });
  res.json(orders);
});
