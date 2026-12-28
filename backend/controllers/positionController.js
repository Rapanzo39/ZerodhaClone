const { PositionsModel } = require("../model/PositionsModel");

// GET POSITIONS

exports.getPositions = async (req, res) => {
  try {
    const positions = await PositionsModel.find({
      userId: req.params.userId,
    });

    const updatedPositions = positions.map((stock) => {
      const price = Number(stock.price);
      const qty = Number(stock.qty);
      const avg = Number(stock.avg);

      const pnl = price * qty - avg * qty;

      const changePercent = avg > 0 ? ((price - avg) / avg) * 100 : 0;

      return {
        ...stock._doc,

        price,

        pnl: pnl,

        day: changePercent.toFixed(2) + "%",

        net: changePercent.toFixed(2) + "%",
      };
    });

    res.json(updatedPositions);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error fetching positions",
    });
  }
};
