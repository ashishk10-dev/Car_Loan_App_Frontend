
// import React from 'react';
// import { Link } from 'react-router-dom';

// function SideNav() {
//   const userJson = localStorage.getItem("employee");
//   const { userType } = JSON.parse(userJson);

//   const options = {
//     ADMIN: [
//       { label: 'Add Employee', to: '/dashboard/addemployee' },
//       { label: 'View Employee', to: '/dashboard/viewemployee' }
//     ],
//     CRM: [
//       { label: 'Accepted Data', to: '/dashboard/acceptedData' },
//       { label: 'All Verified Data', to: '/dashboard/allVerifiedData' },
//       { label: 'Generate PDF', to: '/dashboard/generatePdf' },
//       { label: 'Send Sanction Letter Mail', to: '/dashboard/sendSanctionLetterMail' }
//     ],
//     RE: [
//       { label: 'Add Enquiry', to: '/dashboard/addEnquiry' },
//       { label: 'View All Enquiries', to: '/dashboard/viewAllEnquiries' },
//       { label: 'Apply Loan', to: '/dashboard/applyloan' }
//     ],
//     OE: [
//       { label: 'Document Verification', to: '/dashboard/documentverification' },
//       { label: 'Cibil Check', to: '/dashboard/cibilCheck' }
//     ],
//     AH: [
//       { label: 'Disbursed Loan', to: '/dashboard/disbursedLoan' },
//       { label: 'Generate Ledger', to: '/dashboard/generateLedger' }
//     ]
//   };
//   return (
//     <div style={{display:'flex', flexDirection:'column'}}>
//         <h4>Menu</h4>
//             {options[userType]?.map((btn, index) => (
//         <Link key={index} to={btn.to} style={{ textDecoration: 'none' }}>
//           <button
//             style={{
//               padding: '10px 20px',
//               fontSize: '16px',
//               borderRadius: '3px',
//               border: '1px solid #ccc',
//               backgroundColor: '#3a65b7ff',
//               color: 'white',
//               cursor: 'pointer',
//               width: '95%',
//               textAlign: 'left'
//             }}
//           >
//             {btn.label}
//           </button>
//         </Link>
//       ))}


//         {/* <Link to={'/dashboard/addemployee'}>ADD EMPLOYEE</Link> <br/>
//         <Link to={'/dashboard/viewemployee'}>VIEW EMPLOYEE</Link> */}

//         {/* {
//           options[userType]?.map((btn,index)=> <Link key={index} to={btn.to}>{btn.label}</Link>)
//         } */}
//     </div>
//   );
// }

// export default SideNav;

//1. //////////////////////////////////////////////////////////


// import React from "react";
// import { Link } from "react-router-dom";

// function SideNav() {
//   const userJson = localStorage.getItem("employee");
//   const { userType } = JSON.parse(userJson);

//   const options = {
//     ADMIN: [
//       { label: "Add Employee", to: "/dashboard/addemployee" },
//       { label: "View Employee", to: "/dashboard/viewemployee" },
//     ],
//     CRM: [
//       { label: "Accepted Data", to: "/dashboard/acceptedData" },
//       { label: "All Verified Data", to: "/dashboard/allVerifiedData" },
//       { label: "Generate PDF", to: "/dashboard/generatePdf" },
//       { label: "Send Sanction Letter Mail", to: "/dashboard/sendSanctionLetterMail" },
//     ],
//     RE: [
//       { label: "Add Enquiry", to: "/dashboard/addEnquiry" },
//       { label: "View All Enquiries", to: "/dashboard/viewAllEnquiries" },
//       { label: "Apply Loan", to: "/dashboard/applyloan" },
//     ],
//     OE: [
//       { label: "Document Verification", to: "/dashboard/documentverification" },
//       { label: "Cibil Check", to: "/dashboard/cibilCheck" },
//     ],
//     AH: [
//       { label: "Disbursed Loan", to: "/dashboard/disbursedLoan" },
//       { label: "Generate Ledger", to: "/dashboard/generateLedger" },
//     ],
//   };

//   return (
//     <div className="d-flex flex-column p-3 bg-light shadow-lg rounded-3" style={{ minHeight: "100vh", width: "260px" }}>
//       <h4 className="text-center text-primary fw-bold mb-4">📂 Menu</h4>

//       <ul className="nav nav-pills flex-column gap-2">
//         {options[userType]?.map((btn, index) => (
//           <li key={index} className="nav-item">
//             <Link
//               to={btn.to}
//               className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold text-dark"
//               style={{
//                 transition: "all 0.2s ease-in-out",
//               }}
//             >
//               <i className="bi bi-chevron-right"></i>
//               {btn.label}
//             </Link>
//           </li>
//         ))}
//       </ul>

//       <div className="mt-auto text-center small text-muted">
//         <hr />
//         <p className="mb-0">© 2025 Car Loan App</p>
//       </div>
//     </div>
//   );
// }

// export default SideNav;

// 2. ///////////////////////////////////////////////////////////////////////

import React from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css"; // ✅ Import Bootstrap Icons

function SideNav() {
  const userJson = localStorage.getItem("employee");
  const { userType } = JSON.parse(userJson);

  const options = {
    ADMIN: [
      { label: "Add Employee", to: "/dashboard/addemployee", icon: "person-plus" },
      { label: "View Employee", to: "/dashboard/viewemployee", icon: "people" },
    ],
    CRM: [
      { label: "Accepted Data", to: "/dashboard/acceptedData", icon: "check-circle" },
      { label: "All Verified Data", to: "/dashboard/allVerifiedData", icon: "card-checklist" },
      { label: "Generate PDF", to: "/dashboard/generatePdf", icon: "file-earmark-pdf" },
      { label: "Send Sanction Letter Mail", to: "/dashboard/sendSanctionLetterMail", icon: "envelope" },
    ],
    RE: [
      { label: "Add Enquiry", to: "/dashboard/addEnquiry", icon: "plus-square" },
      { label: "View All Enquiries", to: "/dashboard/viewAllEnquiries", icon: "list-task" },
      { label: "Apply Loan", to: "/dashboard/applyloan", icon: "cash-coin" },
    ],
    OE: [
      { label: "Document Verification", to: "/dashboard/documentverification", icon: "folder-check" },
      { label: "Cibil Check", to: "/dashboard/cibilCheck", icon: "shield-lock" },
    ],
    AH: [
      { label: "Disbursed Loan", to: "/dashboard/disbursedLoan", icon: "credit-card" },
      { label: "Generate Ledger", to: "/dashboard/generateLedger", icon: "journal-text" },
    ],
  };

  return (
    <div
      className="d-flex flex-column p-3 bg-white shadow-sm border-end"
      style={{ minHeight: "100vh", width: "260px" }}
    >
      {/* Sidebar Title */}
      <div className="text-center mb-4">
        <h4 className="fw-bold text-primary mb-1">
          <i className="bi bi-folder-fill me-2 text-warning"></i>
          Menu
        </h4>
        <hr />
      </div>

      {/* Sidebar Links */}
      <ul className="nav nav-pills flex-column gap-2">
        {options[userType]?.map((btn, index) => (
          <li key={index} className="nav-item">
            <Link
              to={btn.to}
              className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold text-dark"
              style={{
                transition: "all 0.2s ease-in-out",
              }}
            >
              <i className={`bi bi-${btn.icon} text-primary`}></i>
              {btn.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="mt-auto text-center small text-muted pt-3">
        <hr />
        <p className="mb-0">© 2025 Car Loan App</p>
      </div>
    </div>
  );
}

export default SideNav;
