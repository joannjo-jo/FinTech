import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="nav-content">
        <h4 className="logo">FinTrack</h4>

        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/transactions">Transactions</Link>
          <Link to="/insights">Insights</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;