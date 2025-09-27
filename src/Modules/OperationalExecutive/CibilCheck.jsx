// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';


// function CibilCheck() {

//   const [customer, setCustomer] = useState([]);
//   useEffect(() => {
//      fetchAllCustomer();
//    }, [customer]);

//    const fetchAllCustomer = () => {
//     axios.get("http://localhost:8081/getAll")
//       .then((res) => setCustomer(res.data))
//       .catch((err) => console.error("Customer not available", err));
//   };

//   const getCibilScore = () => {
//     axios.get("http://localhost:8082/getCibil")
//     .then((res) => {
//       const updatedCustomer = customer.map(cust =>
//         cust.customerID=== customerID ? { ...cust, cibil: score} : cust
//       );
//       setCustomer(updatedCustomer);
//       console.log("CIBIL score fetched successfully", res.data);
//     })
//     .catch((err) => console.error("Error fetching CIBIL score", err));
//     alert("CIBIL score fetched successfully");
//     fetchAllCustomer();

//   }
//   const navigate = useNavigate();
//   const openVerifyPage = (customerID) => {
//     navigate('/documentVerification', { state: { customerID } });
//   }

      
//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4">Customer Cibil Verification</h2>
//       <table className="table table-bordered table-striped">
//         <thead className="table-dark">
//            <tr>
//             <th>Customer ID</th>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Age</th>
//             <th>Email</th>
//             <th>Mobile No</th>
//             <th>Pancard No</th>   
//             <th>Cibil Score</th>
//             <th>Enquiry Status</th>
//             <th>Actions</th>
//             {/* <th>Check</th> */}
//           </tr>
//         </thead>
//         <tbody>
//           {customer.map((cust) => (
//             <tr key={cust.customerID}>
//               <td>{cust.customerID}</td>
//               <td>{cust.firstName}</td>
//               <td>{cust.lastName}</td>
//               <td>{cust.age}</td>
//               <td>{cust.email}</td>
//               <td>{cust.mobileNo}</td>
//               <td>{cust.panCardNo}</td>
//               <td>{cust.cibil?.cibilScore ?? "Not Checked"}</td>
//               <td>{cust.enquiryStatus}</td>
             
//               <td>
//                 <button className="btn btn-primary" onClick={() => getCibilScore()}>Check Cibil</button>
//               </td>
              
//             </tr>
//           ))}            


//         </tbody>

//         </table>
//         </div>
      
//   );
// }
// export default CibilCheck


// // 1./////////////////////////////////////////////////////////////////////////////////

import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CibilCheck.css"; // custom styles

function CibilCheck() {
  const [customer, setCustomer] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // pagination size

  useEffect(() => {
    fetchAllCustomer();
  }, []);

  const fetchAllCustomer = () => {
    axios
      .get("http://localhost:8081/getAll")
      .then((res) => setCustomer(res.data))
      .catch((err) => console.error("Customer not available", err));
  };

  const getCibilScore = () => {
    axios
      .get("http://localhost:8082/getCibil")
      .then((res) => {
        console.log("CIBIL score fetched successfully", res.data);
        alert("CIBIL score fetched successfully");
        fetchAllCustomer();
      })
      .catch((err) => console.error("Error fetching CIBIL score", err));
  };

  const navigate = useNavigate();
  const openVerifyPage = (customerID) => {
    navigate("/documentVerification", { state: { customerID } });
  };

  // ✅ Search filter
  const filteredData = customer.filter(
    (cust) =>
      cust.firstName.toLowerCase().includes(search.toLowerCase()) ||
      cust.lastName.toLowerCase().includes(search.toLowerCase()) ||
      String(cust.customerID).includes(search)
  );

  // ✅ Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-primary text-center">
        Customer Cibil Verification
      </h2>

      {/* 🔎 Search box */}
      <div className="mb-3 d-flex justify-content-end">
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search by ID or Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table wrapper with scroll */}
      <div
        className="table-responsive"
        style={{ maxHeight: "400px", overflow: "auto" }}
      >
        <table className="table table-bordered table-striped align-middle text-center">
          <thead className="table-dark sticky-top text-center align-middle">
            <tr>
              <th
                className="sticky-col"
                style={{
                  position: "sticky",
                  left: 0,
                  background: "#212529",
                  color: "#fff",
                  zIndex: 3,
                }}
              >
                Customer ID
              </th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Mobile No</th>
              <th>Pancard No</th>
              <th>Cibil Score</th>
              <th>Enquiry Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentData.map((cust) => (
              <tr key={cust.customerID}>
                <td
                  style={{
                    position: "sticky",
                    left: 0,
                    background: "#f8f9fa",
                    zIndex: 2,
                  }}
                >
                  {cust.customerID}
                </td>
                <td>{cust.firstName}</td>
                <td>{cust.lastName}</td>
                <td>{cust.age}</td>
                <td>{cust.email}</td>
                <td>{cust.mobileNo}</td>
                <td>{cust.panCardNo}</td>
                <td>{cust.cibil?.cibilScore ?? "Not Checked"}</td>
                <td>{cust.enquiryStatus}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => getCibilScore()}
                  >
                    Check Cibil
                  </button>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => openVerifyPage(cust.customerID)}
                  >
                    Verify Docs
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📄 Pagination */}
      <nav className="d-flex justify-content-center mt-3">
        <ul className="pagination">
          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default CibilCheck;
