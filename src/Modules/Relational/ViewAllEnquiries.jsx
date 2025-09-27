// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const ViewAllEnquiries = () => {
//   const [enquiries, setEnquiries] = useState([]);

//   useEffect(() => {
//     fetchEnquiries();
//   }, []);

//   const fetchEnquiries = async () => {
//     try {
//       const response = await axios.get('http://localhost:8081/getAll');
//       setEnquiries(response.data);
//     } catch (error) {
//       console.error('Error fetching enquiries:', error);
//     }
//   };

//   const handleCibilCheck = async (customerID) => {
//     try {
//       const response = await axios.get(`http://localhost:8082/getSingle/${customerID}`);
//       const updated = response.data;

//       // Replace only the updated record
//       setEnquiries((prev) =>
//         prev.map((enq) => (enq.customerID === customerID ? updated : enq))
//       );
//     } catch (error) {
//       console.error('Error checking CIBIL:', error);
//     }
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">All Enquiries</h2>
//       <div className="overflow-x-auto">
//         <table className="min-w-full border border-gray-300">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border px-4 py-2">Customer ID</th>
//               <th className="border px-4 py-2">First Name</th>
//               <th className="border px-4 py-2">Last Name</th>
//               <th className="border px-4 py-2">Age</th>
//               <th className="border px-4 py-2">Email</th>
//               <th className="border px-4 py-2">Mobile No</th>
//               <th className="border px-4 py-2">PAN</th>
//               <th className="border px-4 py-2">Status</th>
//               <th className="border px-4 py-2">CIBIL Score</th>
//               <th className="border px-4 py-2">CIBIL Status</th>
//               <th className="border px-4 py-2">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {enquiries.map((enquiry) => (
//               <tr key={enquiry.customerID} className="hover:bg-gray-50">
//                 <td className="border px-4 py-2">{enquiry.customerID}</td>
//                 <td className="border px-4 py-2">{enquiry.firstName}</td>
//                 <td className="border px-4 py-2">{enquiry.lastName}</td>
//                 <td className="border px-4 py-2">{enquiry.age}</td>
//                 <td className="border px-4 py-2">{enquiry.email}</td>
//                 <td className="border px-4 py-2">{enquiry.mobileNo}</td>
//                 <td className="border px-4 py-2">{enquiry.panCardNo}</td>
//                 <td className="border px-4 py-2">{enquiry.enquiryStatus}</td>
//                 <td className="border px-4 py-2">{enquiry.cibil?.cibilScore || 'N/A'}</td>
//                 <td className="border px-4 py-2">{enquiry.cibil?.status || 'N/A'}</td>
//                 <td className="border px-4 py-2">
//                   {enquiry.enquiryStatus === 'Cibil Pending' ? (
//                     <button
//                       onClick={() => handleCibilCheck(enquiry.customerID)}
//                       className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
//                     >
//                       Check CIBIL
//                     </button>
//                   ) : (
//                     <span className="text-gray-500 italic">Checked</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ViewAllEnquiries;

