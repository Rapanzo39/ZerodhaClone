const { HoldingsModel } = require("../model/HoldingsModel");


// Get All Holdings

exports.getHoldings = async (req, res) => {

  try {


    const holdings = await HoldingsModel.find({
      userId: req.params.userId,
    });



    const updatedHoldings = holdings.map((stock) => {
      const price = Number(stock.price);
      const qty = Number(stock.qty);
      const avg = Number(stock.avg);

      return {
        ...stock._doc,
        price,
        currentValue: price * qty,
        pnl: (price * qty) - (avg * qty),
      };
    });



    res.json(updatedHoldings);



  } catch(err){


    console.log(err);


    res.status(500).json({

      message:"Error fetching holdings"

    });


  }

};