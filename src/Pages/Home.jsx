import React from "react";
import "./Home.css";

function Home ()  {
  return (
    <div className="dashboard-container">
      <h1>Welcome to Hostelase</h1>

      <div className="card-grid">
        <button className="card">Daily Count</button>
        <button className="card">Facilities in hostel</button>
        <button className="card">Hotline Number</button>
        <button className="card">About me</button>
        <button className="card">Student details</button>
        <button className="card">Complain</button>
        <button className="card">Fee Payment</button>
      </div>
      <div className="help-btn">
        Help
      </div>
      </div>

  );
};

export default Home;
