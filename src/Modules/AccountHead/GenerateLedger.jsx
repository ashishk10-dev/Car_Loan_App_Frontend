// import React, { useState } from 'react';
// import axios from 'axios';

// const GenerateLedger = () => {
//   const [customerId, setCustomerId] = useState('');
//   const [message, setMessage] = useState('');
//   const [ledger, setLedger] = useState(null);
//   const [amountPaid, setAmountPaid] = useState('');

//   const handleAddLedger = async () => {
//     try {
//       const response = await axios.post(
//         `http://localhost:8085/addLedger/${customerId}`,
//         {}
//       );
//       setLedger(response.data);
//       setMessage('✅ Ledger added successfully.');
//     } catch (error) {
//       console.error('Error adding ledger:', error);
//       setMessage(error.response?.data?.message || '❌ Failed to add ledger');
//     }
//   };

//   const handlePayEmi = async () => {
//     try {
//       const response = await axios.put(
//         `http://localhost:8085/paybuttonLedger/${customerId}`,
//         null,
//         {
//           params: { amountPaid: amountPaid },
//         }
//       );
//       setLedger(response.data);
//       setMessage('✅ EMI Payment updated successfully.');
//       setAmountPaid('');
//     } catch (error) {
//       console.error('Error updating payment:', error);
//       setMessage(error.response?.data?.message || '❌ Failed to update payment');
//     }
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '700px' }}>
//       <h2 className="mb-4 text-center">📘 Add Ledger</h2>

//       <div className="mb-4 d-flex flex-column align-items-center">
//         <input
//           type="text"
//           className="form-control mb-2"
//           style={{ maxWidth: '400px' }}
//           value={customerId}
//           onChange={(e) => setCustomerId(e.target.value)}
//           placeholder="Enter Customer ID"
//         />
//         <button className="btn btn-primary w-100" style={{ maxWidth: '400px' }} onClick={handleAddLedger}>
//           Add Ledger
//         </button>
//       </div>
//       <div className="mb-4 d-flex flex-column align-items-center">
//   <input
//     type="number"
//     className="form-control mb-2"
//     style={{ maxWidth: '400px' }}
//     value={amountPaid}
//     onChange={(e) => setAmountPaid(e.target.value)}
//     placeholder="Enter EMI amount"
//   />
//   <button className="btn btn-primary w-100" style={{ maxWidth: '400px' }} onClick={handlePayEmi}>
//     Pay EMI
//   </button>
// </div>


//       {message && (
//         <p className="text-center fw-bold" style={{ color: message.startsWith('✅') ? 'color blue' : 'red' }}>
//           {message}
//         </p>
//       )}

//       {ledger && (
//         <div className="mt-5">
//           <h4 className="mb-3">📄 Ledger Details</h4>
//           <table className="table table-bordered table-striped text-center">
//             <thead className="table-dark">
//               <tr>
//                 <th>Loan Amount</th>
//                 <th>Monthly EMI</th>
//                 <th>Paid Till Date</th>
//                 <th>Remaining Amount</th>
//                 <th>EMI Status</th>
//                 <th>Next EMI Date</th>
//                 <th>Ledger Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>₹{ledger.totalLoanAmount}</td>
//                 <td>₹{ledger.monthlyEMI}</td>
//                 <td>₹{ledger.amountPaidtillDate}</td>
//                 <td>₹{ledger.remainingAmount}</td>
//                 <td>{ledger.currentMonthEmiStatus}</td>
//                 <td>{new Date(ledger.nextEmiDateStart).toLocaleDateString()}</td>
//                 <td>{ledger.ledgerLoanStatus}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default GenerateLedger;


//1. ///////////////////////////////////////////////////////////////

import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const GenerateLedger = () => {
  const [customerId, setCustomerId] = useState("");
  const [message, setMessage] = useState("");
  const [ledger, setLedger] = useState(null);
  const [amountPaid, setAmountPaid] = useState("");

  const handleAddLedger = async () => {
    try {
      const response = await axios.post(
        `http://localhost:8085/addLedger/${customerId}`,
        {}
      );
      setLedger(response.data);
      setMessage("✅ Ledger added successfully.");
    } catch (error) {
      console.error("Error adding ledger:", error);
      setMessage(error.response?.data?.message || "❌ Failed to add ledger");
    }
  };

  const handlePayEmi = async () => {
    try {
      const response = await axios.put(
        `http://localhost:8085/paybuttonLedger/${customerId}`,
        null,
        {
          params: { amountPaid: amountPaid },
        }
      );
      setLedger(response.data);
      setMessage("✅ EMI Payment updated successfully.");
      setAmountPaid("");
    } catch (error) {
      console.error("Error updating payment:", error);
      setMessage(
        error.response?.data?.message || "❌ Failed to update payment"
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center text-primary fw-bold">
        📘 Customer Ledger
      </h2>

      {/* 🔹 Input Section */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6 col-lg-4">
          <input
            type="text"
            className="form-control mb-2 text-center"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            placeholder="Enter Customer ID"
          />
          <button
            className="btn btn-primary w-100"
            onClick={handleAddLedger}
          >
            Add Ledger
          </button>
        </div>
      </div>

      {/* 🔹 EMI Payment */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6 col-lg-4">
          <input
            type="number"
            className="form-control mb-2 text-center"
            value={amountPaid}
            onChange={(e) => setAmountPaid(e.target.value)}
            placeholder="Enter EMI Amount"
          />
          <button className="btn btn-success w-100" onClick={handlePayEmi}>
            Pay EMI
          </button>
        </div>
      </div>

      {/* 🔹 Message */}
      {message && (
        <p
          className="text-center fw-bold"
          style={{ color: message.startsWith("✅") ? "green" : "red" }}
        >
          {message}
        </p>
      )}

      {/* 🔹 Ledger Details */}
      {ledger && (
        <div className="mt-5">
          <h4 className="mb-3 text-secondary">📄 Ledger Details</h4>

          <div
            className="table-responsive"
            style={{ maxHeight: "350px", overflow: "auto" }}
          >
            <table className="table table-bordered table-striped text-center align-middle">
              <thead className="table-dark sticky-top">
                <tr>
                  <th style={{ whiteSpace: "nowrap" }}>Loan Amount</th>
                  <th style={{ whiteSpace: "nowrap" }}>Monthly EMI</th>
                  <th style={{ whiteSpace: "nowrap" }}>Paid Till Date</th>
                  <th style={{ whiteSpace: "nowrap" }}>Remaining Amount</th>
                  <th style={{ whiteSpace: "nowrap" }}>EMI Status</th>
                  <th style={{ whiteSpace: "nowrap" }}>Next EMI Date</th>
                  <th style={{ whiteSpace: "nowrap" }}>Ledger Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>₹{ledger.totalLoanAmount}</td>
                  <td>₹{ledger.monthlyEMI}</td>
                  <td>₹{ledger.amountPaidtillDate}</td>
                  <td>₹{ledger.remainingAmount}</td>
                  <td>{ledger.currentMonthEmiStatus}</td>
                  <td>
                    {new Date(ledger.nextEmiDateStart).toLocaleDateString()}
                  </td>
                  <td>{ledger.ledgerLoanStatus}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenerateLedger;
