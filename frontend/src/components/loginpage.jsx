import React from "react";
import { MdChair } from "react-icons/md";
import bgImage from "../assets/room-background.jpg";
import logo from "../assets/room-logo.png";

function Loginpage() {
  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial, Helvetica, sans-serif;
        }

        body{
            margin:0;
            overflow:hidden;
        }
        .login-page{
            width:100%;
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;

            min-height:100vh;
            
            position:relative;
        }


       
      //  .login-container{
      //    width:390px;
      //    padding:35px;

      //    background:rgba(15,23,42,.78);

      //    backdrop-filter:blur(12px);

      //    border:1px solid rgba(255,255,255,.15);

      //    border-radius:18px;

      //    box-shadow:0 20px 40px rgba(0,0,0,.5);

      //    z-index:2;
      //   }
          .login-container{

            width:460px;

            padding:45px;

            background:rgba(25,18,45,.82);

            backdrop-filter:blur(18px);

            border:1px solid rgba(255,255,255,.12);

            border-radius:22px;

            box-shadow:
            0 20px 50px rgba(0,0,0,.45),
            0 0 30px rgba(124,77,255,.18);

          }
        .logo-section{
          text-align:center;
          margin-bottom:30px;
        }

       .logo-image{

            width:95px;

            height:95px;

            object-fit:contain;

            display:block;

            margin:0 auto 18px;

            filter:
                drop-shadow(0 8px 18px rgba(124,77,255,.35));

            transition:.35s;

        }

        .logo-image:hover{

            transform:scale(1.05);

        }
       .logo{
          color:white;
          font-size:40px;
          font-weight:700;
         letter-spacing:1px;
        }

        .logo span{
          color:#9D7DFF;

        }

        .subtitle{
          color:#d5d0ec;
          letter-spacing:.5px;
          font-size:15px;
          margin-top:5px;
        }

        label{
          display:block;
          color:#fff;
          margin-bottom:8px;
          margin-top:15px;
          font-size:15px;
        }

        // input{
        //   width:100%;
        //   padding:13px;
        //   border-radius:8px;
        //   border:1px solid #3b3b50;
        //   background:rgba(255,255,255,.08);
        //   color:white;
        //   outline:none;
        //   font-size:15px;
        //   transition:.3s;
        // }
        input{

        width:100%;

        padding:14px;

        border-radius:10px;

        border:1px solid rgba(255,255,255,.12);

        background:rgba(255,255,255,.08);

        color:white;

        font-size:15px;

        transition:.3s;

        }
        
        input::placeholder
        {
          color:#b8b8d4;
        }

        input:focus
        {

         border-color:#9D7DFF;

         box-shadow:0 0 18px rgba(157,125,255,.35);

        }

        button{
          width:100%;
          padding:14px;
          margin-top:28px;
          border:none;
          background:linear-gradient(
             135deg,
             #7C4DFF,
             #9D7DFF
           );
          border-radius:8px;
         
          color:white;
          font-size:18px;
          font-weight:600;
          cursor:pointer;
          transition:.3s;
        }

        button:hover{
        //  background:#5A52E8;
          transform:translateY(-2px);

          box-shadow:0 12px 28px rgba(124,77,255,.45);
        }

        .register{
          margin-top:22px;
          text-align:center;
          color:#bdbdbd;
        }

        .register a{
          color:#A78BFA;
          text-decoration:none;
          font-weight:600;
        }

        .register a:hover{
          text-decoration:underline;
        }

      `}</style>

      <div
        className="login-page"
        style={{
    background: `
      linear-gradient(
        135deg,
        rgba(16,10,35,.35)
rgba(60, 37, 125, 0.8)
      ),
      url(${bgImage})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
      >
   
        <div className="login-container">

        <div className="logo-section">

    <img
        src={logo}
        alt="RoomVista Logo"
        className="logo-image"
    />

    <h1 className="logo">
        Room<span>Vista</span>
    </h1>

    <p className="subtitle">
        Welcome back! Sign in to continue designing
        beautiful interiors.
    </p>

</div>

          <form>

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="register">
            Don't have an account? <a href="#">Register</a>
          </div>

        </div>

      </div>
    </>
  );
}

export default Loginpage;