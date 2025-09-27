
// import React from 'react';
// import Profile from './Profile';
// import SideNav from './SideNav';
// import { Route, Routes } from 'react-router-dom';

// import AddEnquiry from '../Modules/Relational/AddEnquiry';
// import ViewAllEnquiries from '../Modules/Relational/ViewAllEnquiries';
// import ApplyLoan from '../Modules/Relational/ApplyLoan';


// import SendSanctionLetterMail from "../Modules/CreditManager/SendSanctionLetterMail";
// import GeneratePdf from "../Modules/CreditManager/GeneratePdf";
// import AcceptedData from '../Modules/CreditManager/AcceptedData';
// import AllVerifiedData from '../Modules/CreditManager/AllVerifiedData';

// import CibilCheck from '../Modules/OperationalExecutive/CibilCheck';
// import DocumentVerification from '../Modules/OperationalExecutive/DocumentVerification';

// import DisbursedLoan from '../Modules/AccountHead/DisbursedLoan';
// import GenerateLedger from '../Modules/AccountHead/GenerateLedger';

// import AddEmployee from '../Modules/AdminService/AddEmployee';
// import ViewEmployee from '../Modules/AdminService/ViewEmployee';

// function Dashboard() {
//   const userJson = localStorage.getItem("employee");
//   const { userType } = JSON.parse(userJson);

//   const appRoute = {
//     ADMIN: [
//       { path: 'addEmployee', component: <AddEmployee /> },
//       { path: 'viewEmployee', component: <ViewEmployee /> }
//     ],
//     CRM: [
//       { path: 'sendSanctionLetterMail', component: <SendSanctionLetterMail /> },
//       { path: 'generatePdf', component: <GeneratePdf /> },
//       { path: 'acceptedData', component: <AcceptedData></AcceptedData>},
//       { path: 'allVerifiedData', component: <AllVerifiedData></AllVerifiedData>}    
//     ],
//     RE: [
//       { path: 'addenquiry', component: <AddEnquiry /> },
//       { path: 'viewallenquiries', component: <ViewAllEnquiries /> },
//       { path: 'applyloan', component: <ApplyLoan /> }
//     ],
//     OE: [
//       { path: 'documentverification', component: <DocumentVerification /> },
//       { path: 'cibilcheck', component: <CibilCheck /> }
//     ],
//     AH: [
//       { path: 'disbursedLoan', component: <DisbursedLoan /> },
//       { path: 'generateLedger', component: <GenerateLedger /> }
//     ]
//   };

//   // return (
//   //   <div>
//   //     <h2 style={{ textAlign: 'center' }}>Dashboard</h2>

//   //     <div style={{ border: 'solid 1px', padding: '10px' }}>
//   //       <Profile />
//   //     </div>

//   //     <div style={{ display: 'flex', minHeight: '80vh', marginTop: '20px' }}>
//   //       <div style={{
//   //         border: 'dashed 1px',
//   //         width: '220px',
//   //         minWidth: '180px',
//   //         background: 'rgba(248,249,250,0.7)',
//   //         overflowY: 'auto',
//   //         backdropFilter: 'blur(2px)'
//   //       }}>
//   //         <SideNav />
//   //       </div>

//   //       <div style={{
//   //         border: 'groove 2px',
//   //         flex: 1,
//   //         padding: '24px',
//   //         background: 'rgba(255,255,255,0.7)',
//   //         overflowY: 'auto',
//   //         boxSizing: 'border-box',
//   //         backdropFilter: 'blur(2px)'
//   //       }}>
//   //         <Routes>
//   //           {appRoute[userType]?.map((mapping, index) => (
//   //             <Route key={index} path={mapping.path} element={mapping.component} />
//   //           ))}
//   //         </Routes>
//    return (
//     <div>
//       <h3>Dashboard</h3>

//       <div style={{border:'solid 1px'}}>
//         <Profile></Profile>
//       </div>
       
