import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/room-background.png";
import logo from "../assets/room-logo.png";

import "../styles/register.css";

function RegisterPage() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    city: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    let error = "";

    if (name === "email") {

        if (!value.trim()) {
            error = "Email is required.";
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Enter a valid email.";
        }

    }

    if (name === "password") {

        if (!value) {
            error = "Password is required.";
        }
        else if (value.length < 6) {
            error = "Password must be at least 6 characters.";
        }

    }

    if (name === "phone") {

       if (value && !/^[6-9][0-9]{9}$/.test(value)) {
          error = "Enter a valid phone number.";
      }

    }
    if (name === "confirmPassword") {

    if (value !== formData.password) {
        error = "Passwords do not match.";
    }

    }   
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.full_name.trim()) {
      nextErrors.full_name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      nextErrors.password = "Password is required.";
    }
    else if (formData.password.length < 6) {
        nextErrors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!formData.phone.trim()) {
        nextErrors.phone = "Phone number is required.";
    }
      else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
          nextErrors.phone = "Enter a valid 10-digit phone number.";
      }

    if (!formData.city.trim()) {
        nextErrors.city = "City is required.";
    }
    
    if (!formData.agreeTerms) {
      nextErrors.agreeTerms = "You must agree to the terms and conditions.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    try {

        const user = {

            full_name: formData.full_name,
            email: formData.email,
            password: formData.password,
            phone: formData.phone,
            city: formData.city

        };

        const res = await axios.post(
            "https://zealous-possibility-production-b1ef.up.railway.app/register",
            user
        );

        alert(res.data.message);

        navigate("/loginpage");

    }

    catch (err) {

        alert(
            err.response?.data?.message ||
            "Something went wrong"
        );

    }

};
  const backgroundStyle = {
    backgroundImage: `linear-gradient(135deg, rgba(5,5,20,.35),
rgba(50,30,120,.25)), url(${bgImage})`,
  };

  return (
  <main
    className="register-page"
    style={backgroundStyle}
  >

    <div className="glow glow-one"></div>
    <div className="glow glow-two"></div>

    <section className="register-container">

      {/* LOGO + SUBTITLE */}
      <div className="logo-section">

        <img
          src={logo}
          alt="RoomVista Logo"
          className="logo-image"
        />

        <p className="subtitle">
          Create your account and start designing beautiful interiors.
        </p>

      </div>


      {/* REGISTER FORM */}
      <form
        className="register-form"
        onSubmit={handleSubmit}
        noValidate
      >

        {/* FULL NAME */}
        <div className="input-group wide-input">
          <label htmlFor="full_name">
            Full Name
          </label>

          <input
            id="full_name"
            name="full_name"
            type="text"
            placeholder="Enter your full name"
            value={formData.full_name}
            onChange={handleChange}
          />

          {errors.full_name && (
            <span className="error-text">
              {errors.full_name}
            </span>
          )}
        </div>


        {/* EMAIL */}
        <div className="input-group wide-input">
          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <span className="error-text">
              {errors.email}
            </span>
          )}
        </div>


        {/* PASSWORD */}
        <div className="input-group">
          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.password && (
            <span className="error-text">
              {errors.password}
            </span>
          )}
        </div>


        {/* CONFIRM PASSWORD */}
        <div className="input-group">
          <label htmlFor="confirmPassword">
            Confirm Password
          </label>

          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {errors.confirmPassword && (
            <span className="error-text">
              {errors.confirmPassword}
            </span>
          )}
        </div>


        {/* PHONE */}
        <div className="input-group">
          <label htmlFor="phone">
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />

          {errors.phone && (
            <span className="error-text">
              {errors.phone}
            </span>
          )}
        </div>


        {/* CITY */}
        <div className="input-group">
          <label htmlFor="city">
            City
          </label>

          <input
            id="city"
            name="city"
            type="text"
            placeholder="Enter your city"
            value={formData.city}
            onChange={handleChange}
          />

          {errors.city && (
            <span className="error-text">
              {errors.city}
            </span>
          )}
        </div>


        {/* TERMS */}
        <div className="checkbox-wrapper">

          <div className="checkbox-group">

            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              checked={formData.agreeTerms}
              onChange={handleChange}
            />

            <label htmlFor="agreeTerms">
              I agree to the Terms & Conditions
            </label>

          </div>

          {errors.agreeTerms && (
            <span className="error-text terms-error">
              {errors.agreeTerms}
            </span>
          )}

        </div>


        {/* BUTTON */}
        <button
          type="submit"
          className="register-btn"
        >
          Create Account
        </button>

      </form>


      {/* LOGIN LINK */}
      <p className="login-link">
        Already have an account?
        <Link to="/loginpage">
          Login
        </Link>
      </p>

    </section>

  </main>
);
}

export default RegisterPage;