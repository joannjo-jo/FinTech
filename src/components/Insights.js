import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const totals = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="insights-box">
      <h5>Insights</h5>
      {highest ? <p>Top spending: {highest[0]} (₹{highest[1]})</p> : <p>No data</p>}
    </div>
  );
};

export default Insights;