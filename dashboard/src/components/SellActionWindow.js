
import React, { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const API_URL = "http://localhost:3002";

const SellActionWindow = ({ stock }) => {
  const generalContext = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const stockPrice = Number(stock?.price) || 0;
  const quantity = Number(stockQuantity);
  const totalAmount = quantity * stockPrice;

  const handleSellClick = async () => {
    if (!stock) {
      toast.error("Stock information is missing");
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }

    if (stockPrice <= 0) {
      toast.error("Invalid stock price");
      return;
    }

    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        toast.error("Please login first");
        return;
      }

      await axios.post(`${API_URL}/newOrder`, {
        userId: user._id || user.id,
        name: stock.name,
        qty: quantity,
        price: stockPrice,
        mode: "SELL",
      });

      toast.success(`Sold ${quantity} shares of ${stock.name}`);

      generalContext.closeSellWindow();

      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (err) {
      console.error("Sell order error:", err);

      toast.error(
        err.response?.data?.message || "Order failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" id="sell-window">
      <div className="regular-order">
        <h3>Sell {stock?.name}</h3>

        <p>Current Price: ₹{stockPrice}</p>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>

            <input
              type="number"
              min="1"
              step="1"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>

            <input
              type="number"
              value={stockPrice}
              disabled
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Value ₹{totalAmount.toFixed(2)}</span>

        <div>
          <button
            className="btn btn-red"
            onClick={handleSellClick}
            disabled={loading}
          >
            {loading ? "Selling..." : "Sell"}
          </button>

          <button
            className="btn btn-grey"
            onClick={() => generalContext.closeSellWindow()}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
