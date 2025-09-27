// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const SendSanctionLetterMail = () => {
//   const [sanctionLetters, setSanctionLetters] = useState([]);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     fetchSanctionData();
//   }, []);

//   const fetchSanctionData = async () => {
//     try {
//       const res = await axios.get("http://localhost:8084/getVerifiedCustomersAPI");
//       if (res.data && res.data.length > 0) {
//         setSanctionLetters(res.data);
//         setMessage("");
//       } else {
//         setMessage("⚠️ No sanction letters found.");
//       }
//     } catch (err) {
//       console.error("Error fetching sanction data", err);
//       setMessage("❌ Failed to load data");
//     }
//   };

//   const handleSendMail = async (customerID) => {
//     try {
//       const res = await axios.get(`http://localhost:8084/sendSanctionLetterMail/${customerID}`);
//       if (res.data) {
//         setMessage(`✅ Mail sent to Customer ID ${customerID}`);
//         fetchSanctionData();
//       } else {
//         setMessage(`❌ Mail sending failed for Customer ID ${customerID}`);
//       }
//     } catch (err) {
//       console.error("Error sending mail", err);
//       setMessage("❌ Failed to send mail.");
//     }
//   };

//   const handleAcceptStatus = async (customerID) => {
//     try {
//       const payload = {
//         sanctionLetter: {
//           status: "Accepted"
//         }
//       };
//       const res = await axios.put(`http://localhost:8084/updateSanctionstatus/${customerID}`, payload);
//       if (res.status === 200) {
//         setMessage(`✅ Status updated to Accepted for Customer ID ${customerID}`);
//         fetchSanctionData();
//       } else {
//         setMessage(`❌ Failed to update status for Customer ID ${customerID}`);
//       }
//     } catch (error) {
//       console.error("Error updating status:", error);
//       setMessage("❌ Error updating status");
//     }
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//       <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", color: "black" }}>
//         📋 All Sanction Letters
//       </h2>

//       {message && (
//         <p style={{ fontWeight: "bold", marginBottom: "10px", color: message.startsWith("✅") ? "lightgreen" : "red" }}>
//           {message}
//         </p>
//       )}

//       <table style={{
//         width: "100%",
//         borderCollapse: "collapse",
//         border: "2px solid black",
//         backgroundColor: "transparent",
//         textAlign: "center"
//       }}>
//         <thead style={{ backgroundColor: "black", color: "white" }}>
//           <tr>
//             <th style={headerCellStyle}>Customer ID</th>
//             <th style={headerCellStyle}>Applicant Name</th>
//             <th style={headerCellStyle}>Contact</th>
//             <th style={headerCellStyle}>Email</th>
//             <th style={headerCellStyle}>Loan Amount</th>
//             <th style={headerCellStyle}>Interest Rate</th>
//             <th style={headerCellStyle}>Tenure</th>
//             <th style={headerCellStyle}>Monthly EMI</th>
//             <th style={headerCellStyle}>Status</th>
//             <th style={headerCellStyle}>Sanction Date</th>
//             <th style={headerCellStyle}>📧 Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sanctionLetters.map((item, index) => (
//             <tr key={index}>
//               <td style={cellStyle}>{item.customerID}</td>
//               <td style={cellStyle}>{item.sanctionLetter?.applicantName}</td>
//               <td style={cellStyle}>{item.sanctionLetter?.contactDetails}</td>
//               <td style={cellStyle}>{item.customerEmail}</td>
//               <td style={cellStyle}>₹ {item.sanctionLetter?.loanAmountSanctioned}</td>
//               <td style={cellStyle}>{item.sanctionLetter?.rateOfInterest} %</td>
//               <td style={cellStyle}>{item.sanctionLetter?.loanTenureInMonths} months</td>
//               <td style={cellStyle}>₹ {Math.round(item.sanctionLetter?.monthlyEmiAmount)}</td>
//               <td style={cellStyle}>{item.sanctionLetter?.status}</td>
//               <td style={cellStyle}>{new Date(item.sanctionLetter?.sanctionDate).toLocaleDateString()}</td>
//               <td style={cellStyle}>
//                 <button
//                   className="btn btn-primary btn-sm me-2"
//                   onClick={() => handleSendMail(item.customerID)}
//                 >
//                   Send Mail
//                 </button>
//                 {item.sanctionLetter?.status !== "Accepted" && (
//                   <button
//                     className="btn btn-success btn-sm"
//                     onClick={() => handleAcceptStatus(item.customerID)}
//                   >
//                     Accept
//                   </button>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// // Header styling
// const headerCellStyle = {
//   border: "1px solid black",
//   padding: "8px",
//   textAlign: "center",
//   color: "white",
//   backgroundColor: "black"
// };

