// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function ApplyLoan() {
//   const [customers, setCustomers] = useState([]);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);

//   const [loanData, setLoanData] = useState({
//     customerID: '',
//     customerName: '',
//     dateOfBirth: '',
//     requiredTenure: '',
//     customerGender: '',
//     additionalMobileNumber: '',
//     amountPaidForHome: '',
//     totalLoanRequired: '',
//     loanStatus: 'Pending',
//     familydependentInfo: {
//       noOfFamilyMember: '',
//       noOfChild: '',
//       maritalStatus: '',
//       dependentMember: '',
//       familyIncome: ''
//     },
//     customerAddress: {
//       permanentAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       },
//       localAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       }
//     },
//     accountdetails: {
//       accountType: '',
//       accountBalance: '',
//       accountHolderName: '',
//       accountStatus: '',
//       accountNumber: ''
//     },
//     guarantordetails: {
//       guarantorName: '',
//       guarantorDateOfBirth: '',
//       guarantorRelationshipWithCustomer: '',
//       guarantorMobileNumber: '',
//       guarantorAdharCardNo: '',
//       guarantorMortgageDetails: '',
//       guarantorJobDetails: '',
//       guarantorLocalAddress: '',
//       guarantorPermanentAddress: ''
//     }
//   });

//   const [files, setFiles] = useState({
//     addressProof: null,
//     panCard: null,
//     aadharCard: null,
//     photo: null,
//     signature: null,
//     bankCheque: null,
//     salarySlips: null,
//     incomeTax: null
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   // Fetch all customers
//   useEffect(() => {
//     axios.get('http://localhost:8081/getAll')
//       .then(res => {
//         console.log(res.data); // check structure
//         setCustomers(res.data);
//       })
//       .catch(() => setError('Failed to fetch customers.'));
//   }, []);

//   // Handle customer selection
//   const handleCustomerSelect = customerId => {
//     if (!customerId) {
//       setSelectedCustomer(null);
//       return;
//     }
//     setLoading(true);
//     axios.get(`http://localhost:8081/getSingle/${customerId}`)
//       .then(res => {
//         const customer = res.data;
//         setSelectedCustomer(customer);

//         setLoanData(prev => ({
//           ...prev,
//           customerID: customer.customerID || '',
//           customerName: customer.customerName || customer.name || '',
//           dateOfBirth: customer.dateOfBirth || '',
//           requiredTenure: customer.requiredTenure || '',
//           customerGender: customer.customerGender || '',
//           additionalMobileNumber: customer.additionalMobileNumber || '',
//           amountPaidForHome: customer.amountPaidForHome || '',
//           totalLoanRequired: customer.totalLoanRequired || '',
//           familydependentInfo: { ...prev.familydependentInfo, ...customer.familydependentInfo },
//           accountdetails: { ...prev.accountdetails, ...customer.accountdetails },
//           guarantordetails: { ...prev.guarantordetails, ...customer.guarantordetails },
//           customerAddress: { ...prev.customerAddress, ...customer.customerAddress }
//         }));
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to fetch customer details.');
//         setLoading(false);
//       });
//   };

//   // Handle nested input changes
//   const handleChange = (e, section, subsection) => {
//     const { name, value } = e.target;
//     if (section && subsection) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [subsection]: {
//             ...prev[section][subsection],
//             [name]: value
//           }
//         }
//       }));
//     } else if (section) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [name]: value
//         }
//       }));
//     } else {
//       setLoanData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   // Handle file uploads
//   const handleFileChange = e => {
//     const { name, files: fileList } = e.target;
//     setFiles(prev => ({ ...prev, [name]: fileList[0] }));
//   };

//   // Handle form submission
//   const handleSubmit = e => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     // Validate files
//     for (const [key, file] of Object.entries(files)) {
//       if (!file) {
//         setError(`Please upload: ${key}`);
//         setLoading(false);
//         return;
//       }
//     }

//     const formData = new FormData();
//     formData.append('loanData', JSON.stringify(loanData));
//     Object.entries(files).forEach(([key, file]) => formData.append(key, file));

