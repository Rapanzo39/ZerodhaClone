
const { HoldingsModel } = require("../model/HoldingsModel");

// Get Holdings of Logged-in User
exports.getHoldings = async (req, res) => {
  try {
    const userId = req.user.id;

    const holdings = await HoldingsModel.find({ userId });

    const updatedHoldings = holdings.map((stock) => {
      const price = Number(stock.price);
      const qty = Number(stock.qty);
      const avg = Number(stock.avg);

      return {
        ...stock._doc,
        price,
        currentValue: price * qty,
        pnl: price * qty - avg * qty,
      };
    });

    return res.json(updatedHoldings);

  } catch (err) {
    console.error("Error fetching holdings:", err);

    return res.status(500).json({
      message: "Error fetching holdings",
    });
  }
};
