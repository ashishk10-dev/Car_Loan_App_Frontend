import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function AllEnquiry() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [formData, setFormData] = useState({});

  function postData(data) {
    axios.post("http://localhost:8081/createEnquiryAPI", data)
      .then(res => {
        if (res.status === 201) {
          alert("✅ Enquiry submitted successfully!");
          reset();
        } else {
          alert("⚠️ Error while saving data.");
        }
      })
      .catch(() => alert("❌ Submission failed. Server error."));
  }

  const formContainer = {
    maxWidth: '600px',
    margin: 'auto',
    padding: '30px',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
  };

  const labelStyle = {
    fontWeight: 'bold',
    marginBottom: '5px',
  };

  const inputStyle = {
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    width: '100%',
  };

  const errorStyle = {
    color: 'red',
    fontSize: '0.9rem',
    marginBottom: '10px',
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    border: 'none',
    color: 'white',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  return (
    <div style={formContainer}>
      <h2 className="text-center mb-4" style={{ color: '#007bff' }}>📝 Enquiry Form</h2>

      <form onSubmit={handleSubmit(postData)}>

        {/* First Name */}
        <label style={labelStyle}>First Name</label>
        <input type="text" {...register("firstName", { required: true })} placeholder="Enter first name" style={inputStyle} />
        {errors.firstName && <div style={errorStyle}>First Name is required</div>}

        {/* Last Name */}
        <label style={labelStyle}>Last Name</label>
        <input type="text" {...register("lastName", { required: true })} placeholder="Enter last name" style={inputStyle} />
        {errors.lastName && <div style={errorStyle}>Last Name is required</div>}

        {/* Age */}
        <label style={labelStyle}>Age</label>
        <input type="number" {...register("age", { required: true, min: 18 })} placeholder="Enter age" style={inputStyle} />
        {errors.age && <div style={errorStyle}>Age must be 18 or older</div>}

        {/* Email */}
        <label style={labelStyle}>Email Address</label>
        <input type="email" {...register("email", { required: true })} placeholder="Enter email" style={inputStyle} />
        {errors.email && <div style={errorStyle}>Email is required</div>}

        {/* Mobile No */}
        <label style={labelStyle}>Mobile Number</label>
        <input type="tel" {...register("mobileNo", { required: true })} placeholder="Enter mobile number" style={inputStyle} />
        {errors.mobileNo && <div style={errorStyle}>Mobile number is required</div>}

        {/* PAN */}
        <label style={labelStyle}>PAN Card Number</label>
        <input type="text" {...register("panCardNo", { required: true })} placeholder="Enter PAN number" style={inputStyle} />
        {errors.panCardNo && <div style={errorStyle}>PAN Card Number is required</div>}

        {/* Consent Checkbox */}
        <div style={{ marginTop: '10px' }}>
          <input type="checkbox" {...register("agreeTerms", { required: true })} />
          <label className="ms-2"> I agree to be contacted regarding my enquiry</label>
          {errors.agreeTerms && <div style={errorStyle}>You must agree before submitting</div>}
        </div>

        {/* Submit Button Only */}
        <div style={{ marginTop: '20px' }}>
          <button type="submit" style={buttonStyle}>Submit</button>
        </div>
      </form>
    </div>
  );
}

export default AllEnquiry;
