import React from "react";
import Navbar from "../components/Navbar";
import RoleSwitcher from "../components/RoleSwitcher";
import SummaryCards from "../components/Summary";
import ChartSection from "../components/Chart";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="text-center mb-4">Dashboard</h2>

        <RoleSwitcher />
        <SummaryCards />
        <ChartSection />
      </div>
    </>
  );
};

export default Dashboard;