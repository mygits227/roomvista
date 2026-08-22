import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "../styles/AddRoom.css";


function MyDesigns() {

    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(true);
    const isAdmin = sessionStorage.getItem("is_admin");


    // GET USER SAVED DESIGNS

    const loadMyDesigns = async () => {

        try {

            const user_id =sessionStorage.getItem("user_id");


            if (!user_id) {

                setMessage("Please login first.");

                setLoading(false);

                return;

            }


            const response = await axios.get(`https://zealous-possibility-production-b1ef.up.railway.app/my-designs/${user_id}` );


            console.log("My Designs:",response.data );


            setRooms(response.data.rooms || []);


            setMessage("");

        }

        catch (err) {

            console.log(err);


            if (err.response?.status === 404) {

                setRooms([]);

                setMessage("You have not saved any designs yet.");

            }

            else {

                setMessage(err.response?.data?.message ||"Unable to load your designs.");

            }

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadMyDesigns();

    }, []);

    // EDIT DESIGN

    const editDesign = (room_id) => {

        navigate(
            `/edit-room/${room_id}`
        );

    };
    const deleteDesign = async (room_id) => {

    const confirmDelete = window.confirm(

        "Are you sure you want to delete this design?"

    );


    if (!confirmDelete) {

        return;

    }


    try {

        const user_id =
            sessionStorage.getItem("user_id");


        const response = await axios.delete(

            `https://zealous-possibility-production-b1ef.up.railway.app/delete-room/${room_id}`,

            {

                data: {

                    user_id: user_id

                }

            }

        );


        alert(

            response.data.message

        );


        // Reload designs after successful delete

        loadMyDesigns();

    }

    catch (err) {

        console.log(err);


        alert(

            err.response?.data?.message ||

            "Unable to delete room design"

        );

    }

};


    return (

        <div className="addroom-page">

            <div className="addroom-container">


                {/* ================= TITLE ================= */}

                <div className="my-designs-header">

                    <h1 className="page-title">

                        My Saved Designs

                    </h1>

                    <p>

                        View and manage your saved room designs.

                    </p>

                </div>
                <div className="create-design-section">

                        <button

                            className="save-btn"

                            onClick={() =>
                                navigate("/addroom")
                            }

                        >

                            ➕ Create New Design

                        </button>

                    </div>

                {/* ================= LOADING ================= */}

                {

                    loading && (

                        <div className="search-message">

                            <h3>

                                Loading your designs...

                            </h3>

                        </div>

                    )

                }


                {/* MESSAGE */}

                {

                    !loading && message && (

                        <div className="search-message">

                            <h3>

                                {message}

                            </h3>

                        </div>

                    )

                }


                 {/*  ROOM DESIGNS   */}

                {

                    !loading && rooms.length > 0 && (

                        <div className="room-results">

                            {

                                rooms.map((roomItem) => (

                                    <div

                                        className="room-result"

                                        key={roomItem.room_id}

                                    >


                                        {/* ROOM IMAGE */}

                                        <img

                                            src={
                                                `https://zealous-possibility-production-b1ef.up.railway.app/uploads/${roomItem.room_image}`
                                            }

                                            alt={roomItem.room_name}

                                            className="result-image"

                                        />


                                        {/* ROOM DETAILS */}

                                        <div className="result-details">

                                            <h3>

                                                {roomItem.room_name}

                                            </h3>


                                            <p>

                                                <strong>

                                                    Room:

                                                </strong>

                                                {" "}

                                                {roomItem.room_type}

                                            </p>


                                            <p>

                                                <strong>

                                                    Style:

                                                </strong>

                                                {" "}

                                                {roomItem.interior_style}

                                            </p>


                                            <p>

                                                <strong>

                                                    Budget:

                                                </strong>

                                                {" "}

                                                ₹{roomItem.budget}

                                            </p>


                                            <p>

                                                <strong>

                                                    Wall Color:

                                                </strong>

                                                {" "}

                                                {roomItem.wall_color}

                                            </p>


                                            <p>

                                                {roomItem.description}

                                            </p>

                                        </div>


                                        {/* ADMIN EDIT BUTTON */}

                                        {isAdmin === "Yes" && (

                                            <button
                                                className="save-btn"
                                                onClick={() =>
                                                    editDesign(roomItem.room_id)
                                                }
                                            >

                                                ✏️ Edit Design

                                            </button>

                                        )}


                                        {/* DELETE BUTTON - ADMIN AND USER */}

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteDesign(roomItem.room_id)
                                            }
                                        >

                                            🗑️ Delete Design

                                        </button>

                                    </div>

                                ))

                            }

                        </div>

                    )

                }


               
            </div>

        </div>

    );

}


export default MyDesigns;