import React, {useEffect,useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {


    const navigate =useNavigate();

    const [stats, setStats] =
        useState({

            total_users: 0,

            total_designs: 0,

            admin_designs: 0,

            user_designs: 0

        });


    const [recentDesigns,setRecentDesigns] = useState([]);
    const [loading,setLoading] = useState(true);
    const [userName,setUserName] = useState("");


    const isAdmin = sessionStorage.getItem("is_admin");


    // ==========================================
    // LOAD DASHBOARD
    // ==========================================

    const loadDashboard =
        async () => {

            try {

                const response =
                    await axios.get(

                        "https://zealous-possibility-production-b1ef.up.railway.app/dashboard-stats"

                    );


                setStats(response.data.stats);


                setRecentDesigns(response.data.recentDesigns || []);


                setUserName(

                    sessionStorage.getItem("full_name") ||"User" );

            }

            catch (err) {

                console.log(

                    "Dashboard error:",

                    err

                );

            }

            finally {

                setLoading(false);

            }

        };


    useEffect(() => {

        loadDashboard();

    }, []);



    if (loading) {

        return (

            <div className="dashboard-loading">

                Loading dashboard...

            </div>

        );

    }


    return (

        <div className="dashboard-page">


            {/* ======================================
                HERO SECTION
            ====================================== */}

            <div className="dashboard-hero">


                <div>


                    <span className="welcome-text">

                        Welcome back 👋

                    </span>


                    <h1>Hello, {userName}!</h1>
                    
                    <p>

                        Manage room designs and explore
                        beautiful interior ideas from your
                        RoomVista dashboard.

                    </p>


                    <div className="hero-buttons">


                        <button

                            className="primary-btn"

                            onClick={() =>
                                navigate("/addroom")
                            }

                        >

                            ➕ Create Design

                        </button>


                        <button

                            className="secondary-btn"

                            onClick={() =>
                                navigate("/gallery")
                            }

                        >

                            🖼️ Explore Gallery

                        </button>


                    </div>


                </div>


                <div className="hero-icon">

                    🏠

                </div>


            </div>



            {/* ======================================
                STATS
            ====================================== */}

            <div className="dashboard-stats">


                <div className="stat-card">

                    <div className="stat-icon">

                        🎨

                    </div>


                    <div>

                        <span>

                            Total Designs

                        </span>


                        <h2>

                            {stats.total_designs}

                        </h2>

                    </div>

                </div>



                <div className="stat-card">

                    <div className="stat-icon">

                        🖼️

                    </div>


                    <div>

                        <span>

                            Gallery Designs

                        </span>


                        <h2>

                            {stats.admin_designs}

                        </h2>

                    </div>

                </div>



                <div className="stat-card">

                    <div className="stat-icon">

                        📌

                    </div>


                    <div>

                        <span>

                            User Designs

                        </span>


                        <h2>

                            {stats.user_designs}

                        </h2>

                    </div>

                </div>



                {
                    isAdmin === "Yes" && (

                        <div className="stat-card">

                            <div className="stat-icon">

                                👥

                            </div>


                            <div>

                                <span>

                                    Total Users

                                </span>


                                <h2>

                                    {stats.total_users}

                                </h2>

                            </div>

                        </div>

                    )

                }


            </div>



            {/* ======================================
                QUICK ACTIONS
            ====================================== */}

            <div className="dashboard-section">


                <div className="section-header">

                    <div>

                        <h2>

                            Quick Actions

                        </h2>


                        <p>

                            Quickly access important features.

                        </p>

                    </div>

                </div>



                <div className="quick-actions">


                    <div

                        className="quick-card"

                        onClick={() =>
                            navigate("/addroom")
                        }

                    >

                        <div className="quick-icon">

                            ➕

                        </div>


                        <h3>

                            Create Design

                        </h3>


                        <p>

                            Create and save a new room design.

                        </p>

                    </div>



                    <div

                        className="quick-card"

                        onClick={() =>
                            navigate("/my-design")
                        }

                    >

                        <div className="quick-icon">

                            ❤️

                        </div>


                        <h3>

                            My Designs

                        </h3>


                        <p>

                            View your saved room designs.

                        </p>

                    </div>



                    <div

                        className="quick-card"

                        onClick={() =>
                            navigate("/gallery")
                        }

                    >

                        <div className="quick-icon">

                            🖼️

                        </div>


                        <h3>

                            Gallery

                        </h3>


                        <p>

                            Explore professional room designs.

                        </p>

                    </div>



                    {
                        isAdmin === "Yes" && (

                            <div

                                className="quick-card"

                                onClick={() =>
                                    navigate("/bulk-upload")
                                }

                            >

                                <div className="quick-icon">

                                    📤

                                </div>


                                <h3>

                                    Bulk Upload

                                </h3>


                                <p>

                                    Upload multiple room designs.

                                </p>

                            </div>

                        )

                    }


                </div>

            </div>



            {/* ======================================
                RECENT DESIGNS
            ====================================== */}

            <div className="dashboard-section">


                <div className="section-header">


                    <div>

                        <h2>

                            Recent Room Designs

                        </h2>


                        <p>

                            Latest designs added to RoomVista.

                        </p>

                    </div>


                    <button

                        className="view-all-btn"

                        onClick={() =>
                            navigate("/gallery")
                        }

                    >

                        View Gallery →

                    </button>


                </div>



                <div className="recent-designs">


                    {

                        recentDesigns.length > 0

                            ?

                            recentDesigns.map(

                                (room) => (

                                    <div

                                        className="recent-card"

                                        key={
                                            room.room_id
                                        }

                                    >


                                        <img

                                            src={
                                                `https://zealous-possibility-production-b1ef.up.railway.app/uploads/${room.room_image}`
                                            }

                                            alt={
                                                room.room_name
                                            }

                                        />


                                        <div className="recent-content">


                                            <h3>

                                                {room.room_name}

                                            </h3>


                                            <div className="recent-tags">


                                                <span>

                                                    🏠 {room.room_type}

                                                </span>


                                                <span>

                                                    ✨ {room.interior_style}

                                                </span>


                                            </div>


                                            <p>

                                                ₹{room.budget}

                                                {" • "}

                                                {room.wall_color}

                                            </p>


                                        </div>


                                    </div>

                                )

                            )

                            :

                            (

                                <p className="empty-designs">

                                    No room designs available yet.

                                </p>

                            )

                    }


                </div>


            </div>


        </div>

    );

}


export default Dashboard;