// // Body cell styling
// const cellStyle = {
//   border: "1px solid black",
//   padding: "8px",
//   textAlign: "center",
//   color: "black",
//   backgroundColor: "transparent"
// };

// export default SendSanctionLetterMail;

// 1. ///////////////////////////////////////////////////////////////////////////////

import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./TableStyles.css"; // 👈 custom CSS for sticky header & column

const SendSanctionLetterMail = () => {
  const [sanctionLetters, setSanctionLetters] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // 👈 pagination size

  useEffect(() => {
    fetchSanctionData();
  }, []);

  const fetchSanctionData = async () => {
    try {
      const res = await axios.get("http://localhost:8084/getVerifiedCustomersAPI");
      if (res.data && res.data.length > 0) {
        setSanctionLetters(res.data);
        setMessage("");
      } else {
        setMessage("⚠️ No sanction letters found.");
      }
    } catch (err) {
      console.error("Error fetching sanction data", err);
      setMessage("❌ Failed to load data");
    }
  };

  const handleSendMail = async (customerID) => {
    try {
      const res = await axios.get(`http://localhost:8084/sendSanctionLetterMail/${customerID}`);
      if (res.data) {
        setMessage(`✅ Mail sent to Customer ID ${customerID}`);
        fetchSanctionData();
      } else {
        setMessage(`❌ Mail sending failed for Customer ID ${customerID}`);
      }
    } catch (err) {
      console.error("Error sending mail", err);
      setMessage("❌ Failed to send mail.");
    }
  };

  const handleAcceptStatus = async (customerID) => {
    try {
      const payload = { sanctionLetter: { status: "Accepted" } };
      const res = await axios.put(`http://localhost:8084/updateSanctionstatus/${customerID}`, payload);
      if (res.status === 200) {
        setMessage(`✅ Status updated to Accepted for Customer ID ${customerID}`);
        fetchSanctionData();
      } else {
        setMessage(`❌ Failed to update status for Customer ID ${customerID}`);
      }
    } catch (error) {
      console.error("Error updating status:", error);
      setMessage("❌ Error updating status");
    }
  };

  // 🔍 Search filter
  const filteredData = sanctionLetters.filter((item) =>
    item.sanctionLetter?.applicantName?.toLowerCase().includes(search.toLowerCase()) ||
    item.customerEmail?.toLowerCase().includes(search.toLowerCase()) ||
    String(item.customerID).includes(search)
  );

  // 📄 Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentData = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="p-3">
      <h2 className="fw-bold mb-3 text-dark">📋 All Sanction Letters</h2>

      {message && (
        <p className={`fw-bold mb-3 ${message.startsWith("✅") ? "text-success" : "text-danger"}`}>
          {message}
        </p>
      )}

      {/* 🔍 Search */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search by ID, Name, Email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="text-muted small">
          Showing {indexOfFirst + 1}-{Math.min(indexOfLast, filteredData.length)} of {filteredData.length}
        </span>
      </div>

      {/* 📊 Table */}
      <div className="table-responsive table-container">
        <table className="table table-striped table-bordered text-center align-middle">
          <thead className="table-dark sticky-header">
            <tr>
              <th className="sticky-col">Customer ID</th>
              <th>Applicant</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Loan Amt</th>
              <th>Rate (%)</th>
              <th>Tenure</th>
              <th>EMI</th>
              <th>Status</th>
              <th>Sanction Date</th>
              <th>📧 Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={index}>
                <td className="sticky-col">{item.customerID}</td>
                <td>{item.sanctionLetter?.applicantName}</td>
                <td>{item.sanctionLetter?.contactDetails}</td>
                <td>{item.customerEmail}</td>
                <td>₹ {item.sanctionLetter?.loanAmountSanctioned}</td>
                <td>{item.sanctionLetter?.rateOfInterest} %</td>
                <td>{item.sanctionLetter?.loanTenureInMonths} months</td>
                <td>₹ {Math.round(item.sanctionLetter?.monthlyEmiAmount)}</td>
                <td>
                  <span
                    className={`badge ${
                      item.sanctionLetter?.status === "Accepted"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {item.sanctionLetter?.status}
                  </span>
                </td>
                <td>{new Date(item.sanctionLetter?.sanctionDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => handleSendMail(item.customerID)}
                  >
                    Send Mail
                  </button>
                  {item.sanctionLetter?.status !== "Accepted" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleAcceptStatus(item.customerID)}
                    >
                      Accept
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📄 Pagination */}
      <nav className="d-flex justify-content-center mt-3">
        <ul className="pagination">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>
          </li>
          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default SendSanctionLetterMail;
