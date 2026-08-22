import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/room-background.png";
import logo from "../assets/room-logo.png";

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
    <main className="register-page" style={backgroundStyle}>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: "Outfit", sans-serif;
        }

        body {
          background: #090714;
        }

        .register-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          animation: backgroundZoom 18s ease-in-out infinite alternate;
        }

        .register-page::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.35);
          z-index: 1;
        }

        .glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          animation: floatGlow 18s ease-in-out infinite;
          pointer-events: none;
          z-index: 1;
        }

        .glow-one {
          background: #7b61ff;
          opacity: 0.16;
          width: 260px;
          height: 260px;
          top: 8%;
          left: 10%;
        }

        .glow-two {
          background: #9f67ff;
          opacity: 0.11;
          width: 300px;
          height: 300px;
          bottom: 6%;
          right: 8%;
        }

        .register-container {
          position: relative;
          z-index: 5;
          width: min(95%, 900px);
          // max-height: calc(100vh - 40px);
          overflow:hidden;
          padding: 32px 28px;
          border-radius: 28px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
             box-shadow:
        0 8px 32px rgba(31,38,135,.35),
        inset 0 1px 1px rgba(255,255,255,.25),
        inset 0 -1px 1px rgba(255,255,255,.08);         
            backdrop-filter:blur(30px) saturate(180%);
           -webkit-backdrop-filter:blur(30px) saturate(180%);

          animation: cardFade 0.8s ease;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .register-container:hover {
          transform: translateY(-6px);
          box-shadow: 0 40px 90px rgba(0, 0, 0, 0.5), 0 0 50px rgba(123, 97, 255, 0.25);
        }

        .register-container::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 30px;
          background:linear-gradient(
              135deg,
              rgba(255,255,255,.18),
              rgba(255,255,255,.05) 45%,
              rgba(255,255,255,.02)
          );
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.18), inset 0 -1px 1px rgba(255, 255, 255, 0.05);
          pointer-events: none;
        }

        .logo-section {
          text-align: center;
          margin-bottom: 20px;
        }

        .logo-image {
          width: 140px;
          height: auto;
          display: block;
          margin: 0 auto 6px;
          object-fit: contain;
          animation: logoFloat 5s ease-in-out infinite;
          filter: drop-shadow(0 12px 25px rgba(123, 97, 255, 0.35));
          transition: transform 0.35s ease;
        }

        .logo-image:hover {
          transform: scale(1.05);
        }

        

        .subtitle {
          margin-top: 8px;
          color: #cfc9e8;
          line-height: 1.5;
          font-size: 15px;
          font-weight: 400;
          max-width: 320px;
          margin-inline: auto;
        }

        .register-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
        }

        .input-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .input-row .input-group {
          flex: 1 1 180px;
        }

        .input-group label {
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 7px;
        }

        .input-group input {
          width: 100%;
          height: 56px;
          padding: 0 16px;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.07);
          color: #ffffff;
          
          font-size: 15px;
          outline: none;
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.25s ease;
        }

        .input-group input::placeholder {
          color: #b7b4c8;
        }

        .input-group input:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .input-group input:focus {
          background: rgba(255, 255, 255, 0.12);
          border-color: #9877f9;
          box-shadow:0 0 20px rgba(156,124,255,.35);
          transform: translateY(-2px);
        }

        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 4px;
          color: #d9d4eb;
          font-size: 14px;
          line-height: 1.5;
        }

        .checkbox-group input {
          width: 18px;
          height: 18px;
          accent-color: #8b5cf6;
          cursor: pointer;
          flex-shrink: 0;
        }

        .checkbox-group label {
          cursor: pointer;
        }

        .error-text {
          margin-top: 6px;
          color: #ff9db0;
          font-size: 12px;
        }

        .register-btn {
          width: 100%;
          height: 54px;
          border: none;
          border-radius: 16px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 6px;
          background: linear-gradient(135deg, #5b3df5 0%, #7c4dff 45%, #a855f7 100%);
          box-shadow: 0 12px 30px rgba(124, 77, 255, 0.4);
          transition: transform 0.35s ease, box-shadow 0.35s ease, background 0.35s ease;
          position: relative;
          overflow: hidden;
        }

        .register-btn:hover {
          background: linear-gradient(135deg, #6b46ff 0%, #8b5cf6 45%, #c084fc 100%);
          transform: translateY(-3px);
          box-shadow: 0 18px 40px rgba(124, 77, 255, 0.55);
        }

        .register-btn:active {
          transform: scale(0.98);
        }

        .register-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transition: 0.8s;
        }

        .register-btn:hover::before {
          left: 150%;
        }

        .login-link {
          text-align: center;
          color: #beb9d6;
          font-size: 15px;
          margin-top: 18px;
        }

        .login-link a {
          color: #a98cff;
          text-decoration: none;
          font-weight: 600;
          margin-left: 6px;
          transition: color 0.3s ease;
        }

        .login-link a:hover {
          color: #ffffff;
        }

        .logo-section,
        .checkbox-group,
        .register-btn,
        .login-link,
        .success-text{
            grid-column:1 / -1;
}
        @keyframes cardFade {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatGlow {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(35px, -30px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes backgroundZoom {
          from {
            background-size: 100%;
          }
          to {
            background-size: 108%;
          }
        }

        @keyframes logoFloat {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @media (max-width:768px){

            .register-container{
                width:95%;
                padding:30px 22px;
            }

            .register-form{
                grid-template-columns:1fr;
            }

            .logo-section,
            .checkbox-group,
            .register-btn,
            .login-link{
                grid-column:auto;
            }

          }
      `}</style>

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <section className="register-container">
        <div className="logo-section">
          <img src={logo} alt="RoomVista Logo" className="logo-image" />
         
          <p className="subtitle">
            Create your account and start designing beautiful interiors.
          </p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="full_name">Full Name</label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              placeholder="Enter your full name"
              value={formData.full_name}
              onChange={handleChange}
            />
            {errors.full_name && <span className="error-text">{errors.full_name}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-row">
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>
          </div>

          <div className="input-row">
            <div className="input-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && (<span className="error-text">{errors.phone}</span>)}
            </div>

      
            <div className="input-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
              />
              {errors.city && (<span className="error-text">{errors.city}</span>)}
            </div>
          </div>

          <div className="checkbox-group">
            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              checked={formData.agreeTerms}
              onChange={handleChange}
            />
            <label htmlFor="agreeTerms">I agree to the Terms & Conditions</label>
          </div>
          {errors.agreeTerms && <span className="error-text">{errors.agreeTerms}</span>}
         

          <button type="submit" className="register-btn">
            Create Account
          </button>
        </form>

        <p className="login-link">
          Already have an account?
          <Link to="/loginpage">Login</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;