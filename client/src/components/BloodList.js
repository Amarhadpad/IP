import React from "react";

export default function BloodList({ donors }) {
  return (
    <div className="list">
      <h3>Available Donors</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {donors.map((d, index) => (
            <tr key={index}>
              <td>{d.name}</td>
              <td>{d.bloodGroup}</td>
              <td>{d.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
