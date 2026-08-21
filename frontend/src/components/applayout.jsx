// import { Outlet, NavLink } from "react-router-dom";
// import logo from "../assets/room-logo.png";
// import "../styles/applayout.css";

// function AppLayout() {

//     const logout = () => {

//     sessionStorage.clear();

//     navigate("/loginpage");

// };
//     return (

//         <div className="app-layout">

//             <aside className="app-sidebar">

//                 <div className="sidebar-logo">

//                     <img
//                         src={logo}
//                         alt="Room Vista"
//                     />

//                 </div>


//                 <nav className="sidebar-nav">

//                     <NavLink to="/dashboard"> Dashboard</NavLink>


//                     <NavLink to="/addroom">Create Design</NavLink>


//                     <NavLink to="/my-design">My Designs</NavLink>


//                     <NavLink to="/gallery">Gallery</NavLink>


//                     <NavLink to="/home">Home</NavLink>

                    

//                 </nav>

//                 <button className="sidebar-logout" onClick={logout}>
//                            🚪 Logout
//                     </button>

//             </aside>


//             <main className="app-main">

//                 <Outlet />

//             </main>

//         </div>

//     );

// }

// export default AppLayout;
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import ChatBot from "./ChatBot";
import logo from "../assets/room-logo.png";
import "../styles/applayout.css";

function AppLayout() {

    const navigate = useNavigate();

    const isAdmin = sessionStorage.getItem("is_admin") === "Yes";

    const logout = () => {

        sessionStorage.clear();

        navigate("/loginpage");

    };

    return (

        <div className="app-layout">

            <aside className="app-sidebar">

                <div className="sidebar-logo">

                    <img
                        src={logo}
                        alt="Room Vista"
                    />

                </div>

                <nav className="sidebar-nav">

                    <NavLink to="/dashboard">
                        📊 Dashboard
                    </NavLink>

                    <NavLink to="/addroom">
                        ✨ Create Design
                    </NavLink>

                    <NavLink to="/my-design">
                        ❤️ My Designs
                    </NavLink>

                    <NavLink to="/gallery">
                        🖼️ Gallery
                    </NavLink>

                    {isAdmin && (
                        <NavLink to="/bulk-upload">
                            📤 Bulk Upload
                        </NavLink>
                    )}

                    <NavLink to="/myprofile">
                        👤 My Account
                    </NavLink>

                    <NavLink to="/home">
                        🏠 Home
                    </NavLink>

                </nav>

                <button
                    className="sidebar-logout"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </aside>


            <main className="app-main">

                <Outlet />

            </main>

            <ChatBot />

        </div>

    );
}
// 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
export default AppLayout;