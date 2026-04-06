import React from "react";
import Navbar from "../components/Navbar";
import TransactionList from "../components/Transactions";

const TransactionsPage = () => {
  return (
    <>
    <Navbar />
    <div className="container mt-4">
      
      <h2 className="text-center mb-4">Transactions</h2>

      <TransactionList />
    </div>
    </>
    
  );
};

export default TransactionsPage;