//     axios.post('http://localhost:8081/addLoanData', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     })
//       .then(() => {
//         setSuccess('Loan application submitted successfully!');
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to submit loan.');
//         setLoading(false);
//       });
//   };

//   return (
//     <div className="container mt-5 mb-5">
//       <h2 className="text-center mb-4">Apply for a Loan</h2>

//       {error && <div className="alert alert-danger">{error}</div>}
//       {success && <div className="alert alert-success">{success}</div>}

//       <div className="mb-3">
//         <label className="form-label">Select Customer</label>
//         <select
//           className="form-select"
//           value={selectedCustomer?.customerID || ''}
//           onChange={e => handleCustomerSelect(e.target.value)}
//         >
//           <option value="">-- Select Customer --</option>
//           {customers.map(c => (
//             <option key={c.customerID} value={c.customerID}>
//               {c.customerID} 
//             </option>
//           ))}
//         </select>
//       </div>

//       {loading ? <p>Loading customer details...</p> : selectedCustomer && (
//         <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

//           {/* Basic Details */}
//           <h5>Basic Details</h5>
//           <div className="row">
//             {['customerID', 'customerName', 'dateOfBirth', 'requiredTenure', 'customerGender', 'additionalMobileNumber', 'amountPaidForHome', 'totalLoanRequired'].map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label>{field}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' : (field.toLowerCase().includes('amount') || field.toLowerCase().includes('total') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData[field] || ''}
//                   onChange={handleChange}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Family Details */}
//           <h5 className="mt-4">Family Details</h5>
//           <div className="row">
//             {Object.keys(loanData.familydependentInfo).map(field => (
//               <div className="col-md-4 mb-3" key={field}>
//                 <label>{field}</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name={field}
//                   value={loanData.familydependentInfo[field] || ''}
//                   onChange={e => handleChange(e, 'familydependentInfo')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Account Details */}
//           <h5 className="mt-4">Account Details</h5>
//           <div className="row">
//             {Object.keys(loanData.accountdetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label>{field}</label>
//                 <input
//                   type={field === 'accountBalance' ? 'number' : 'text'}
//                   className="form-control"
//                   name={field}
//                   value={loanData.accountdetails[field] || ''}
//                   onChange={e => handleChange(e, 'accountdetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Guarantor Details */}
//           <h5 className="mt-4">Guarantor Details</h5>
//           <div className="row">
//             {Object.keys(loanData.guarantordetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label>{field}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' : (field.toLowerCase().includes('number') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData.guarantordetails[field] || ''}
//                   onChange={e => handleChange(e, 'guarantordetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Upload Files */}
//           <h5 className="mt-4">Upload Documents</h5>
//           {Object.keys(files).map(key => (
//             <div className="mb-3" key={key}>
//               <label>{key}</label>
//               <input
//                 type="file"
//                 name={key}
//                 accept="image/*,.pdf"
//                 className="form-control"
//                 onChange={handleFileChange}
//                 required
//               />
//             </div>
//           ))}

//           <button type="submit" className="btn btn-primary w-100 mt-3">
//             {loading ? 'Submitting...' : 'Apply Loan'}
//           </button>
//         </form>
//       )}
//     </div>
//   );
// }

// export default ApplyLoan;


//1. ////////////////////////////////////////////////////////////////////////////////
// import React, { useState, useEffect } from 'react'; 
// import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function ApplyLoan() {
//   const [customers, setCustomers] = useState([]);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);

//   const [loanData, setLoanData] = useState({
//     customerID: '',
//     customerName: '',
//     dateOfBirth: '',
//     requiredTenure: '',
//     customerGender: '',
//     additionalMobileNumber: '',
//     amountPaidForHome: '',
//     totalLoanRequired: '',
//     loanStatus: 'Pending',
//     familydependentInfo: {
//       noOfFamilyMember: '',
//       noOfChild: '',
//       maritalStatus: '',
//       dependentMember: '',
//       familyIncome: ''
//     },
//     customerAddress: {
//       permanentAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       },
//       localAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       }
//     },
//     accountdetails: {
//       accountType: '',
//       accountBalance: '',
//       accountHolderName: '',
//       accountStatus: '',
//       accountNumber: ''
//     },
//     guarantordetails: {
//       guarantorName: '',
//       guarantorDateOfBirth: '',
//       guarantorRelationshipWithCustomer: '',
//       guarantorMobileNumber: '',
//       guarantorAdharCardNo: '',
//       guarantorMortgageDetails: '',
//       guarantorJobDetails: '',
//       guarantorLocalAddress: '',
//       guarantorPermanentAddress: ''
//     }
//   });

