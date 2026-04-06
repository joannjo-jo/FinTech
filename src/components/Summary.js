import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const SummaryCards = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const expenses = transactions.filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="row">
      <div className="col-md-4"><div className="card p-3"><h5>Balance</h5><h3>₹{balance}</h3></div></div>
      <div className="col-md-4"><div className="card p-3"><h5>Income</h5><h3 className="text-success">₹{income}</h3></div></div>
      <div className="col-md-4"><div className="card p-3"><h5>Expenses</h5><h3 className="text-danger">₹{expenses}</h3></div></div>
    </div>
  );
};

export default SummaryCards;