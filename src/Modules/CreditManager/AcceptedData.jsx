import React, { useState, useEffect } from "react";
import axios from "axios";

const AcceptedDataTable = ({ status = "Accepted" }) => {
  const [acceptedCustomers, setAcceptedCustomers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchAcceptedData();
  }, [status]);

  const fetchAcceptedData = async () => {
    try {
      const response = await axios.get(`http://localhost:8084/AcceptedData/${status}`);
      console.log("Accepted Customers:", response.data);
      if (response.status === 200 && response.data.length > 0) {
        setAcceptedCustomers(response.data);
        setMessage("");
      } else {
        setAcceptedCustomers([]);
        setMessage("⚠️ No accepted customers found.");
      }
    } catch (error) {
      console.error("Error fetching accepted data:", error);
      setAcceptedCustomers([]);
      setMessage("❌ Error fetching accepted data.");
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleDateString("en-IN", {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", color: "black" }}>
        📋 {status} Customer Details
      </h2>

      {message && (
        <p style={{ color: message.includes("Error") ? "red" : "orange", fontWeight: "bold" }}>
          {message}
        </p>
      )}

      {acceptedCustomers.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
            textAlign: "center",
            border: "2px solid black",
            backgroundColor: "transparent"
          }}
        >
          <thead style={{ backgroundColor: "black", color: "white" }}>
            <tr>
              <th style={headerCellStyle}>Customer ID</th>
              <th style={headerCellStyle}>Customer Name</th>
              <th style={headerCellStyle}>Loan Amount</th>
              <th style={headerCellStyle}>Tenure</th>
              <th style={headerCellStyle}>Sanction Date</th>
              <th style={headerCellStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {acceptedCustomers.map((customer, index) => (
              <tr key={customer.customerID || index}>
                <td style={cellStyle}>{customer.customerID || "N/A"}</td>
                <td style={cellStyle}>{customer.customerName || "N/A"}</td>
                <td style={cellStyle}>₹ {customer.sanctionLetter?.loanRequired || "N/A"}</td>
                <td style={cellStyle}>{customer.sanctionLetter?.loanTenureInMonths || "N/A"} months</td>
                <td style={cellStyle}>{formatDate(customer.sanctionLetter?.sanctionDate)}</td>
                <td style={cellStyle}>{customer.sanctionLetter?.status || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// Header cell style
const headerCellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  color: "white",
  backgroundColor: "black",
};

// Table cell style
const cellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  color: "black",
  backgroundColor: "transparent",
};

export default AcceptedDataTable;
