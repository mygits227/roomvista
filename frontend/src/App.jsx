// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Loginpage from "./components/login";
// import Register from "./components/register";
// import HomePage from "./components/home";
// import AddRoom from "./components/addroom";
// import BulkUpload from "./components/bulkupload";
// import MyDesigns from "./components/mydesign";
// import EditRoom from "./components/editroom";
// import ProtectedRoute from "./components/ProtectedRoute";
// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Loginpage />} />
//         <Route path="/loginpage" element={<Loginpage />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/home" element={<HomePage />} />
//         <Route path="/addroom" element={<AddRoom />} />
//         <Route path="/bulk-upload" element={<BulkUpload />}/>
//         <Route path="/my-design" element={<MyDesigns/>}/>
//         <Route path="EditRoom" element={<EditRoom/>}/>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Loginpage from "./components/login";
import Register from "./components/register";
import HomePage from "./components/home";
import AddRoom from "./components/addroom";
import BulkUpload from "./components/bulkupload";
import MyDesigns from "./components/mydesign";
import EditRoom from "./components/editroom";
import ProtectedRoute from "./components/ProtectedRoute";
import Gallery from "./components/gallery";
import AppLayout from "./components/applayout";
import Dashboard from "./components/dashboard";
import MyAccount from "./components/myprofile";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Public Routes */}

                <Route
                    path="/"
                    element={<Loginpage />}
                />

                <Route
                    path="/loginpage"
                    element={<Loginpage />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

               <Route
                    path="/home"
                    element={<HomePage />}
                />

                {/* Protected Routes */}

                {/* <Route
                    path="/home"
                    element={
                        <ProtectedRoute>

                            <HomePage />

                        </ProtectedRoute>
                    }
                />
                 */}
                <Route element={<AppLayout />}>

                    <Route
                        path="/addroom"
                        element={
                            <ProtectedRoute>

                                <AddRoom />

                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/bulk-upload"
                        element={
                            <ProtectedRoute>

                                <BulkUpload />

                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/my-design"
                        element={
                            <ProtectedRoute>

                                <MyDesigns />

                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/edit-room/:id"
                        element={
                            <ProtectedRoute>

                                <EditRoom />

                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/gallery"
                        element={
                            <ProtectedRoute>

                                <Gallery/>

                            </ProtectedRoute>
                        }
                    />
                     <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>

                                <Dashboard/>

                            </ProtectedRoute>
                        }
                    />

                <Route
                path="/myprofile"
                        element={
                            <ProtectedRoute>

                                <MyAccount/>

                            </ProtectedRoute>
                        }
                />
                

                </Route>
            </Routes>

        </BrowserRouter>

    );

}

export default App;