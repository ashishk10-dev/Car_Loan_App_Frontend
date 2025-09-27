// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function ViewEmployee() {
//   const [employees, setEmployees] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [editedData, setEditedData] = useState({});
//   const [empImage, setEmpImage] = useState(null);
//   const [empPancard, setEmpPancard] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = () => {
//     axios.get("http://localhost:8086/viewEmployeesAPI")
//       .then((res) => setEmployees(res.data))
//       .catch((err) => console.error("Error fetching data", err));
//   };

//   const deleteEmployee = (empId) => {
//     if (window.confirm("Are you sure you want to delete this employee?")) {
//       axios.delete(`http://localhost:8086/deleteEmployee/${empId}`)
//         .then(() => {
//           alert("Deleted");
//           fetchEmployees();
//         })
//         .catch(err => console.error(err));
//     }
//   };

//   const startEditing = (emp) => {
//     setEditingId(emp.empId);
//     setEditedData({ ...emp });
//     setEmpImage(null);
//     setEmpPancard(null);
//   };

//   const cancelEditing = () => {
//     setEditingId(null);
//     setEditedData({});
//     setEmpImage(null);
//     setEmpPancard(null);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditedData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     setEmpImage(e.target.files[0]);
//   };

//   const handlePancardChange = (e) => {
//     setEmpPancard(e.target.files[0]);
//   };

//   const saveChanges = () => {
//     const formData = new FormData();
//     formData.append("empDataJson", JSON.stringify(editedData));
//     if (empImage) formData.append("empImage", empImage);
//     if (empPancard) formData.append("empPancard", empPancard);

//     axios.put(`http://localhost:8086/updateEmployee/${editedData.empId}`, formData, {
//       headers: { "Content-Type": "multipart/form-data" }
//     })
//       .then(() => {
//         alert("Updated successfully");
//         cancelEditing();
//         fetchEmployees();
//       })
//       .catch(err => {
//         console.error("Update failed", err);
//         alert("Error updating employee.");
//       });
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4">Employee List</h2>
//       <table className="table table-bordered table-striped">
//         <thead className="table-dark">
//           <tr>
//             <th>Emp ID</th>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Salary</th>
//             <th>Age</th>
//             <th>Username</th>
//             <th>User Type</th>
//             <th>Image</th>
//             <th>PAN Card</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {employees.map(emp => (
//             <tr key={emp.empId}>
//               <td>{emp.empId}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="text" name="empFirstName" value={editedData.empFirstName || ''} onChange={handleChange} className="form-control" />
//               ) : emp.empFirstName}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="text" name="empLastName" value={editedData.empLastName || ''} onChange={handleChange} className="form-control" />
//               ) : emp.empLastName}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="email" name="empEmail" value={editedData.empEmail || ''} onChange={handleChange} className="form-control" />
//               ) : emp.empEmail}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="number" name="empSalary" value={editedData.empSalary || ''} onChange={handleChange} className="form-control" />
//               ) : emp.empSalary}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="number" name="empAge" value={editedData.empAge || ''} onChange={handleChange} className="form-control" />
//               ) : emp.empAge}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="text" name="username" value={editedData.username || ''} onChange={handleChange} className="form-control" />
//               ) : emp.username}</td>

//               <td>{editingId === emp.empId ? (
//                 <input type="text" name="userType" value={editedData.userType || ''} onChange={handleChange} className="form-control" />
//               ) : emp.userType}</td>

//               {/* Image */}
//               <td>
//                 {editingId === emp.empId ? (
//                   <>
//                     <input type="file" accept="image/*" onChange={handleImageChange} className="form-control mb-1" />
//                     {emp.empImage && (
//                       <img src={`data:image/jpeg;base64,${emp.empImage}`} alt="Emp" width="80" />
//                     )}
//                   </>
//                 ) : (
//                   emp.empImage ? (
//                     <img src={`data:image/jpeg;base64,${emp.empImage}`} alt="Emp" width="80" />
//                   ) : "No Image"
//                 )}
//               </td>

