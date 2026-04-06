import React from "react";
import Navbar from "../components/Navbar";
import Insights from "../components/Insights";

const InsightsPage = () => {
  return (
    <>
     <Navbar />
    <div className="container mt-4">
     
      <h2 className="text-center mb-4">Insights</h2>

      <Insights />
    </div>
    </>
    
  );
};

export default InsightsPage;