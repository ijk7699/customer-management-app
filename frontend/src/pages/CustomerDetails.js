import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    // Fetching the specific customer by ID from the backend
    api.get(`/customers/${id}`)
      .then((res) => setCustomer(res.data))
      .catch((err) => console.error("Error fetching details:", err));
  }, [id]);

  if (!customer) return <p>Loading customer details...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer Details</h2>
      <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", backgroundColor: "#fff" }}>
        {/* FIX: Use snake_case keys to match your DB schema */}
        <p><strong>First Name:</strong> {customer.first_name}</p>
        <p><strong>Last Name:</strong> {customer.last_name}</p>
        <p><strong>Phone:</strong> {customer.phone}</p>
        <p><strong>City:</strong> {customer.city}</p>
        <p><strong>State:</strong> {customer.state}</p>
        <p><strong>Pincode:</strong> {customer.pincode}</p>
      </div>
      
      <div style={{ marginTop: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Back to List</Link>
      </div>
    </div>
  );
};

export default CustomerDetails;