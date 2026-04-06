import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TransactionList = () => {
  const { transactions, filter, setFilter, role } = useContext(AppContext);

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <input
        className="form-control mb-3"
        placeholder="Search..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Date</th><th>Category</th><th>Amount</th><th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map(t => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>
              <td>{t.type}</td>
              {role === "admin" && <td><button className="btn btn-primary btn-sm">Edit</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default TransactionList;