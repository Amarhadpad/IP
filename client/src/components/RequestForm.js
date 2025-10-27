import React, { useState } from "react";
import axios from "axios";

export default function RequestForm() {
  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [hospital, setHospital] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/requests", { patientName, bloodGroup, hospital });
      alert("Request submitted successfully");
      setPatientName("");
      setBloodGroup("");
      setHospital("");
    } catch (error) {
      alert("Error submitting request");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Request for Blood</h3>
      <input type="text" placeholder="Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} required />
      <input type="text" placeholder="Required Blood Group" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required />
      <input type="text" placeholder="Hospital Name" value={hospital} onChange={(e) => setHospital(e.target.value)} required />
      <button type="submit">Submit Request</button>
    </form>
  );
}
