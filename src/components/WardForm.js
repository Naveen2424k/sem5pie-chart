import React, { useState } from "react";

function WardForm({ onAddWard }) {
  const [ward, setWard] = useState("");
  const [totalBeds, setTotalBeds] = useState("");
  const [filledBeds, setFilledBeds] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddWard({
      ward,
      totalBeds: Number(totalBeds),
      filledBeds: Number(filledBeds),
    });
    setWard("");
    setTotalBeds("");
    setFilledBeds("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Ward Name"
        value={ward}
        onChange={(e) => setWard(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Total Beds"
        value={totalBeds}
        onChange={(e) => setTotalBeds(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Filled Beds"
        value={filledBeds}
        onChange={(e) => setFilledBeds(e.target.value)}
        required
      />
      <button type="submit">➕ Add Ward</button>
    </form>
  );
}

export default WardForm;