//   const [files, setFiles] = useState({
//     addressProof: null,
//     panCard: null,
//     aadharCard: null,
//     photo: null,
//     signature: null,
//     bankCheque: null,
//     salarySlips: null,
//     incomeTax: null
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   // Fetch all customers
//   useEffect(() => {
//     axios.get('http://localhost:8081/getAll')
//       .then(res => {
//         setCustomers(res.data);
//       })
//       .catch(() => setError('Failed to fetch customers.'));
//   }, []);

//   // Handle customer selection
//   const handleCustomerSelect = customerId => {
//     if (!customerId) {
//       setSelectedCustomer(null);
//       return;
//     }
//     setLoading(true);
//     axios.get(`http://localhost:8081/getSingle/${customerId}`)
//       .then(res => {
//         const customer = res.data;
//         setSelectedCustomer(customer);

//         setLoanData(prev => ({
//           ...prev,
//           customerID: customer.customerID || '',
//           customerName: customer.customerName || customer.name || '',
//           dateOfBirth: customer.dateOfBirth || '',
//           requiredTenure: customer.requiredTenure || '',
//           customerGender: customer.customerGender || '',
//           additionalMobileNumber: customer.additionalMobileNumber || '',
//           amountPaidForHome: customer.amountPaidForHome || '',
//           totalLoanRequired: customer.totalLoanRequired || '',
//           familydependentInfo: { ...prev.familydependentInfo, ...customer.familydependentInfo },
//           accountdetails: { ...prev.accountdetails, ...customer.accountdetails },
//           guarantordetails: { ...prev.guarantordetails, ...customer.guarantordetails },
//           customerAddress: { ...prev.customerAddress, ...customer.customerAddress }
//         }));
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to fetch customer details.');
//         setLoading(false);
//       });
//   };

//   // Handle nested input changes
//   const handleChange = (e, section, subsection) => {
//     const { name, value } = e.target;
//     if (section && subsection) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [subsection]: {
//             ...prev[section][subsection],
//             [name]: value
//           }
//         }
//       }));
//     } else if (section) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [name]: value
//         }
//       }));
//     } else {
//       setLoanData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   // Handle file uploads
//   const handleFileChange = e => {
//     const { name, files: fileList } = e.target;
//     setFiles(prev => ({ ...prev, [name]: fileList[0] }));
//   };

//   // Handle form submission
//   const handleSubmit = e => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     // Validate files
//     for (const [key, file] of Object.entries(files)) {
//       if (!file) {
//         setError(`Please upload: ${key}`);
//         setLoading(false);
//         return;
//       }
//     }

//     const formData = new FormData();
//     formData.append('loanData', JSON.stringify(loanData));
//     Object.entries(files).forEach(([key, file]) => formData.append(key, file));

//     axios.post('http://localhost:8081/addLoanData', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     })
//       .then(() => {
//         setSuccess('Loan application submitted successfully!');
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to submit loan.');
//         setLoading(false);
//       });
//   };

//   return (
//     <div className="container mt-5 mb-5">
//       <h2 className="text-center mb-4 text-primary fw-bold">🏦 Apply for a Loan</h2>

//       {error && <div className="alert alert-danger shadow-sm">{error}</div>}
//       {success && <div className="alert alert-success shadow-sm">{success}</div>}

