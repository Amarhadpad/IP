import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import DonorForm from "./components/DonorForm";
import BloodList from "./components/BloodList";
import RequestForm from "./components/RequestForm";
import "./App.css";

axios.defaults.baseURL = "http://localhost:5000/api"; // backend API base (if connected)

function App() {
  const [donors, setDonors] = useState([]);
  useEffect(() => {
  axios.get("/donors").then(res => setDonors(res.data));
}, []);


  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <h2>Blood Bank Management System</h2>
        <DonorForm setDonors={setDonors} />
        <BloodList donors={donors} />
        <RequestForm />
      </div>
    </div>
  );
}

export default App;
