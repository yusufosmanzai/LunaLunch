import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState("");
  const [unit, setUnit] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // No real auth — just route to wizard
    navigate("/wizard");
  }

  return (
    <div className="page auth-page">
      <div className="auth-card">
        <h1>Staff Sign-In</h1>
        <p className="auth-subtitle">
          This is a demo sign-in screen. Use any details to continue.
        </p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-label">
            Hospital email
            <input
              type="email"
              required
              placeholder="name@hospital.org"
              className="form-input"
            />
          </label>

          <label className="form-label">
            Employee ID
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="e.g., 123456"
              className="form-input"
            />
          </label>

          <label className="form-label">
            Unit / Department
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="form-input"
            >
              <option value="">Select unit</option>
              <option value="ICU">ICU</option>
              <option value="ED">Emergency Department</option>
              <option value="Med-Surg">Med-Surg</option>
              <option value="L&D">Labor &amp; Delivery</option>
            </select>
          </label>

          <button type="submit" className="primary-button full-width">
            Continue to Meal Selection
          </button>
        </form>
        <p className="auth-note">
          Admins would connect this screen to hospital SSO or badge login in a full build.
        </p>
      </div>
    </div>
  );
}

export default SignIn;