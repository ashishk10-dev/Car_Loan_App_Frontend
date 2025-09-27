

import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function EmployeeForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Build employee JSON object with exact Java field names
      const empDetailsObj = {
        empFirstName: data.empFirstName,
        empLastName: data.empLastName,
        empEmail: data.empEmail,
        empSalary: parseFloat(data.empSalary),
        empAge: parseInt(data.empAge),
        userType: data.userType,
        dateOfBirth: data.dateOfBirth
      };

      // Append employee data JSON
      formData.append('empData', JSON.stringify(empDetailsObj));

      // Attach image and PAN card
      formData.append('empImage', data.empImage[0]);
      formData.append('empPancard', data.empPancard[0]);

      // Send to backend
      const response = await axios.post('http://localhost:8086/addEmpData', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.status === 201) {
        alert('Employee saved successfully!');
        reset();
      } else {
        alert('Failed to save employee.');
      }

    } catch (error) {
      console.error('Error:', error);
      alert('Error while submitting form!');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary text-center mb-4">Add New Employee</h2>

      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">

        <div className="form-group mb-3">
          <label>First Name</label>
          <input type="text" className="form-control"
            {...register('empFirstName', { required: true })} />
          {errors.empFirstName && <span className="text-danger">First name is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Last Name</label>
          <input type="text" className="form-control"
            {...register('empLastName', { required: true })} />
          {errors.empLastName && <span className="text-danger">Last name is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Email</label>
          <input type="email" className="form-control"
            {...register('empEmail', { required: true })} />
          {errors.empEmail && <span className="text-danger">Email is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Salary</label>
          <input type="number" step="0.01" className="form-control"
            {...register('empSalary', { required: true })} />
          {errors.empSalary && <span className="text-danger">Salary is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Age</label>
          <input type="number" className="form-control"
            {...register('empAge', { required: true })} />
          {errors.empAge && <span className="text-danger">Age is required</span>}
        </div>

        {/* <div className="form-group mb-3">
          <label>User Type</label>
          <input type="text" className="form-control"
            {...register('userType', { required: true })} />
          {errors.userType && <span className="text-danger">User type is required</span>}
        </div> */}

        <div className="form-group mb-3">
  <label>User Type</label>
  <select className="form-control" {...register('userType', { required: true })}>
    <option value="">Select User Type</option>
    <option value="OE">OE</option>
    <option value="RE">RE</option>
    <option value="ADMIN">ADMIN</option>
    <option value="AH">AH</option>
    <option value="CRM">CRM</option>
  </select>
  {errors.userType && <span className="text-danger">User type is required</span>}
</div>


        <div className="form-group mb-3">
          <label>Date of Birth</label>
          <input type="date" className="form-control"
            {...register('dateOfBirth', { required: true })} />
          {errors.dateOfBirth && <span className="text-danger">DOB is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Upload Profile Photo</label>
          <input type="file" className="form-control"
            accept="image/*"
            {...register('empImage', { required: true })} />
          {errors.empImage && <span className="text-danger">Image is required</span>}
        </div>

        <div className="form-group mb-3">
          <label>Upload PAN Card</label>
          <input type="file" className="form-control"
            accept=".pdf,.jpg,.jpeg,.png"
            {...register('empPancard', { required: true })} />
          {errors.empPancard && <span className="text-danger">PAN card is required</span>}
        </div>

        <div className="form-group text-center">
          <button type="submit" className="btn btn-success px-5">Save Employee</button>
        </div>

      </form>
    </div>
  );
}

export default EmployeeForm;

// 1./////////////////////////////////////////////////////////////////////////////////////

// import React from 'react';
// import { useForm } from 'react-hook-form';
// import axios from 'axios';

// function EmployeeForm() {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm();

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();

//       const empDetailsObj = {
//         empFirstName: data.empFirstName,
//         empLastName: data.empLastName,
//         empEmail: data.empEmail,
//         empSalary: parseFloat(data.empSalary),
//         empAge: parseInt(data.empAge),
//         userType: data.userType,
//         dateOfBirth: data.dateOfBirth
//       };

//       formData.append('empData', JSON.stringify(empDetailsObj));
//       formData.append('empImage', data.empImage[0]);
//       formData.append('empPancard', data.empPancard[0]);

//       const response = await axios.post('http://localhost:8086/addEmpData', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       if (response.status === 201) {
//         alert('Employee saved successfully!');
//         reset();
//       } else {
//         alert('Failed to save employee.');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Error while submitting form!');
//     }
//   };

//   return (
//     <div 
//       className="d-flex justify-content-center align-items-start"
//       style={{ minHeight: "100%", width: "100%", overflowY: "auto", padding: "20px", background: "#f8f9fa" }}
//     >
//       <div className="card shadow-lg w-100" style={{ maxWidth: "700px" }}>
//         <div className="card-header bg-primary text-white text-center">
//           <h4 className="mb-0">Add New Employee</h4>
//         </div>
//         <div className="card-body" style={{ maxHeight: "80vh", overflowY: "auto" }}>
//           <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
            
//             <div className="form-group mb-3">
//               <label>First Name</label>
//               <input type="text" className="form-control"
//                 {...register('empFirstName', { required: true })} />
//               {errors.empFirstName && <span className="text-danger">First name is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Last Name</label>
//               <input type="text" className="form-control"
//                 {...register('empLastName', { required: true })} />
//               {errors.empLastName && <span className="text-danger">Last name is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Email</label>
//               <input type="email" className="form-control"
//                 {...register('empEmail', { required: true })} />
//               {errors.empEmail && <span className="text-danger">Email is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Salary</label>
//               <input type="number" step="0.01" className="form-control"
//                 {...register('empSalary', { required: true })} />
//               {errors.empSalary && <span className="text-danger">Salary is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Age</label>
//               <input type="number" className="form-control"
//                 {...register('empAge', { required: true })} />
//               {errors.empAge && <span className="text-danger">Age is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>User Type</label>
//               <select className="form-control" {...register('userType', { required: true })}>
//                 <option value="">Select User Type</option>
//                 <option value="OE">OE</option>
//                 <option value="RE">RE</option>
//                 <option value="ADMIN">ADMIN</option>
//                 <option value="AH">AH</option>
//                 <option value="CM">CM</option>
//               </select>
//               {errors.userType && <span className="text-danger">User type is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Date of Birth</label>
//               <input type="date" className="form-control"
//                 {...register('dateOfBirth', { required: true })} />
//               {errors.dateOfBirth && <span className="text-danger">DOB is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Upload Profile Photo</label>
//               <input type="file" className="form-control"
//                 accept="image/*"
//                 {...register('empImage', { required: true })} />
//               {errors.empImage && <span className="text-danger">Image is required</span>}
//             </div>

//             <div className="form-group mb-3">
//               <label>Upload PAN Card</label>
//               <input type="file" className="form-control"
//                 accept=".pdf,.jpg,.jpeg,.png"
//                 {...register('empPancard', { required: true })} />
//               {errors.empPancard && <span className="text-danger">PAN card is required</span>}
//             </div>

//             <div className="form-group text-center">
//               <button type="submit" className="btn btn-success px-5">Save Employee</button>
//             </div>

//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EmployeeForm;