//               {/* PAN Card */}
//               <td>
//                 {editingId === emp.empId ? (
//                   <>
//                     <input type="file" accept="image/*" onChange={handlePancardChange} className="form-control mb-1" />
//                     {emp.empPancard && (
//                       <img src={`data:image/jpeg;base64,${emp.empPancard}`} alt="PAN" width="80" />
//                     )}
//                   </>
//                 ) : (
//                   emp.empPancard ? (
//                     <img src={`data:image/jpeg;base64,${emp.empPancard}`} alt="PAN" width="80" />
//                   ) : "No PAN"
//                 )}
//               </td>

//               {/* Actions */}
//               <td>
//                 {editingId === emp.empId ? (
//                   <>
//                     <button className="btn btn-success btn-sm me-2" onClick={saveChanges}>Submit</button>
//                     <button className="btn btn-secondary btn-sm" onClick={cancelEditing}>Cancel</button>
//                   </>
//                 ) : (
//                   <>
//                     <button className="btn btn-warning btn-sm me-2" onClick={() => startEditing(emp)}>Edit</button>
//                     <button className="btn btn-danger btn-sm" onClick={() => deleteEmployee(emp.empId)}>Delete</button>
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ViewEmployee;

//1.. /////////////////////////////////////////////////////////
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap-icons/font/bootstrap-icons.css';

// function ViewEmployee() {
//   const [employees, setEmployees] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [editedData, setEditedData] = useState({});
//   const [empImage, setEmpImage] = useState(null);
//   const [empPancard, setEmpPancard] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = () => {
//     axios.get("http://localhost:8086/viewEmployeesAPI")
//       .then((res) => setEmployees(res.data))
//       .catch((err) => console.error("Error fetching data", err));
//   };

//   const deleteEmployee = (empId) => {
//     if (window.confirm("Are you sure you want to delete this employee?")) {
//       axios.delete(`http://localhost:8086/deleteEmployee/${empId}`)
//         .then(() => {
//           alert("Deleted");
//           fetchEmployees();
//         })
//         .catch(err => console.error(err));
//     }
//   };

//   const startEditing = (emp) => {
//     setEditingId(emp.empId);
//     setEditedData({ ...emp });
//     setEmpImage(null);
//     setEmpPancard(null);
//   };

//   const cancelEditing = () => {
//     setEditingId(null);
//     setEditedData({});
//     setEmpImage(null);
//     setEmpPancard(null);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditedData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     setEmpImage(e.target.files[0]);
//   };

//   const handlePancardChange = (e) => {
//     setEmpPancard(e.target.files[0]);
//   };

//   const saveChanges = () => {
//     const formData = new FormData();
//     formData.append("empDataJson", JSON.stringify(editedData));
//     if (empImage) formData.append("empImage", empImage);
//     if (empPancard) formData.append("empPancard", empPancard);

//     axios.put(`http://localhost:8086/updateEmployee/${editedData.empId}`, formData, {
//       headers: { "Content-Type": "multipart/form-data" }
//     })
//       .then(() => {
//         alert("Updated successfully");
//         cancelEditing();
//         fetchEmployees();
//       })
//       .catch(err => {
//         console.error("Update failed", err);
//         alert("Error updating employee.");
//       });
//   };

//   return (
//     <div className="container-fluid mt-4">
//       <div className="card shadow-lg border-0 rounded-4">
//         <div className="card-header bg-primary text-white rounded-top-4 d-flex justify-content-between align-items-center">
//           <h4 className="mb-0"><i className="bi bi-people-fill me-2"></i>Employee List</h4>
//         </div>
//         <div className="card-body p-0">
//           <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
//             <table className="table table-hover align-middle mb-0">
//               <thead className="table-dark text-center">
//                 <tr>
//                   <th>Emp ID</th>
//                   <th>First Name</th>
//                   <th>Last Name</th>
//                   <th>Email</th>
//                   <th>Salary</th>
//                   <th>Age</th>
//                   <th>Username</th>
//                   <th>User Type</th>
//                   <th>Image</th>
//                   <th>PAN Card</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="text-center">
//                 {employees.map(emp => (
//                   <tr key={emp.empId}>
//                     <td>{emp.empId}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="text" name="empFirstName" value={editedData.empFirstName || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : <span className="fw-semibold">{emp.empFirstName}</span>}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="text" name="empLastName" value={editedData.empLastName || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : emp.empLastName}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="email" name="empEmail" value={editedData.empEmail || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : <span className="text-muted">{emp.empEmail}</span>}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="number" name="empSalary" value={editedData.empSalary || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : <span className="badge bg-success">₹{emp.empSalary}</span>}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="number" name="empAge" value={editedData.empAge || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : emp.empAge}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="text" name="username" value={editedData.username || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : <span className="text-secondary">@{emp.username}</span>}</td>