//       {/* Customer Selector */}
//       <div className="card shadow-sm border-0 mb-4">
//         <div className="card-body">
//           <label className="form-label fw-semibold">Select Customer</label>
//           <select
//             className="form-select form-select-lg"
//             value={selectedCustomer?.customerID || ''}
//             onChange={e => handleCustomerSelect(e.target.value)}
//           >
//             <option value="">-- Select Customer --</option>
//             {customers.map(c => (
//               <option key={c.customerID} value={c.customerID}>
//                 {c.customerID} - {c.customerName || c.firstName + " " + c.lastName}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Loan Form */}
//       {loading ? (
//         <div className="text-center p-4">
//           <div className="spinner-border text-primary" role="status"></div>
//           <p className="mt-2">Loading customer details...</p>
//         </div>
//       ) : selectedCustomer && (
//         <form onSubmit={handleSubmit} className="card p-4 shadow-lg border-0">

//           {/* Basic Details */}
//           <h5 className="fw-bold text-secondary mb-3">👤 Basic Details</h5>
//           <div className="row">
//             {['customerID', 'customerName', 'dateOfBirth', 'requiredTenure', 'customerGender', 'additionalMobileNumber', 'amountPaidForHome', 'totalLoanRequired'].map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{field}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' : (field.toLowerCase().includes('amount') || field.toLowerCase().includes('total') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData[field] || ''}
//                   onChange={handleChange}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Family Details */}
//           <h5 className="fw-bold text-secondary mt-4">👨‍👩‍👧 Family Details</h5>
//           <div className="row">
//             {Object.keys(loanData.familydependentInfo).map(field => (
//               <div className="col-md-4 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{field}</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name={field}
//                   value={loanData.familydependentInfo[field] || ''}
//                   onChange={e => handleChange(e, 'familydependentInfo')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Account Details */}
//           <h5 className="fw-bold text-secondary mt-4">💳 Account Details</h5>
//           <div className="row">
//             {Object.keys(loanData.accountdetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{field}</label>
//                 <input
//                   type={field === 'accountBalance' ? 'number' : 'text'}
//                   className="form-control"
//                   name={field}
//                   value={loanData.accountdetails[field] || ''}
//                   onChange={e => handleChange(e, 'accountdetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Guarantor Details */}
//           <h5 className="fw-bold text-secondary mt-4">🧾 Guarantor Details</h5>
//           <div className="row">
//             {Object.keys(loanData.guarantordetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{field}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' : (field.toLowerCase().includes('number') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData.guarantordetails[field] || ''}
//                   onChange={e => handleChange(e, 'guarantordetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Upload Files */}
//           <h5 className="fw-bold text-secondary mt-4">📂 Upload Documents</h5>
//           {Object.keys(files).map(key => (
//             <div className="mb-3" key={key}>
//               <label className="form-label fw-semibold">{key}</label>
//               <input
//                 type="file"
//                 name={key}
//                 accept="image/*,.pdf"
//                 className="form-control"
//                 onChange={handleFileChange}
//                 required
//               />
//             </div>
//           ))}

//           <button type="submit" className="btn btn-primary w-100 mt-3">
//             {loading ? 'Submitting...' : '🚀 Apply Loan'}
//           </button>
//         </form>
//       )}
//     </div>
//   );
// }

// export default ApplyLoan;

// 2.///////////////////////////////////////////////////////////////////////////////////////

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // ✅ Helper to format field names → Title Case
// const formatLabel = (label) => {
//   return label
//     .replace(/([A-Z])/g, " $1")   // add space before capital letters
//     .replace(/_/g, " ")           // replace underscores with spaces
//     .replace(/\s+/g, " ")         // remove extra spaces
//     .trim()
//     .replace(/^\w/, (c) => c.toUpperCase()); // capitalize first letter
// };

// function ApplyLoan() {
//   const [customers, setCustomers] = useState([]);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);

