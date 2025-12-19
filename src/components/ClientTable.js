import React from "react";

export default function ClientTable({ gender }) {
  return (
    <div className="right-panel">
      <h2>{gender ? `Selected Gender: ${gender}` : "Select Gender"}</h2>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>First</th>
            <th>Last</th>
            <th>Phone</th>
            <th>SSN</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="7" className="no-data">
              No data
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
