import React, { useEffect, useState } from "react";
import axios from "axios";

const AllVerifiedData = () => {
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchVerifiedCustomers();
  }, []);

  const fetchVerifiedCustomers = async () => {
    try {
      const response = await axios.get("http://localhost:8084/getVerifiedCustomersAPI");

      if (response.data && response.data.length > 0) {
        setCustomers(response.data);
        setMessage("");
      } else {
        setCustomers([]);
        setMessage("⚠️ No verified customers found.");
      }
    } catch (error) {
      setMessage("❌ Error fetching data.");
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", color: "black" }}>
        📋 All Verified Customers
      </h2>

      {message && (
        <p style={{ color: "white", fontWeight: "bold", marginBottom: "10px" }}>{message}</p>
      )}

      {customers.length > 0 ? (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            border: "2px solid black",
            backgroundColor: "transparent"
          }}
        >
          <thead style={{ backgroundColor: "black", color: "white" }}>
            <tr>
              <th style={headerCellStyle}>Customer ID</th>
              <th style={headerCellStyle}>Name</th>
              <th style={headerCellStyle}>Email</th>
              <th style={headerCellStyle}>Loan Status</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !message && <p style={{ color: "white" }}>Loading...</p>
      )}
    </div>
  );
};

// ✅ Reuse the same styling as in CibilCheck
const headerCellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  color: "white",
  backgroundColor: "black",
};

const cellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  color: "black",
  backgroundColor: "transparent",
};

export default AllVerifiedData;


// 1. ///////////////////////////////////////////////////////////////////////////

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AllVerifiedData = () => {
//   const [customers, setCustomers] = useState([]);
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchVerifiedCustomers();
//   }, []);

//   const fetchVerifiedCustomers = async () => {
//     try {
//       const response = await axios.get("http://localhost:8084/getVerifiedCustomersAPI");
//       console.log("API Response:", response.data); // 👈 debug log

//       if (response.data && response.data.length > 0) {
//         setCustomers(response.data);
//         setMessage("");
//       } else {
//         setCustomers([]);
//         setMessage("⚠️ No verified customers found.");
//       }
//     } catch (error) {
//       setMessage("❌ Error fetching data.");
//       console.error("Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//       <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "20px", color: "black" }}>
//         📋 All Verified Customers
//       </h2>

//       {/* Message */}
//       {message && (
//         <p style={{ color: "red", fontWeight: "bold", marginBottom: "10px" }}>{message}</p>
//       )}

//       {/* Loading */}
//       {loading ? (
//         <p style={{ color: "gray" }}>Loading...</p>
//       ) : customers.length > 0 ? (
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             border: "2px solid black",
//             backgroundColor: "transparent",
//           }}
//         >
//           <thead style={{ backgroundColor: "black", color: "white" }}>
//             <tr>
//               <th style={headerCellStyle}>Customer ID</th>
//               <th style={headerCellStyle}>Name</th>
//               <th style={headerCellStyle}>Email</th>
//               <th style={headerCellStyle}>Loan Status (Main)</th>
//               <th style={headerCellStyle}>Loan Status (Application)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {customers.map((customer, index) => (
//               <tr key={index}>
//                 <td style={cellStyle}>{customer.customerID}</td>
//                 <td style={cellStyle}>{customer.customerName}</td>
//                 <td style={cellStyle}>{customer.customerEmail}</td>
//                 <td style={cellStyle}>{customer.loanStatus || "N/A"}</td>
//                 <td style={cellStyle}>
//                   {customer.customerLoanApplication?.loanStatus || "N/A"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : (
//         !message && <p style={{ color: "white" }}>No data available.</p>
//       )}
//     </div>
//   );
// };

// // ✅ Styles
// const headerCellStyle = {
//   border: "1px solid black",
//   padding: "8px",
//   textAlign: "center",
//   color: "white",
//   backgroundColor: "black",
// };

// const cellStyle = {
//   border: "1px solid black",
//   padding: "8px",
//   textAlign: "center",
//   color: "black",
//   backgroundColor: "transparent",
// };

// export default AllVerifiedData;
