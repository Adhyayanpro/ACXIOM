import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Transaction from '../models/Transaction.js';

export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId })
      .populate('items.productId')
      .sort({ createdAt: -1 });
    
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'items.vendorId': req.user.userId })
      .populate('items.productId')
      .sort({ createdAt: -1 });
    
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { shippingInfo, paymentMethod } = req.body;

    if (!shippingInfo || !paymentMethod) {
      return res.status(400).json({ message: 'Shipping info and payment method required' });
    }

    const cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalAmount = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = new Order({
      userId: req.user.userId,
      items: cart.items,
      totalAmount,
      shippingInfo,
      paymentMethod,
    });

    await order.save();

    // Create transaction record
    const vendors = [...new Set(cart.items.map((item) => item.vendorId.toString()))];
    for (const vendorId of vendors) {
      const vendorTotal = cart.items
        .filter((item) => item.vendorId.toString() === vendorId)
        .reduce((sum, item) => sum + item.price * item.quantity, 0);

      const transaction = new Transaction({
        orderId: order._id,
        userId: req.user.userId,
        vendorId,
        amount: vendorTotal,
        paymentMethod,
      });
      await transaction.save();
    }

    // Clear cart
    await Cart.updateOne({ userId: req.user.userId }, { items: [] });

    res.status(201).json({
      message: 'Order created successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled', paymentStatus: 'refunded' },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Update transaction status
    await Transaction.updateMany(
      { orderId: order._id },
      { paymentStatus: 'refunded' }
    );

    res.json({
      message: 'Order cancelled successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['placed', 'processing', 'shipped', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      message: 'Order status updated',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
