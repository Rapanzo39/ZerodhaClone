const { UserModel } = require("../model/UserModel");
const { HoldingsModel } = require("../model/HoldingsModel");

// ================= SUMMARY =================

exports.getSummary = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const holdings = await HoldingsModel.find({
      userId: req.params.userId,
    });

    let investment = 0;
    let currentValue = 0;

    for (const stock of holdings) {
      investment += Number(stock.avg) * Number(stock.qty);

      currentValue += Number(stock.price) * Number(stock.qty);
    }

    const pnl = currentValue - investment;

    const pnlPercent =
      investment > 0 ? (pnl / investment) * 100 : 0;

    return res.json({
      fullname: user.fullname || "",
      availableMargin: user.availableMargin || 0,
      usedMargin: user.usedMargin || 0,
      holdingsCount: holdings.length,
      investment,
      currentValue,
      pnl,
      pnlPercent,
    });
  } catch (err) {
    console.log("SUMMARY ERROR:", err);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};