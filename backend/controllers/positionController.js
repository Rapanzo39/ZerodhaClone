
const { PositionsModel } = require("../model/PositionsModel");

// GET POSITIONS OF LOGGED-IN USER
exports.getPositions = async (req, res) => {
  try {
    const userId = req.user.id;

    const positions = await PositionsModel.find({ userId });

    const updatedPositions = positions.map((stock) => {
      const price = Number(stock.price);
      const qty = Number(stock.qty);
      const avg = Number(stock.avg);

      const pnl = price * qty - avg * qty;

      const changePercent =
        avg > 0 ? ((price - avg) / avg) * 100 : 0;

      return {
        ...stock._doc,
        price,
        pnl,
        day: changePercent.toFixed(2) + "%",
        net: changePercent.toFixed(2) + "%",
      };
    });

    return res.json(updatedPositions);

  } catch (err) {
    console.error("Error fetching positions:", err);

    return res.status(500).json({
      message: "Error fetching positions",
    });
  }
};