//       <div style={{display:'flex', minHeight:'80vh', maxWidth:'100vw', overflow:'hidden'}}>
//         <div style={{
//           border:'dashed 1px',
//           width:'220px',
//           minWidth:'180px',
//           background:'rgba(248,249,250,0.7)', // semi-transparent light
//           overflowY:'auto',
//           backdropFilter:'blur(2px)'
//         }}>
//           <SideNav />
//         </div>
//         <div style={{
//           border:'groove 2px',
//           flex:1,
//           padding:'24px',
//           background:'rgba(255,255,255,0.7)', // semi-transparent white
//           overflowY:'auto',
//           boxSizing:'border-box',
//           backdropFilter:'blur(2px)'
//         }}>
//           <Routes>
//             {appRoute[userType]?.map((mapping,index)=> <Route key={index} path={mapping.path} element={mapping.component}></Route>)}
//           </Routes>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

// //1. ///////////////////////////////////////////////////////////////////////////////////

import React from 'react';
import Profile from './Profile';
import SideNav from './SideNav';
import { Route, Routes } from 'react-router-dom';

import AddEnquiry from '../Modules/Relational/AddEnquiry';
import ViewAllEnquiries from '../Modules/Relational/ViewAllEnquiries';
import ApplyLoan from '../Modules/Relational/ApplyLoan';

import SendSanctionLetterMail from "../Modules/CreditManager/SendSanctionLetterMail";
import GeneratePdf from "../Modules/CreditManager/GeneratePdf";
import AcceptedData from '../Modules/CreditManager/AcceptedData';
import AllVerifiedData from '../Modules/CreditManager/AllVerifiedData';

import CibilCheck from '../Modules/OperationalExecutive/CibilCheck';
import DocumentVerification from '../Modules/OperationalExecutive/DocumentVerification';

import DisbursedLoan from '../Modules/AccountHead/DisbursedLoan';
import GenerateLedger from '../Modules/AccountHead/GenerateLedger';

import AddEmployee from '../Modules/AdminService/AddEmployee';
import ViewEmployee from '../Modules/AdminService/ViewEmployee';

function Dashboard() {
  const userJson = localStorage.getItem("employee");
  const { userType } = JSON.parse(userJson);

  const appRoute = {
    ADMIN: [
      { path: 'addEmployee', component: <AddEmployee /> },
      { path: 'viewEmployee', component: <ViewEmployee /> }
    ],
    CRM: [
      { path: 'sendSanctionLetterMail', component: <SendSanctionLetterMail /> },
      { path: 'generatePdf', component: <GeneratePdf /> },
      { path: 'acceptedData', component: <AcceptedData /> },
      { path: 'allVerifiedData', component: <AllVerifiedData /> }    
    ],
    RE: [
      { path: 'addenquiry', component: <AddEnquiry /> },
      { path: 'viewallenquiries', component: <ViewAllEnquiries /> },
      { path: 'applyloan', component: <ApplyLoan /> }
    ],
    OE: [
      { path: 'documentverification', component: <DocumentVerification /> },
      { path: 'cibilcheck', component: <CibilCheck /> }
    ],
    AH: [
      { path: 'disbursedLoan', component: <DisbursedLoan /> },
      { path: 'generateLedger', component: <GenerateLedger /> }
    ]
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{
        textAlign: "center",
        padding: "12px",
        fontSize: "1.5rem",
        fontWeight: "600",
        background: "#f8f9fa",
        borderBottom: "1px solid #dee2e6"
      }}>
        Dashboard
      </header>

      {/* Profile */}
      <div style={{
        borderBottom: "1px solid #dee2e6",
        padding: "10px 20px",
        background: "#fff"
      }}>
        <Profile />
      </div>

      {/* Main Section */}
      <div style={{
        flex: 1,
        display: "flex",
        overflow: "hidden"
      }}>
        {/* Sidebar */}
        <aside style={{
          width: "220px",
          minWidth: "180px",
          background: "#f1f3f5",
          borderRight: "1px solid #dee2e6",
          overflowY: "auto"
        }}>
          <SideNav />
        </aside>

        {/* Content */}
        <main style={{
          flex: 1,
          padding: "20px",
          background: "#ffffff",
          overflowY: "auto",
          overflowX: "hidden",
          boxSizing: "border-box"
        }}>
          <Routes>
            {appRoute[userType]?.map((mapping, index) => (
              <Route key={index} path={mapping.path} element={mapping.component} />
            ))}
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
