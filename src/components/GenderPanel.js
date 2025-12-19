import React from "react";

export default function GenderPanel({ selectedGender, setGender }) {
  return (
    <div className="left-panel">
      <h3>Gender & Age Groups</h3>

      <div
        className={`gender-card ${selectedGender === "Male" ? "active" : ""}`}
        onClick={() => setGender("Male")}
      >
        <span>Male</span>
        <span className="count">7</span>
      </div>

      <div
        className={`gender-card ${selectedGender === "Female" ? "active" : ""}`}
        onClick={() => setGender("Female")}
      >
        <span>Female</span>
        <span className="count">7</span>
      </div>

      <button className="add-btn">+ Add Client</button>
    </div>
  );
}
