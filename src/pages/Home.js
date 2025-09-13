import React, { useEffect, useState } from "react";
import axios from "axios";
import WardForm from "../components/WardForm";
import WardList from "../components/WardList";
import Charts from "../components/Charts";

function Home() {
  const [beds, setBeds] = useState([]);
  const [removedCount, setRemovedCount] = useState(0);
  const [showWards, setShowWards] = useState(false);

  useEffect(() => {
    fetchBeds();
  }, []);

  const fetchBeds = async () => {
    const res = await axios.get("http://localhost:5000/api/beds");
    setBeds(res.data);
  };

  const addWard = async (wardData) => {
    await axios.post("http://localhost:5000/api/beds", wardData);
    fetchBeds();
  };

  const removeWard = async (id) => {
    await axios.delete(`http://localhost:5000/api/beds/${id}`);
    setRemovedCount(removedCount + 1);
    fetchBeds();
  };

  return (
    <div className="container">
      <h1>🏥 Hospital Management Dashboard</h1>

      {/* Toggle */}
      <button className="view-link" onClick={() => setShowWards(!showWards)}>
        {showWards ? "⬅ Hide Wards" : "📋 View Wards & Ward Status"}
      </button>
    <br></br>
    <br></br>
    <br></br>
    <br></br>
      {/* Form always visible */}
      <WardForm onAddWard={addWard} />

      {/* Always show Bed Availability */}
      <Charts beds={beds} removedCount={removedCount} showOnlyBeds />

      {/* Show Ward List + Ward Status after click */}
      {showWards && (
        <>
          <Charts beds={beds} removedCount={removedCount} />
          <WardList beds={beds} onRemove={removeWard} />
        </>
      )}
    </div>
  );
}

export default Home;