// 1. ////////////////////////////////////////////////////////////////////////
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ViewAllEnquiries = () => {
//   const [enquiries, setEnquiries] = useState([]);

//   useEffect(() => {
//     fetchEnquiries();
//   }, []);

//   const fetchEnquiries = async () => {
//     try {
//       const response = await axios.get("http://localhost:8081/getAll");
//       setEnquiries(response.data);
//     } catch (error) {
//       console.error("Error fetching enquiries:", error);
//     }
//   };

//   const handleCibilCheck = async (customerID) => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8082/getSingle/${customerID}`
//       );
//       const updated = response.data;

//       setEnquiries((prev) =>
//         prev.map((enq) => (enq.customerID === customerID ? updated : enq))
//       );
//     } catch (error) {
//       console.error("Error checking CIBIL:", error);
//     }
//   };

//   return (
//     <div className="p-3">
//       <h2 className="fw-bold mb-4 text-primary">📋 All Enquiries</h2>

//       {/* FIXED SCROLLABLE CONTAINER */}
//       <div
//         className="table-responsive"
//         style={{
//           maxHeight: "500px",
//           overflowY: "auto",
//           overflowX: "auto",
//           whiteSpace: "nowrap", // keep columns inline
//         }}
//       >
//         <table className="table table-striped table-bordered table-hover align-middle text-center">
//           <thead className="table-primary sticky-top">
//             <tr>
//               <th style={{ minWidth: "120px" }}>Customer ID</th>
//               <th style={{ minWidth: "150px" }}>First Name</th>
//               <th style={{ minWidth: "150px" }}>Last Name</th>
//               <th style={{ minWidth: "80px" }}>Age</th>
//               <th style={{ minWidth: "250px" }}>Email</th>
//               <th style={{ minWidth: "150px" }}>Mobile No</th>
//               <th style={{ minWidth: "150px" }}>PAN</th>
//               <th style={{ minWidth: "150px" }}>Status</th>
//               <th style={{ minWidth: "150px" }}>CIBIL Score</th>
//               <th style={{ minWidth: "150px" }}>CIBIL Status</th>
//               <th style={{ minWidth: "180px" }}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {enquiries.map((enquiry) => (
//               <tr key={enquiry.customerID}>
//                 <td>{enquiry.customerID}</td>
//                 <td>{enquiry.firstName}</td>
//                 <td>{enquiry.lastName}</td>
//                 <td>{enquiry.age}</td>
//                 <td className="text-break">{enquiry.email}</td>
//                 <td>{enquiry.mobileNo}</td>
//                 <td>{enquiry.panCardNo}</td>
//                 <td>
//                   <span
//                     className={`badge ${
//                       enquiry.enquiryStatus === "Cibil Pending"
//                         ? "bg-warning text-dark"
//                         : enquiry.enquiryStatus === "Approved"
//                         ? "bg-success"
//                         : "bg-danger"
//                     }`}
//                   >
//                     {enquiry.enquiryStatus}
//                   </span>
//                 </td>
//                 <td>{enquiry.cibil?.cibilScore || "N/A"}</td>
//                 <td>{enquiry.cibil?.status || "N/A"}</td>
//                 <td>
//                   {enquiry.enquiryStatus === "Cibil Pending" ? (
//                     <button
//                       onClick={() => handleCibilCheck(enquiry.customerID)}
//                       className="btn btn-sm btn-primary"
//                     >
//                       Check CIBIL
//                     </button>
//                   ) : (
//                     <span className="text-muted fst-italic">Checked</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ViewAllEnquiries;

//2. /////////////////////////////////////////////////////////////////////

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ViewAllEnquiries.css"; // custom CSS

const ViewAllEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const response = await axios.get("http://localhost:8081/getAll");
      setEnquiries(response.data);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
    }
  };

  const handleCibilCheck = async (customerID) => {
    try {
      const response = await axios.get(
        `http://localhost:8082/getSingle/${customerID}`
      );
      const updated = response.data;

      setEnquiries((prev) =>
        prev.map((enq) => (enq.customerID === customerID ? updated : enq))
      );
    } catch (error) {
      console.error("Error checking CIBIL:", error);
    }
  };

  return (
    <div className="p-3">
      <h2 className="fw-bold mb-4 text-primary">📋 All Enquiries</h2>

      {/* Inner scrollable container */}
      <div className="custom-table-wrapper shadow-sm">
        <table className="table table-striped table-bordered table-hover align-middle text-center mb-0">
          <thead className="table-primary sticky-top">
            <tr>
              <th>Customer ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Mobile No</th>
              <th>PAN</th>
              <th>Status</th>
              <th>CIBIL Score</th>
              <th>CIBIL Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => (
              <tr key={enquiry.customerID}>
                <td>{enquiry.customerID}</td>
                <td>{enquiry.firstName}</td>
                <td>{enquiry.lastName}</td>
                <td>{enquiry.age}</td>
                <td className="text-break">{enquiry.email}</td>
                <td>{enquiry.mobileNo}</td>
                <td>{enquiry.panCardNo}</td>
                <td>
                  <span
                    className={`badge ${
                      enquiry.enquiryStatus === "Cibil Pending"
                        ? "bg-warning text-dark"
                        : enquiry.enquiryStatus === "Approved"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {enquiry.enquiryStatus}
                  </span>
                </td>
                <td>{enquiry.cibil?.cibilScore || "N/A"}</td>
                <td>{enquiry.cibil?.status || "N/A"}</td>
                <td>
                  {enquiry.enquiryStatus === "Cibil Pending" ? (
                    <button
                      onClick={() => handleCibilCheck(enquiry.customerID)}
                      className="btn btn-sm btn-primary"
                    >
                      Check CIBIL
                    </button>
                  ) : (
                    <span className="text-muted fst-italic">Checked</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAllEnquiries;
