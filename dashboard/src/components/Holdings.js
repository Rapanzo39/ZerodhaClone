
import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import "./Holdings.css";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.log("JWT token not found. Please login.");
          return;
        }

        const res = await axios.get(
          "http://localhost:3002/allHoldings",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("Holdings fetched:", res.data);
        setAllHoldings(res.data);

      } catch (error) {
        console.error(
          "Error fetching holdings:",
          error.response?.data || error.message
        );
      }
    };

    fetchHoldings();
  }, []);

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => Number(stock.price)),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Calculate totals dynamically
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + Number(stock.avg) * Number(stock.qty),
    0
  );

  const currentValue = allHoldings.reduce(
    (total, stock) => total + Number(stock.price) * Number(stock.qty),
    0
  );

  const totalPnL = currentValue - totalInvestment;

  const pnlPercentage =
    totalInvestment > 0
      ? (totalPnL / totalInvestment) * 100
      : 0;

  const isProfit = totalPnL >= 0;

  return (
    <>
      <h3 className="title">
        Holdings ({allHoldings.length})
      </h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock) => {
              const qty = Number(stock.qty);
              const avg = Number(stock.avg);
              const price = Number(stock.price);

              const curValue = price * qty;
              const pnl = curValue - avg * qty;

              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>
                  <td>{qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>

                  <td className={pnl >= 0 ? "profit" : "loss"}>
                    {pnl.toFixed(2)}
                  </td>

                  <td className={pnl >= 0 ? "profit" : "loss"}>
                    {stock.net}
                  </td>

                  <td className={stock.isLoss ? "loss" : "profit"}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={isProfit ? "profit" : "loss"}>
            {totalPnL.toFixed(2)} ({pnlPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