//   const [loanData, setLoanData] = useState({
//     customerID: '',
//     customerName: '',
//     dateOfBirth: '',
//     requiredTenure: '',
//     customerGender: '',
//     additionalMobileNumber: '',
//     amountPaidForCar: '',
//     totalLoanRequired: '',
//     loanStatus: 'Pending',
//     familydependentInfo: {
//       noOfFamilyMember: '',
//       noOfChild: '',
//       maritalStatus: '',
//       dependentMember: '',
//       familyIncome: ''
//     },
//     customerAddress: {
//       permanentAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       },
//       localAddress: {
//         areaname: '',
//         cityname: '',
//         district: '',
//         state: '',
//         pincode: '',
//         houseNumber: '',
//         streetName: ''
//       }
//     },
//     accountdetails: {
//       accountType: '',
//       accountBalance: '',
//       accountHolderName: '',
//       accountStatus: '',
//       accountNumber: ''
//     },
//     guarantordetails: {
//       guarantorName: '',
//       guarantorDateOfBirth: '',
//       guarantorRelationshipWithCustomer: '',
//       guarantorMobileNumber: '',
//       guarantorAdharCardNo: '',
//       guarantorMortgageDetails: '',
//       guarantorJobDetails: '',
//       guarantorLocalAddress: '',
//       guarantorPermanentAddress: ''
//     }
//   });

//   const [files, setFiles] = useState({
//     addressProof: null,
//     panCard: null,
//     aadharCard: null,
//     photo: null,
//     signature: null,
//     bankCheque: null,
//     salarySlips: null,
//     incomeTax: null
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   // Fetch all customers
//   useEffect(() => {
//     axios.get('http://localhost:8081/getAll')
//       .then(res => setCustomers(res.data))
//       .catch(() => setError('Failed to fetch customers.'));
//   }, []);

//   // Handle customer selection
//   const handleCustomerSelect = customerId => {
//     if (!customerId) {
//       setSelectedCustomer(null);
//       return;
//     }
//     setLoading(true);
//     axios.get(`http://localhost:8081/getSingle/${customerId}`)
//       .then(res => {
//         const customer = res.data;
//         setSelectedCustomer(customer);

//         setLoanData(prev => ({
//           ...prev,
//           customerID: customer.customerID || '',
//           customerName: customer.customerName || customer.name || '',
//           dateOfBirth: customer.dateOfBirth || '',
//           requiredTenure: customer.requiredTenure || '',
//           customerGender: customer.customerGender || '',
//           additionalMobileNumber: customer.additionalMobileNumber || '',
//           amountPaidForCar: customer.amountPaidForCar || '',
//           totalLoanRequired: customer.totalLoanRequired || '',
//           familydependentInfo: { ...prev.familydependentInfo, ...customer.familydependentInfo },
//           accountdetails: { ...prev.accountdetails, ...customer.accountdetails },
//           guarantordetails: { ...prev.guarantordetails, ...customer.guarantordetails },
//           customerAddress: { ...prev.customerAddress, ...customer.customerAddress }
//         }));
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to fetch customer details.');
//         setLoading(false);
//       });
//   };

//   // Handle nested input changes
//   const handleChange = (e, section, subsection) => {
//     const { name, value } = e.target;
//     if (section && subsection) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [subsection]: {
//             ...prev[section][subsection],
//             [name]: value
//           }
//         }
//       }));
//     } else if (section) {
//       setLoanData(prev => ({
//         ...prev,
//         [section]: {
//           ...prev[section],
//           [name]: value
//         }
//       }));
//     } else {
//       setLoanData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   // Handle file uploads
//   const handleFileChange = e => {
//     const { name, files: fileList } = e.target;
//     setFiles(prev => ({ ...prev, [name]: fileList[0] }));
//   };

//   // Handle form submission
//   const handleSubmit = e => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     // Validate files
//     for (const [key, file] of Object.entries(files)) {
//       if (!file) {
//         setError(`Please upload: ${formatLabel(key)}`);
//         setLoading(false);
//         return;
//       }
//     }

//     const formData = new FormData();
//     formData.append('loanData', JSON.stringify(loanData));
//     Object.entries(files).forEach(([key, file]) => formData.append(key, file));

//     axios.post('http://localhost:8081/addLoanData', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     })
//       .then(() => {
//         setSuccess('Loan application submitted successfully!');
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to submit loan.');
//         setLoading(false);
//       });
//   };

//   return (
//     <div className="container mt-5 mb-5">
//       <h2 className="text-center mb-4 text-primary fw-bold">🏦 Apply for a Loan</h2>

