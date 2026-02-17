import Transaction from '../models/Transaction.js';

export const getAllTransactions = async (req, res) => {
  try {
    const { status, vendorId } = req.query;
    const filter = {};

    if (status) {
      filter.paymentStatus = status;
    }

    if (vendorId) {
      filter.vendorId = vendorId;
    }

    const transactions = await Transaction.find(filter)
      .populate('orderId', 'items totalAmount')
      .populate('userId', 'name email')
      .populate('vendorId', 'name email')
      .sort({ createdAt: -1 });

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVendorTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ vendorId: req.user.userId })
      .populate('orderId', 'items totalAmount shippingInfo')
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });

    const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
    const completedAmount = transactions
      .filter((t) => t.paymentStatus === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      transactions,
      summary: {
        total: transactions.length,
        totalAmount,
        completed: transactions.filter((t) => t.paymentStatus === 'completed').length,
        completedAmount,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTransactionStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    if (!['pending', 'completed', 'failed', 'refunded'].includes(paymentStatus)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({
      message: 'Transaction status updated',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTransactionStats = async (req, res) => {
  try {
    const totalTransactions = await Transaction.countDocuments();
    
    const stats = await Transaction.aggregate([
      {
        $group: {
          _id: '$paymentStatus',
          total: { $sum: 1 },
          amount: { $sum: '$amount' },
        },
      },
    ]);

    const totalAmount = stats.reduce((sum, s) => sum + s.amount, 0);

    res.json({
      totalTransactions,
      totalAmount,
      byStatus: stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
