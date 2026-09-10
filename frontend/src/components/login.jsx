import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/login.css";

import bgImage from "../assets/room-background.png";
import logo from "../assets/room-logo.png";

function LoginPage() {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

    // Remove error when user starts correcting the field
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const validateForm = () => {
    let valid = true;

    const newErrors = {
      email: "",
      password: ""
    };

    // Email validation
    if (!user.email.trim()) {
      newErrors.email = "Email address is required.";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    // Password validation
    if (!user.password.trim()) {
      newErrors.password = "Password is required.";
      valid = false;
    } else if (user.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Stop submission if validation fails
    if (!validateForm()) {
      return;
    }

    try {
      const res = await axios.post(
        "https://zealous-possibility-production-b1ef.up.railway.app/login",
        user
      );

      sessionStorage.setItem("user_id", res.data.u_id);
      sessionStorage.setItem("email", res.data.u_email);
      sessionStorage.setItem("full_name", res.data.u_full_name);
      sessionStorage.setItem("is_admin", res.data.is_admin);

      alert(res.data.message);

      navigate("/home");

    } catch (error) {
      alert("Invalid email or password.");
    }
  };

  const backgroundStyle = {
    backgroundImage: `
      linear-gradient(
        135deg,
        rgba(5,5,20,.35),
        rgba(50,30,120,.25)
      ),
      url(${bgImage})
    `
  };

  return (

    <main
      className="login-page"
      style={backgroundStyle}
    >

      {/* Decorative Glow */}
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <section className="login-container">

        {/* Logo */}
        <div className="logo-section">

          <img
            src={logo}
            alt="RoomVista Logo"
            className="logo-image"
          />

          <p className="subtitle">
            Continue creating beautiful,
            elegant and modern interiors.
          </p>

        </div>

        {/* Login Form */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* Email */}
          <div className="input-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              name="email"
              className={errors.email ? "input-error" : ""}
            />

            {errors.email && (
              <span className="error-message">
                {errors.email}
              </span>
            )}

          </div>

          {/* Password */}
          <div className="input-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={user.password}
              onChange={handleChange}
              name="password"
              className={errors.password ? "input-error" : ""}
            />

            {errors.password && (
              <span className="error-message">
                {errors.password}
              </span>
            )}

          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="register">
          Don't have an account?

          <Link to="/register">
            Register
          </Link>
        </p>

      </section>

    </main>
  );
}

export default LoginPage;
