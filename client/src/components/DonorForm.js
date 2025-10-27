import React, { useState } from "react";
import axios from "axios";

export default function DonorForm({ setDonors }) {
  const [name, setName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/donors", { name, bloodGroup, city });
      setDonors((prev) => [...prev, res.data.donor]);
      setName("");
      setBloodGroup("");
      setCity("");
    } catch (error) {
      alert("Error adding donor");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Register New Donor</h3>
      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="text" placeholder="Blood Group" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required />
      <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
      <button type="submit">Add Donor</button>
    </form>
  );
}
