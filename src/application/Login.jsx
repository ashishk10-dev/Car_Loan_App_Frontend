
// import React from 'react';
// import { useForm } from 'react-hook-form';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// function Login() {
//   const { register, handleSubmit } = useForm();
//   const navigate = useNavigate();

//   const onLogin = async (data) => {
//     try {
//       const response = await axios.get(`http://localhost:8086/userLogin/${data.username}/${data.password}`);
//       const user = response.data;

//       if (user && user.username) {
//         alert("Login Success ...!!");
//         console.log("Logged in user: ", user);
//         localStorage.setItem("employee", JSON.stringify(user));
//         navigate('/dashboard');
//       } else {
//         alert("Invalid details ...!!");
//       }
//     } catch (error) {
//       console.error("Login Error:", error);
//       alert("Unable to connect to server or invalid credentials.");
//     }
//   };

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>
//       <h2>Login</h2>

//       <form onSubmit={handleSubmit(onLogin)} style={{ display: 'inline-block', textAlign: 'left' }}>
//         <div style={{ marginBottom: '15px' }}>
//           <label>Username: </label><br />
//           <input type="text" {...register('username', { required: true })} />
//         </div>

//         <div style={{ marginBottom: '15px' }}>
//           <label>Password: </label><br />
//           <input type="password" {...register('password', { required: true })} />
//         </div>

//         {/* Uncomment this block if you want to allow selecting userType in future */}
//         {/* 
//         <div style={{ marginBottom: '15px' }}>
//           <label>User Type: </label><br />
//           <select {...register('usertype')}>
//             <option value="ADMIN">ADMIN</option>
//             <option value="CRM">CRM</option>
//             <option value="RE">RE</option>
//             <option value="OE">OE</option>
//             <option value="AH">AH</option>
//           </select>
//         </div>
//         */}

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default Login;

// 1.///////////////////////////////////////////////////////////////////////////////////

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const onLogin = async (data) => {
    try {
      const response = await axios.get(
        `http://localhost:8086/userLogin/${data.username}/${data.password}`
      );
      const user = response.data;

      if (user && user.username) {
        alert("✅ Login Success!");
        console.log("Logged in user: ", user);
        localStorage.setItem("employee", JSON.stringify(user));
        navigate("/dashboard");
      } else {
        alert("⚠️ Invalid details.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("❌ Unable to connect to server or invalid credentials.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-4 text-primary">🔐 Login</h3>

        <form onSubmit={handleSubmit(onLogin)}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label fw-bold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              {...register("username", { required: true })}
            />
          </div>

          {/* Password with toggle */}
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter password"
                {...register("password", { required: true })}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>
        </form>

        {/* Future userType dropdown (hidden now) */}
        {/*
        <div className="mt-3">
          <label className="form-label fw-bold">User Type</label>
          <select className="form-select" {...register("usertype")}>
            <option value="ADMIN">ADMIN</option>
            <option value="CRM">CRM</option>
            <option value="RE">RE</option>
            <option value="OE">OE</option>
            <option value="AH">AH</option>
          </select>
        </div>
        */}
      </div>
    </div>
  );
}

export default Login;