//       {error && <div className="alert alert-danger shadow-sm">{error}</div>}
//       {success && <div className="alert alert-success shadow-sm">{success}</div>}

//       {/* Customer Selector */}
//       <div className="card shadow-sm border-0 mb-4">
//         <div className="card-body">
//           <label className="form-label fw-semibold">Select Customer</label>
//           <select
//             className="form-select form-select-lg"
//             value={selectedCustomer?.customerID || ''}
//             onChange={e => handleCustomerSelect(e.target.value)}
//           >
//             <option value="">-- Select Customer --</option>
//             {customers.map(c => (
//               <option key={c.customerID} value={c.customerID}>
//                 {c.customerID} - {c.customerName || c.firstName + " " + c.lastName}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Loan Form */}
//       {loading ? (
//         <div className="text-center p-4">
//           <div className="spinner-border text-primary" role="status"></div>
//           <p className="mt-2">Loading customer details...</p>
//         </div>
//       ) : selectedCustomer && (
//         <form onSubmit={handleSubmit} className="card p-4 shadow-lg border-0">

//           {/* Basic Details */}
//           <h5 className="fw-bold text-secondary mb-3">👤 Basic Details</h5>
//           <div className="row">
//             {['customerID', 'customerName', 'dateOfBirth', 'requiredTenure', 'customerGender', 'additionalMobileNumber', 'amountPaidForCar', 'totalLoanRequired'].map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{formatLabel(field)}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' :
//                         (field.toLowerCase().includes('amount') || field.toLowerCase().includes('total') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData[field] || ''}
//                   onChange={handleChange}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Family Details */}
//           <h5 className="fw-bold text-secondary mt-4">👨‍👩‍👧 Family Details</h5>
//           <div className="row">
//             {Object.keys(loanData.familydependentInfo).map(field => (
//               <div className="col-md-4 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{formatLabel(field)}</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name={field}
//                   value={loanData.familydependentInfo[field] || ''}
//                   onChange={e => handleChange(e, 'familydependentInfo')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Account Details */}
//           <h5 className="fw-bold text-secondary mt-4">💳 Account Details</h5>
//           <div className="row">
//             {Object.keys(loanData.accountdetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{formatLabel(field)}</label>
//                 <input
//                   type={field === 'accountBalance' ? 'number' : 'text'}
//                   className="form-control"
//                   name={field}
//                   value={loanData.accountdetails[field] || ''}
//                   onChange={e => handleChange(e, 'accountdetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Guarantor Details */}
//           <h5 className="fw-bold text-secondary mt-4">🧾 Guarantor Details</h5>
//           <div className="row">
//             {Object.keys(loanData.guarantordetails).map(field => (
//               <div className="col-md-6 mb-3" key={field}>
//                 <label className="form-label fw-semibold">{formatLabel(field)}</label>
//                 <input
//                   type={field.toLowerCase().includes('date') ? 'date' :
//                         (field.toLowerCase().includes('number') ? 'number' : 'text')}
//                   className="form-control"
//                   name={field}
//                   value={loanData.guarantordetails[field] || ''}
//                   onChange={e => handleChange(e, 'guarantordetails')}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Upload Files */}
//           <h5 className="fw-bold text-secondary mt-4">📂 Upload Documents</h5>
//           {Object.keys(files).map(key => (
//             <div className="mb-3" key={key}>
//               <label className="form-label fw-semibold">{formatLabel(key)}</label>
//               <input
//                 type="file"
//                 name={key}
//                 accept="image/*,.pdf"
//                 className="form-control"
//                 onChange={handleFileChange}
//                 required
//               />
//             </div>
//           ))}

//           <button type="submit" className="btn btn-primary w-100 mt-3">
//             {loading ? 'Submitting...' : '🚀 Apply Loan'}
//           </button>
//         </form>
//       )}
//     </div>
//   );
// }

// export default ApplyLoan;

//3. //////////////////////////////////////////////////////////////////

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

// Helper to format field names → Title Case
const formatLabel = (label) => {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase());
};

