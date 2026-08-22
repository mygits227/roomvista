import React,{useState} from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/login.css";

import bgImage from "../assets/room-background.png";
import logo from "../assets/room-logo.png";

function LoginPage() {

  const [user,setUser] = useState({
    email:"",
    password:""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
      
    setUser({
            ...user,
            [e.target.name]:e.target.value
        });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://zealous-possibility-production-b1ef.up.railway.app/login", user);

      sessionStorage.setItem("user_id", res.data.u_id);
      sessionStorage.setItem("email", res.data.u_email);
      sessionStorage.setItem("full_name", res.data.u_full_name);    
      sessionStorage.setItem("is_admin", res.data.is_admin); 
      alert(res.data.message);
      navigate("/home");
    } catch (error) {
      // console.error("Login error:", error);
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

          {/* <h1 className="logo">

            Room<span>Vista</span>

          </h1> */}

          <p className="subtitle">

            Continue creating beautiful,
            elegant and modern interiors.

          </p>

        </div>

        {/* Login Form */}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <div className="input-group">

            <label>

              Email Address

            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              name="email"
            />

          </div>

          <div className="input-group">

            <label>

              Password

            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={user.password}
              onChange={handleChange}
              name="password"
            />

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

          <a href="/register">

            Register

          </a>

        </p>

      </section>

    </main>

  );

}

export default LoginPage;