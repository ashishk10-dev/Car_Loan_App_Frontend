import React, { useEffect, useState } from "react";
import axios from "axios";

const GeneratePdf = () => {
  const [customers, setCustomers] = useState([]);
  const [selectedSanctionData, setSelectedSanctionData] = useState(null);
  const [message, setMessage] = useState("");

  const fetchVerifiedCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:8084/getVerifiedCustomersAPI");
      setCustomers(res.data || []);
    } catch (error) {
      console.error("Error fetching verified customers:", error);
      setMessage("❌ Failed to fetch verified customers.");
    }
  };

  useEffect(() => {
    fetchVerifiedCustomers();
  }, []);

  const handleGeneratePdf = async (customerID) => {
    try {
      const sanctionRequest = {
        loanRequired: 1000000 // Default loan amount
      };

      const res = await axios.put(
        `http://localhost:8084/generatePdf/${customerID}`,
        sanctionRequest
      );

      if (res.data) {
        setSelectedSanctionData(res.data);
        setMessage("✅ Sanction Letter PDF generated successfully!");
      } else {
        setMessage("⚠️ No data returned from the server.");
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
      setMessage("❌ Failed to generate PDF.");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", color: "black" }}>
        📄 Generate Sanction Letters
      </h2>

      {message && (
        <p style={{ color: "white", fontWeight: "bold", marginBottom: "10px" }}>{message}</p>
      )}

      {customers.length > 0 ? (
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "2px solid black",
          backgroundColor: "transparent",
        }}>
          <thead style={{ backgroundColor: "black", color: "white" }}>
            <tr>
              <th style={headerCellStyle}>Customer ID</th>
              <th style={headerCellStyle}>Name</th>
              <th style={headerCellStyle}>Email</th>
              <th style={headerCellStyle}>Loan Status</th>
              <th style={headerCellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr key={index}>
                <td style={cellStyle}>{customer.customerID}</td>
                <td style={cellStyle}>{customer.customerName}</td>
                <td style={cellStyle}>{customer.customerEmail}</td>
                <td style={cellStyle}>
                  {customer.customerLoanApplication?.loanStatus || "N/A"}
                </td>
                <td style={cellStyle}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleGeneratePdf(customer.customerID)}
                  >
                    Generate PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "white" }}>No verified customers found.</p>
      )}

      {selectedSanctionData?.sanctionLetter && (
        <div style={{ marginTop: "30px" }}>
          <h4
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: "15px",
              color: "white",
            }}
          >
            📋 Sanction Letter Details
          </h4>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "2px solid black",
              backgroundColor: "transparent",
              textAlign: "center",
            }}
          >
            <thead style={{ backgroundColor: "black", color: "white" }}>
              <tr>
                <th style={headerCellStyle}>Applicant Name</th>
                <th style={headerCellStyle}>Contact</th>
                <th style={headerCellStyle}>Email</th>
                <th style={headerCellStyle}>Loan Amount</th>
                <th style={headerCellStyle}>Interest Rate</th>
                <th style={headerCellStyle}>Tenure</th>
                <th style={headerCellStyle}>Monthly EMI</th>
                <th style={headerCellStyle}>Status</th>
                <th style={headerCellStyle}>Sanction Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cellStyle}>{selectedSanctionData.sanctionLetter.applicantName}</td>
                <td style={cellStyle}>{selectedSanctionData.sanctionLetter.contactDetails}</td>
                <td style={cellStyle}>{selectedSanctionData.customerEmail}</td>
                <td style={cellStyle}>₹{selectedSanctionData.sanctionLetter.loanAmountSanctioned}</td>
                <td style={cellStyle}>{selectedSanctionData.sanctionLetter.rateOfInterest}%</td>
                <td style={cellStyle}>{selectedSanctionData.sanctionLetter.loanTenureInMonths} months</td>
                <td style={cellStyle}>₹{Math.round(selectedSanctionData.sanctionLetter.monthlyEmiAmount)}</td>
                <td style={cellStyle}>{selectedSanctionData.sanctionLetter.status}</td>
                <td style={cellStyle}>
                  {new Date(selectedSanctionData.sanctionLetter.sanctionDate).toLocaleDateString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Header cell styling
const headerCellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  backgroundColor: "black",
  color: "white",
};

// Cell styling
const cellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  color: "black",
  backgroundColor: "transparent",
};

export default GeneratePdf;
