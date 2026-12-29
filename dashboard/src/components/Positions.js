
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Positions.css";

const Positions = () => {
  const [AllPositions, setAllPositions] = useState([]);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.log("Please login first. JWT token not found.");
          return;
        }

        const res = await axios.get(
          "http://localhost:3002/allPositions",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("Positions fetched:", res.data);
        setAllPositions(res.data);

      } catch (error) {
        console.error(
          "Error fetching positions:",
          error.response?.data || error.message
        );
      }
    };

    fetchPositions();
  }, []);

  return (
    <>
      <h3 className="title">
        Positions ({AllPositions.length})
      </h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {AllPositions.map((stock, index) => {
              const curValue = Number(stock.price) * Number(stock.qty);
              const avg = Number(stock.avg);

              const pnl = curValue - avg * Number(stock.qty);
              const isProfit = pnl >= 0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{Number(stock.price).toFixed(2)}</td>
                  <td className={profClass}>
                    {pnl.toFixed(2)}
                  </td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