function ApplyLoan() {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [loanData, setLoanData] = useState({
    customerID: '',
    customerName: '',
    dateOfBirth: '',
    requiredTenure: '',
    customerGender: '',
    additionalMobileNumber: '',
    amountPaidForCar: '',
    totalLoanRequired: '',
    loanStatus: 'Pending',
    familydependentInfo: {
      noOfFamilyMember: '',
      noOfChild: '',
      maritalStatus: '',
      dependentMember: '',
      familyIncome: ''
    },
    customerAddress: {
      permanentAddress: {
        areaname: '',
        cityname: '',
        district: '',
        state: '',
        pincode: '',
        houseNumber: '',
        streetName: ''
      },
      localAddress: {
        areaname: '',
        cityname: '',
        district: '',
        state: '',
        pincode: '',
        houseNumber: '',
        streetName: ''
      }
    },
    accountdetails: {
      accountType: '',
      accountBalance: '',
      accountHolderName: '',
      accountStatus: '',
      accountNumber: ''
    },
    guarantordetails: {
      guarantorName: '',
      guarantorDateOfBirth: '',
      guarantorRelationshipWithCustomer: '',
      guarantorMobileNumber: '',
      guarantorAdharCardNo: '',
      guarantorMortgageDetails: '',
      guarantorJobDetails: '',
      guarantorLocalAddress: '',
      guarantorPermanentAddress: ''
    }
  });

  const [files, setFiles] = useState({
    addressProof: null,
    panCard: null,
    aadharCard: null,
    photo: null,
    signature: null,
    bankCheque: null,
    salarySlips: null,
    incomeTax: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch all customers
  useEffect(() => {
    axios.get('http://localhost:8081/getAll')
      .then(res => setCustomers(res.data))
      .catch(() => setError('Failed to fetch customers.'));
  }, []);

  // Handle customer selection
  const handleCustomerSelect = customerId => {
    if (!customerId) {
      setSelectedCustomer(null);
      return;
    }
    setLoading(true);
    axios.get(`http://localhost:8081/getSingle/${customerId}`)
      .then(res => {
        const customer = res.data;
        setSelectedCustomer(customer);
        setLoanData(prev => ({
          ...prev,
          customerID: customer.customerID || '',
          customerName: customer.customerName || customer.name || '',
          dateOfBirth: customer.dateOfBirth || '',
          requiredTenure: customer.requiredTenure || '',
          customerGender: customer.customerGender || '',
          additionalMobileNumber: customer.additionalMobileNumber || '',
          amountPaidForCar: customer.amountPaidForCar || '',
          totalLoanRequired: customer.totalLoanRequired || '',
          familydependentInfo: { ...prev.familydependentInfo, ...customer.familydependentInfo },
          accountdetails: { ...prev.accountdetails, ...customer.accountdetails },
          guarantordetails: { ...prev.guarantordetails, ...customer.guarantordetails },
          customerAddress: { ...prev.customerAddress, ...customer.customerAddress }
        }));
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch customer details.');
        setLoading(false);
      });
  };

  const handleChange = (e, section, subsection) => {
    const { name, value } = e.target;
    if (section && subsection) {
      setLoanData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [subsection]: {
            ...prev[section][subsection],
            [name]: value
          }
        }
      }));
    } else if (section) {
      setLoanData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [name]: value
        }
      }));
    } else {
      setLoanData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = e => {
    const { name, files: fileList } = e.target;
    setFiles(prev => ({ ...prev, [name]: fileList[0] }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    for (const [key, file] of Object.entries(files)) {
      if (!file) {
        setError(`Please upload: ${formatLabel(key)}`);
        setLoading(false);
        return;
      }
    }

    const formData = new FormData();
    formData.append('loanData', JSON.stringify(loanData));
    Object.entries(files).forEach(([key, file]) => formData.append(key, file));

    axios.post('http://localhost:8081/addLoanData', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
      .then(() => {
        setSuccess('Loan application submitted successfully!');
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to submit loan.');
        setLoading(false);
      });
  };

  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-center mb-4 text-primary fw-bold">🏦 Apply for a Loan</h2>

      {error && <div className="alert alert-danger shadow-sm">{error}</div>}
      {success && <div className="alert alert-success shadow-sm">{success}</div>}

      {/* Customer Selector */}
      <div className="card shadow-sm border-0 mb-4 p-3">
        <label className="form-label fw-semibold">Select Customer</label>
        <select
          className="form-select form-select-lg"
          value={selectedCustomer?.customerID || ''}
          onChange={e => handleCustomerSelect(e.target.value)}
        >
          <option value="">-- Select Customer --</option>
          {customers.map(c => (
            <option key={c.customerID} value={c.customerID}>
              {c.customerID} - {c.customerName || c.firstName + " " + c.lastName}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading customer details...</p>
        </div>
      ) : selectedCustomer && (
        <form onSubmit={handleSubmit} className="card shadow-lg border-0 p-4">

          {/* Basic Details */}
          <h5 className="fw-bold text-secondary mb-3">👤 Basic Details</h5>
          <div className="row g-3">
            {['customerID', 'customerName', 'dateOfBirth', 'requiredTenure', 'customerGender', 'additionalMobileNumber', 'amountPaidForCar', 'totalLoanRequired'].map(field => (
              <div className="col-md-6" key={field}>
                <label className="form-label fw-semibold">{formatLabel(field)}</label>
                <input
                  type={field.toLowerCase().includes('date') ? 'date' :
                        (field.toLowerCase().includes('amount') || field.toLowerCase().includes('total') ? 'number' : 'text')}
                  className="form-control shadow-sm"
                  name={field}
                  value={loanData[field] || ''}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          {/* Family Details */}
          <h5 className="fw-bold text-secondary mt-4">👨‍👩‍👧 Family Details</h5>
          <div className="row g-3">
            {Object.keys(loanData.familydependentInfo).map(field => (
              <div className="col-md-4" key={field}>
                <label className="form-label fw-semibold">{formatLabel(field)}</label>
                <input
                  type="text"
                  className="form-control shadow-sm"
                  name={field}
                  value={loanData.familydependentInfo[field] || ''}
                  onChange={e => handleChange(e, 'familydependentInfo')}
                />
              </div>
            ))}
          </div>

          {/* Account Details */}
          <h5 className="fw-bold text-secondary mt-4">💳 Account Details</h5>
          <div className="row g-3">
            {Object.keys(loanData.accountdetails).map(field => (
              <div className="col-md-6" key={field}>
                <label className="form-label fw-semibold">{formatLabel(field)}</label>
                <input
                  type={field === 'accountBalance' ? 'number' : 'text'}
                  className="form-control shadow-sm"
                  name={field}
                  value={loanData.accountdetails[field] || ''}
                  onChange={e => handleChange(e, 'accountdetails')}
                />
              </div>
            ))}
          </div>

          {/* Guarantor Details */}
          <h5 className="fw-bold text-secondary mt-4">🧾 Guarantor Details</h5>
          <div className="row g-3">
            {Object.keys(loanData.guarantordetails).map(field => (
              <div className="col-md-6" key={field}>
                <label className="form-label fw-semibold">{formatLabel(field)}</label>
                <input
                  type={field.toLowerCase().includes('date') ? 'date' :
                        (field.toLowerCase().includes('number') ? 'number' : 'text')}
                  className="form-control shadow-sm"
                  name={field}
                  value={loanData.guarantordetails[field] || ''}
                  onChange={e => handleChange(e, 'guarantordetails')}
                />
              </div>
            ))}
          </div>

          {/* Upload Documents */}
          <h5 className="fw-bold text-secondary mt-4">📂 Upload Documents</h5>
          <div className="row g-3">
            {Object.keys(files).map(key => (
              <div className="col-md-6" key={key}>
                <label className="form-label fw-semibold">{formatLabel(key)}</label>
                <input
                  type="file"
                  name={key}
                  accept="image/*,.pdf"
                  className="form-control shadow-sm"
                  onChange={handleFileChange}
                  required
                />
              </div>
            ))}
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-4 shadow-sm">
            {loading ? 'Submitting...' : '🚀 Apply Loan'}
          </button>
        </form>
      )}
    </div>
  );
}

export default ApplyLoan;
