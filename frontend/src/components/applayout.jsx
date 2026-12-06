import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import ChatBot from "./chatbot";
import logo from "../assets/room-logo.png";
import "../styles/applayout.css";

function AppLayout() {

    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isAdmin = sessionStorage.getItem("is_admin") === "Yes";

    const logout = () => {

        sessionStorage.clear();

        navigate("/loginpage");

    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (

        <div className="app-layout">

            {/* ================= MOBILE TOP BAR ================= */}

            <header className="mobile-topbar">

                <button
                    className="hamburger-btn"
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open navigation menu"
                    aria-expanded={sidebarOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <img
                    src={logo}
                    alt="Room Vista"
                    className="mobile-logo"
                />

            </header>


            {/* ================= MOBILE OVERLAY ================= */}

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeSidebar}
                    aria-hidden="true"
                ></div>
            )}


            {/* ================= SIDEBAR ================= */}

            <aside
                className={`app-sidebar ${
                    sidebarOpen ? "sidebar-open" : ""
                }`}
            >

                {/* Mobile close button */}

                <button
                    className="sidebar-close"
                    onClick={closeSidebar}
                    aria-label="Close navigation menu"
                >
                    ×
                </button>


                <div className="sidebar-logo">

                    <img
                        src={logo}
                        alt="Room Vista"
                    />

                </div>


                <nav className="sidebar-nav">

                    <NavLink
                        to="/dashboard"
                        onClick={closeSidebar}
                    >
                        📊 Dashboard
                    </NavLink>

                    <NavLink
                        to="/addroom"
                        onClick={closeSidebar}
                    >
                        ✨ Create Design
                    </NavLink>

                    <NavLink
                        to="/my-design"
                        onClick={closeSidebar}
                    >
                        ❤️ My Designs
                    </NavLink>

                    <NavLink
                        to="/gallery"
                        onClick={closeSidebar}
                    >
                        🖼️ Gallery
                    </NavLink>

                    {isAdmin && (
                        <NavLink
                            to="/bulk-upload"
                            onClick={closeSidebar}
                        >
                            📤 Bulk Upload
                        </NavLink>
                    )}

                    <NavLink
                        to="/myprofile"
                        onClick={closeSidebar}
                    >
                        👤 My Account
                    </NavLink>

                    <NavLink
                        to="/home"
                        onClick={closeSidebar}
                    >
                        🏠 Home
                    </NavLink>

                </nav>


                <button
                    className="sidebar-logout"
                    onClick={() => {
                        closeSidebar();
                        logout();
                    }}
                >
                    🚪 Logout
                </button>

            </aside>


            {/* ================= MAIN CONTENT ================= */}

            <main className="app-main">

                <Outlet />

            </main>


            <ChatBot />

        </div>

    );
}

export default AppLayout;