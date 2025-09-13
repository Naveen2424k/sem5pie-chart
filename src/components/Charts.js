import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Charts({ beds, removedCount, showOnlyBeds }) {
  const total = beds.reduce((acc, bed) => acc + bed.totalBeds, 0);
  const filled = beds.reduce((acc, bed) => acc + bed.filledBeds, 0);
  const available = total - filled;

  const bedsData = {
    labels: ["Available Beds", "Filled Beds"],
    datasets: [
      {
        data: [available, filled],
        backgroundColor: ["#36A2EB", "#FF6384"],
      },
    ],
  };

  const wardsData = {
    labels: ["Added Wards", "Removed Wards"],
    datasets: [
      {
        data: [beds.length, removedCount],
        backgroundColor: ["#4CAF50", "#FF9800"],
      },
    ],
  };

  return (
    <div className="charts">
      {showOnlyBeds ? (
        <div className="chart">
          <h2>🛏 Bed Availability</h2>
          <Pie data={bedsData} />
        </div>
      ) : (
        <div className="chart">
          <h2>🏥 Ward Status</h2>
          <Pie data={wardsData} />
        </div>
      )}
    </div>
  );
}

export default Charts;
