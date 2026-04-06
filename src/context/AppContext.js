import React, { createContext, useState } from "react";
import { transactionsData } from "../data/mockdata";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(transactionsData);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("");

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        filter,
        setFilter
      }}
    >
      {children}
    </AppContext.Provider>
  );
};