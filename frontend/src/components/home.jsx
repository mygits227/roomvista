import React from 'react';
import { Link,useNavigate } from 'react-router-dom';
import "../styles/home_new.css";
import livingRoom from "../assets/living-room.jpg";
import bedroom from "../assets/bedroom.jpg";
import kitchen from "../assets/kitchen.jpg";
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";



function HomePage() {
  const backgroundStyle = {
    backgroundImage: `
      linear-gradient(
        135deg,
          rgba(5,5,20,.35),
          rgba(50,30,120,.25)
      )
    `
  };   

  const navigate = useNavigate();

  const userId = sessionStorage.getItem('user_id');
  

  const handleLogout = () => {

    sessionStorage.removeItem("user_id");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("full_name");
    alert("Logged out successfully.");

    navigate("/");
   };

  return(
    <main
      className="home-page"
      style={backgroundStyle}
    >
       <div className="container">
            <div className="header">
                <div className="logo"></div>
                <div className="menu">
                    <ul>
                         <li><Link to="/home">HOME</Link></li>
                         <li><Link to="/my-design">My Designs</Link></li>
                         <li><Link to="/dashboard">Room Studio</Link></li>
                         <li><Link to="/gallery">Gallery</Link></li>
                         {userId ? (
                             <li><button className="login-btn" onClick={handleLogout}>Logout</button></li>
                         ) : (
                             <li><button className="login-btn"><Link to="/">Login</Link></button></li>
                         )}

                    </ul>
                </div>
            
            </div>
            {/* <!-- The Banner Section --> */}
            <div className="banner">

              {/* <!-- LEFT CONTENT --> */}
              <div className="left">

                 <p className="tag">
                   ✨ AI Powered Interior Planner
                  </p>

                <h2>Create Your Perfect Home</h2>

               <p className="bp">
                  Plan beautiful Living Rooms, Bedrooms, and Kitchens with
                  smart furniture suggestions, elegant color combinations,
                  and budget-friendly interior ideas.
               </p>

               <div className="features">

                  <div className="feature-card">
                   🏡 Living Room
                 </div>

                  <div className="feature-card">
                   🛏 Bedroom
                  </div>

                  <div className="feature-card">
                    🍽 Kitchen
                  </div>

                 <div className="feature-card">
                   ✨ Luxury Style
                </div>

              </div>

             <div className="buttons">

               <button className="primary-btn"
                onClick={() =>
                        navigate("/addroom")
                    }>
                
                 Start Designing
               </button>

               <button className="secondary-btn"
                onClick={() =>
                        navigate("/gallery")
                    }>
                 View Gallery
               </button>

              </div>

              <div className="stats">

               <div>
                  <h3>500+</h3>
                  <p>Design Ideas</p>
               </div>

               <div>
                  <h3>3</h3>
                  <p>Room Types</p>
                </div>

               <div>
                  <h3>15+</h3>
                  <p>Color Themes</p>
               </div>

              </div>

            </div>


            {/* <!-- RIGHT SIDE --> */}

           <div className="right">

             <div className="main-image"></div>

             <div className="small-images">

               <div className="small one"></div>

               <div className="small two"></div>

               <div className="small three"></div>

              </div>  
            </div>

          </div>
          {/* <!-- The Features Designs --> */}
        
          <section className="featured-designs">

           <h2>Featured Designs</h2>

            <p className="section-text">
             Explore our most popular room inspirations crafted with beautiful
             color combinations, smart furniture planning and modern interiors.
            </p>

          <div className="design-container">

            {/* <!-- Living Room --> */}

            <div className="design-card">

              <img src={livingRoom} alt="Living Room"/>

              <div className="card-content">

                <h3>Living Room</h3>

                <p>
                    Modern luxury living room with white walls,
                    beige sofa and wooden furniture.
                </p>

                <Link to="/living-room">View Details →</Link>

              </div>

            </div>

            {/* <!-- Bedroom --> */}

            <div className="design-card">

             <img src={bedroom} alt="Bedroom"/>

             <div className="card-content">

                <h3>Bedroom</h3>

                <p>
                    Elegant bedroom featuring cozy lighting,
                    premium bed and stylish decor.
                </p>

                <Link to="/bedroom">View Details →</Link>

             </div>

            </div>

            {/* <!-- Kitchen --> */}

            <div className="design-card">

             <img src={kitchen} alt="Kitchen"/>

             <div className="card-content">

                <h3>Kitchen</h3>

                <p>
                    Spacious modular kitchen with smart storage
                    and modern finishes.
                </p>

                <Link to="/kitchen">View Details →</Link>

             </div>
 
            </div>

          </div>

        </section>

        <section className="why-us">

            <h2>Why Choose <span>RoomVista?</span></h2>

            <p className="why-text">
                Experience intelligent interior planning with modern designs,
                personalized recommendations, and budget-friendly solutions
                for every home.
            </p>

            <div className="why-container">

                {/* <!-- Cards --> */}
                 <div className="why-card">

                    <div className="icon">🤖</div>

                    <h3>AI Powered Suggestions</h3>

                    <p>
                        Receive smart interior recommendations
                        based on your room type and preferences.
                    </p>

                </div>


              <div className="why-card">

                  <div className="icon">💰</div>

                  <h3>Budget Friendly</h3>

                  <p>
                      Explore beautiful room designs that
                      match your budget perfectly.
                  </p>

              </div>


              <div className="why-card">

                  <div className="icon">🎨</div>

                  <h3>Premium Interior Styles</h3>

                  <p>
                      Choose from Modern, Luxury,
                      Minimal, classNameic and more.
                  </p>

              </div>


              <div className="why-card">

                  <div className="icon">❤️</div>

                  <h3>Save Favorite Designs</h3>

                  <p>
                      Save your preferred room ideas
                      for future inspiration.
                  </p>

              </div>


              <div className="why-card">

                  <div className="icon">⚡</div>

                  <h3>Easy to Use</h3>

                  <p>
                      Simple and intuitive interface
                      designed for everyone.
                  </p>

              </div>


              <div className="why-card">

                  <div className="icon">💾</div>

                  <h3>Smart Room Planning</h3>

                  <p>
                      Organize your room ideas with
                      efficient planning tools.
                  </p>

              </div>

            </div>

          </section>
          <section className="testimonials">

            <h2>What Our <span>Users Say</span></h2>

            <p className="testimonial-text">
                Discover why homeowners and design enthusiasts
                love planning their dream interiors with RoomVista.
            </p>

              <div className="testimonial-container">

                  {/* <!-- Card 1 --> */}

                  <div className="testimonial-card">

                      <img src={user1} alt="User 1"/>

                      <h3>Rahul Sharma</h3>

                      <span>Home Owner</span>

                      <div className="stars">
                          ★★★★★
                      </div>

                      <p>
                          RoomVista made designing my living room simple.
                          The layouts and color ideas looked amazing.
                      </p>

                  </div>

                  {/* <!-- Card 2 --> */}

                  <div className="testimonial-card">

                      <img src={user2} alt="User 2"/>

                      <h3>Priya Patel</h3>

                      <span>Interior Enthusiast</span>

                      <div className="stars">
                          ★★★★★
                      </div>

                      <p>
                          Beautiful interface and premium design ideas.
                          I loved the modern room inspirations.
                      </p>

                  </div>

                  {/* <!-- Card 3 --> */}

                  <div className="testimonial-card">

                      <img src={user3} alt="User 3"/>

                      <h3>Sneha Joshi</h3>

                      <span>Student Designer</span>

                      <div className="stars">
                          ★★★★★
                      </div>

                      <p>
                          Planning rooms became enjoyable.
                          The budget-friendly suggestions were very useful.
                      </p>

                  </div>

              </div>

          </section>
          <section className="start-section">
                <div className="start-container">

                    <div className="start-overlay">

                        <p className="start-tag">
                            ✨ START YOUR INTERIOR JOURNEY
                        </p>

                        <h2>
                            READY TO CREATE YOUR DREAM HOME?
                        </h2>

                        <p className="start-text">
                            Create stunning living rooms, bedrooms and kitchens with
                            AI-powered design suggestions, beautiful interiors and
                            smart budget planning.
                        </p>

                        <div className="start-buttons">

                            <button className="start-btn"
                            onClick={() =>
                                     navigate("/addroom")
                                }>
                                
                                Start Designing
                            </button>

                            <button className="explore-btn"
                             onClick={() =>
                                    navigate("/gallery")
                                }>
                               
                                Explore Designs
                            </button>

                        </div>

                    </div>

                </div>
            </section>   
            <footer className="footer">

                <div className="footer-container">

                    <div className="footer-logo">
                        <h2>Room<span>Vista</span></h2>

                        <p>
                            AI Powered Interior Design Platform for creating
                            beautiful and smart living spaces.
                        </p>
                    </div>

                    <div className="footer-links">

                        <Link to="/home">Home</Link>

                        <Link to="/my-design">Designs</Link>

                        <Link to="/gallery">Gallery</Link>

                        <Link to="/loginpage">Login</Link>

                    </div>

                    <div className="footer-social">

                        <Link to="#">🌐</Link>

                        <Link to="#">📘</Link>

                        <Link to="#">📸</Link>

                        <Link to="#">▶</Link>

                    </div>

                </div>

                <hr/>

                <p className="copyright">
                    © 2026 RoomVista. All Rights Reserved.
                </p>

            </footer>
      </div>
    </main>
  );
}  
export default HomePage;