//                     <td>{editingId === emp.empId ? (
//                       <input type="text" name="userType" value={editedData.userType || ''} onChange={handleChange} className="form-control form-control-sm" />
//                     ) : <span className="badge bg-info text-dark">{emp.userType}</span>}</td>

//                     <td>
//                       {editingId === emp.empId ? (
//                         <>
//                           <input type="file" accept="image/*" onChange={handleImageChange} className="form-control form-control-sm mb-1" />
//                           {emp.empImage && <img src={`data:image/jpeg;base64,${emp.empImage}`} alt="Emp" className="rounded-circle border" width="50" />}
//                         </>
//                       ) : (
//                         emp.empImage ? <img src={`data:image/jpeg;base64,${emp.empImage}`} alt="Emp" className="rounded-circle border" width="50" /> : "No Image"
//                       )}
//                     </td>

//                     <td>
//                       {editingId === emp.empId ? (
//                         <>
//                           <input type="file" accept="image/*" onChange={handlePancardChange} className="form-control form-control-sm mb-1" />
//                           {emp.empPancard && <img src={`data:image/jpeg;base64,${emp.empPancard}`} alt="PAN" className="border rounded" width="70" />}
//                         </>
//                       ) : (
//                         emp.empPancard ? <img src={`data:image/jpeg;base64,${emp.empPancard}`} alt="PAN" className="border rounded" width="70" /> : "No PAN"
//                       )}
//                     </td>

//                     <td>
//                       {editingId === emp.empId ? (
//                         <>
//                           <button className="btn btn-success btn-sm me-2" onClick={saveChanges}><i className="bi bi-check-circle"></i> Submit</button>
//                           <button className="btn btn-secondary btn-sm" onClick={cancelEditing}><i className="bi bi-x-circle"></i> Cancel</button>
//                         </>
//                       ) : (
//                         <>
//                           <button className="btn btn-warning btn-sm me-2" onClick={() => startEditing(emp)}><i className="bi bi-pencil-square"></i> Edit</button>
//                           <button className="btn btn-danger btn-sm" onClick={() => deleteEmployee(emp.empId)}><i className="bi bi-trash"></i> Delete</button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ViewEmployee;

