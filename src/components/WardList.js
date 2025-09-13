import React from "react";

function WardList({ beds, onRemove }) {
  return (
    <div className="wards">
      <h2>📋 Ward List</h2>
      {beds.map((bed) => (
        <div key={bed._id} className="ward-card">
          <h3>{bed.ward}</h3>
          <p>Total Beds: {bed.totalBeds}</p>
          <p>Filled Beds: {bed.filledBeds}</p>
          <button onClick={() => onRemove(bed._id)}>🗑 Remove</button>
        </div>
      ))}
    </div>
  );
}

export default WardList;