// 2..////////////////////////////////////////////////////////////////////
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function ViewEmployee() {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [empImage, setEmpImage] = useState(null);
  const [empPancard, setEmpPancard] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    axios.get("http://localhost:8086/viewEmployeesAPI")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Error fetching data", err));
  };

  const deleteEmployee = (empId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      axios.delete(`http://localhost:8086/deleteEmployee/${empId}`)
        .then(() => {
          alert("Deleted");
          fetchEmployees();
        })
        .catch(err => console.error(err));
    }
  };

  const startEditing = (emp) => {
    setEditingId(emp.empId);
    setEditedData({ ...emp });
    setEmpImage(null);
    setEmpPancard(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditedData({});
    setEmpImage(null);
    setEmpPancard(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setEmpImage(e.target.files[0]);
  };

  const handlePancardChange = (e) => {
    setEmpPancard(e.target.files[0]);
  };

  const saveChanges = () => {
    const formData = new FormData();
    formData.append("empDataJson", JSON.stringify(editedData));
    if (empImage) formData.append("empImage", empImage);
    if (empPancard) formData.append("empPancard", empPancard);

    axios.put(`http://localhost:8086/updateEmployee/${editedData.empId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(() => {
        alert("Updated successfully");
        cancelEditing();
        fetchEmployees();
      })
      .catch(err => {
        console.error("Update failed", err);
        alert("Error updating employee.");
      });
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white rounded-top-4 d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            <i className="bi bi-people-fill me-2"></i>Employee List
          </h4>
        </div>

        <div className="card-body p-0">
          <div
            className="table-responsive"
            style={{ maxHeight: "500px", overflowY: "auto", overflowX: "auto" }}
          >
            <table className="table table-striped table-bordered table-hover align-middle mb-0">
              <thead className="table-dark text-center sticky-top">
                <tr>
                  <th style={{ minWidth: "80px" }}>Emp ID</th>
                  <th style={{ minWidth: "120px" }}>First Name</th>
                  <th style={{ minWidth: "120px" }}>Last Name</th>
                  <th style={{ minWidth: "220px" }}>Email</th>
                  <th style={{ minWidth: "120px" }}>Salary</th>
                  <th style={{ minWidth: "80px" }}>Age</th>
                  <th style={{ minWidth: "150px" }}>Username</th>
                  <th style={{ minWidth: "120px" }}>User Type</th>
                  <th style={{ minWidth: "120px" }}>Image</th>
                  <th style={{ minWidth: "140px" }}>PAN Card</th>
                  <th style={{ minWidth: "160px" }}>Actions</th>
                </tr>
              </thead>

              <tbody className="text-center">
                {employees.map(emp => (
                  <tr key={emp.empId}>
                    <td>{emp.empId}</td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="text"
                          name="empFirstName"
                          value={editedData.empFirstName || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : (
                        <span className="fw-semibold">{emp.empFirstName}</span>
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="text"
                          name="empLastName"
                          value={editedData.empLastName || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : emp.empLastName}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="email"
                          name="empEmail"
                          value={editedData.empEmail || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : (
                        <span className="text-muted">{emp.empEmail}</span>
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="number"
                          name="empSalary"
                          value={editedData.empSalary || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : (
                        <span className="badge bg-success">₹{emp.empSalary}</span>
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="number"
                          name="empAge"
                          value={editedData.empAge || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : emp.empAge}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="text"
                          name="username"
                          value={editedData.username || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : (
                        <span className="text-secondary">@{emp.username}</span>
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <input
                          type="text"
                          name="userType"
                          value={editedData.userType || ''}
                          onChange={handleChange}
                          className="form-control form-control-sm"
                        />
                      ) : (
                        <span className="badge bg-info text-dark">{emp.userType}</span>
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="form-control form-control-sm mb-1"
                          />
                          {emp.empImage && (
                            <img
                              src={`data:image/jpeg;base64,${emp.empImage}`}
                              alt="Emp"
                              className="rounded-circle border"
                              width="50"
                            />
                          )}
                        </>
                      ) : emp.empImage ? (
                        <img
                          src={`data:image/jpeg;base64,${emp.empImage}`}
                          alt="Emp"
                          className="rounded-circle border"
                          width="50"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePancardChange}
                            className="form-control form-control-sm mb-1"
                          />
                          {emp.empPancard && (
                            <img
                              src={`data:image/jpeg;base64,${emp.empPancard}`}
                              alt="PAN"
                              className="border rounded"
                              width="70"
                            />
                          )}
                        </>
                      ) : emp.empPancard ? (
                        <img
                          src={`data:image/jpeg;base64,${emp.empPancard}`}
                          alt="PAN"
                          className="border rounded"
                          width="70"
                        />
                      ) : (
                        "No PAN"
                      )}
                    </td>

                    <td>
                      {editingId === emp.empId ? (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={saveChanges}
                          >
                            <i className="bi bi-check-circle"></i> Submit
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={cancelEditing}
                          >
                            <i className="bi bi-x-circle"></i> Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => startEditing(emp)}
                          >
                            <i className="bi bi-pencil-square"></i> Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteEmployee(emp.empId)}
                          >
                            <i className="bi bi-trash"></i> Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewEmployee;
