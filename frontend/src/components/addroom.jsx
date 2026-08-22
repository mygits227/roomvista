import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import {MdChair} from "react-icons/md";

import "../styles/AddRoom.css";

function AddRoom() {

    const isAdmin = sessionStorage.getItem("is_admin");
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    const [room, setRoom] = useState({

        room_name: "",
        room_type: "",
        interior_style: "",
        budget: "",
        wall_color: "",
        description: "",
        room_image: ""
 
    });
        
        const [rooms, setRooms] = useState([]);
        const [message, setMessage] = useState("");
        const [loading, setLoading] = useState(false);
        
    const changeHandler = (e) => {

    const { name, value, files } = e.target;

    const fieldValue =
        files ? files[0] : value;


    setRoom({

        ...room,

        [name]: fieldValue

    });


    // Remove error when user enters/selects data

    if (fieldValue) {

        setErrors({

            ...errors,

            [name]: ""

        });

    }

};

const validateForm = () => {

    let newErrors = {};


    // ==========================================
    // ADMIN VALIDATION
    // ==========================================

    if (isAdmin === "Yes") {

        if (!room.room_name.trim()) {

            newErrors.room_name =
                "Room name is required";

        }

        if (!room.description.trim()) {

            newErrors.description =
                "Description is required";

        }

        if (!room.room_image) {

            newErrors.room_image =
                "Please select a room image";

        }

    }


    // ==========================================
    // COMMON VALIDATION
    // ==========================================

    if (!room.room_type) {

        newErrors.room_type =
            "Please select a room type";

    }


    if (!room.interior_style) {

        newErrors.interior_style =
            "Please select an interior style";

    }


    if (!room.budget) {

        newErrors.budget =
            "Please select a budget";

    }


    if (!room.wall_color) {

        newErrors.wall_color =
            "Please select a wall color";

    }


    setErrors(newErrors);


    return Object.keys(newErrors).length === 0;

};
    const saveDesign = async (roomToSave) => {

    try {

        const user_id =
            sessionStorage.getItem("user_id");


        if (!user_id) {

            alert("Please login first.");

            return;

        }


        const response = await axios.post(

            "https://zealous-possibility-production-b1ef.up.railway.app/save-design",

            {

                user_id: user_id,

                room_id: roomToSave.room_id

            }

        );


        alert(

            response.data.message ||

            "Design saved successfully!"

        );

        navigate("/my-design");

    }

    catch (err) {

        console.log(err);


        alert(

            err.response?.data?.message ||

            "Unable to save design."

        );

    }

};
const submitHandler = async (e) => {

    e.preventDefault();

    if (!validateForm()) {

        return;

    }


    setLoading(true);

   

    setRooms([]);

    setMessage("");

    try {

        // ==========================================
        // ADMIN → ADD ROOM
        // ==========================================

        if (isAdmin === "Yes") {

            const formData = new FormData();

            const user_id = sessionStorage.getItem("user_id");

            console.log("User ID:", user_id);

            formData.append("user_id", user_id);

            formData.append(
                "room_name",
                room.room_name
            );

            formData.append(
                "room_type",
                room.room_type
            );

            formData.append(
                "interior_style",
                room.interior_style
            );

            formData.append(
                "budget",
                room.budget
            );

            formData.append(
                "wall_color",
                room.wall_color
            );

            formData.append(
                "description",
                room.description
            );

            formData.append(
                "room_image",
                room.room_image
            );


            const response = await axios.post(

                "https://zealous-possibility-production-b1ef.up.railway.app/add-room",

                formData,

                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data"
                    }
                }

            );


            setMessage(
                response.data.message ||
                "Room design added successfully."
            );


            // Clear form after successful insert

            setRoom({

                room_name: "",
                room_type: "",
                interior_style: "",
                budget: "",
                wall_color: "",
                description: "",
                room_image: ""

            });

        }


        // ==========================================
        // USER → FIND ROOM
        // ==========================================

        else {

            const response = await axios.post(

                "https://zealous-possibility-production-b1ef.up.railway.app/find-room",

                {

                    room_type:
                        room.room_type,

                    interior_style:
                        room.interior_style,

                    budget:
                        room.budget,

                    wall_color:
                        room.wall_color

                }

            );


            console.log(
                "Find Room:",
                response.data
            );


            setMessage(
                response.data.message
            );


            setRooms(
                response.data.rooms || []
            );

            

        }

         

    }

    catch (err) {

        console.log(err);


        setMessage(

            err.response?.data?.message ||

            "Something went wrong."

        );

    }

    finally {

        setLoading(false);

    }

};
    return (

        <div className="addroom-page">
              
            <div className="addroom-container">

               

                <form
                    className="addroom-form"
                    onSubmit={submitHandler}
                >
                  
                    <h1 className="page-title">

                        Create My Design

                        </h1>
                    {/* ================= ADMIN ================= */}

                    {

                        isAdmin === "Yes" &&

                        <>

                            <div className="input-group">

                                <label>Room Name</label>

                                <input

                                    type="text"

                                    name="room_name"

                                    placeholder="Enter Room Name"

                                    value={room.room_name}

                                    onChange={changeHandler}

                                />
                                {
                                    errors.room_name && (

                                        <p className="error-text">

                                            {errors.room_name}

                                        </p>

                                    )
                                }

                            </div>

                        </>

                    }

                    {/* ================= COMMON ================= */}


                          <h3 className="section-title">

                            Room Type

                         </h3>
                        
                        

                        <div className="room-grid">

                         <div

                            className={`room-card ${room.room_type==="Living Room"?"active":""}`}

                                onClick={()=>{setRoom({...room,room_type:"Living Room"}); 
                                             setErrors({ ...errors,room_type: ""});
                            }}>
                                🛋️

                                <span>

                                    Living Room

                                </span>

                         </div>

                         <div

                           className={`room-card ${room.room_type==="Bedroom"?"active":""}`}

                            onClick={()=>{setRoom({...room,room_type:"Bedroom"}); 
                                             setErrors({ ...errors,room_type: ""});
                            }}>

                            🛏️

                            <span>

                                Bedroom

                            </span>

                         </div>

                         <div

                           className={`room-card ${room.room_type==="Kitchen"?"active":""}`}

                            onClick={()=>{setRoom({...room,room_type:"Kitchen"}); 
                                             setErrors({ ...errors,room_type: ""});
                            }}>

                            🍽️

                            <span>

                                Kitchen

                            </span>

                         </div>
                        {
                            errors.room_type && (

                                <p className="error-text">

                                    {errors.room_type}

                                </p>

                            )
                        }

                    </div>

                    

                    <h3 className="section-title">

                        Interior Style

                    </h3>

                    <div className="style-grid">

                        <div
                            className={`style-card ${room.interior_style==="Modern"?"active":""}`}
                            onClick={() => {setRoom({...room,interior_style: "Modern"});
                                            setErrors({...errors,interior_style: ""});
                         }}>

                            Modern

                        </div>

                        <div
                            className={`style-card ${room.interior_style==="Luxury"?"active":""}`}
                            onClick={() => {setRoom({...room,interior_style: "Luxury"});
                                            setErrors({...errors,interior_style: ""});
                        }}>

                            Luxury

                        </div>

                        <div
                            className={`style-card ${room.interior_style==="Minimal"?"active":""}`}
                            onClick={() => {setRoom({...room,interior_style: "Minimal"});
                                            setErrors({...errors,interior_style: ""});
                        }}
                        >

                            Minimal

                        </div>
                        {
                            errors.interior_style && (

                                <p className="error-text">

                                    {errors.interior_style}

                                </p>

                            )
                        }

                    </div>

                   <h3 className="section-title">

                        Budget

                    </h3>

                    <div className="budget-grid">

                        <div
                            className={`budget-card ${room.budget==="20000"?"active":""}`}
                            onClick={() => {setRoom({...room,budget: "20000"});
                                            setErrors({...errors,budget: ""});
                       }}
                        >

                            ₹20K

                        </div>

                        <div
                            className={`budget-card ${room.budget==="40000"?"active":""}`}
                            onClick={() => {setRoom({...room,budget: "40000"});
                                            setErrors({...errors,budget: ""});
                        }}>

                            ₹40K

                        </div>

                        <div
                            className={`budget-card ${room.budget==="60000"?"active":""}`}
                            onClick={() => {setRoom({...room,budget: "60000"});
                                            setErrors({...errors,budget: ""});
                        }}>

                            ₹60K

                        </div>

                    </div>
                    <h3 className="section-title">

                        Wall Color

                    </h3>

                    <div className="color-grid">

                       <div
                            className={`color-circle white ${room.wall_color==="White"?"active":""}`}
                            onClick={() => {setRoom({...room,wall_color: "White"});
                                            setErrors({...errors,wall_color: ""});
                        }}
                        />

                        <div
                            className={`color-circle sage ${room.wall_color==="Sage Green"?"active":""}`}
                            onClick={() => {setRoom({...room,wall_color: "Sage Green"});
                                            setErrors({...errors,wall_color: ""});
                        }}
                        />

                        <div
                            className={`color-circle blue ${room.wall_color==="Blue"?"active":""}`}
                            onClick={() => {setRoom({...room,wall_color: "Blue"});
                                            setErrors({...errors,wall_color: ""});
                        }}
                        />

                        <div
                            className={`color-circle grey ${room.wall_color==="Grey"?"active":""}`}
                            onClick={() => {setRoom({...room,wall_color: "Grey"});
                                            setErrors({...errors,wall_color: ""});
                        }}
                        />

                    </div>

                    {/* ================= ADMIN ONLY ================= */}

                    {

                        isAdmin === "Yes" &&

                        <>

                            <div className="input-group full-width">

                                <label>Description</label>

                                <textarea

                                    rows="5"

                                    name="description"

                                    placeholder="Enter Room Description"

                                    value={room.description}

                                    onChange={changeHandler}

                                />
                                {
                                    errors.description && (

                                        <p className="error-text">

                                            {errors.description}

                                        </p>

                                    )
                                }

                            </div>

                            <div className="input-group full-width">

                                <label>Upload Room Image</label>

                                <input

                                    type="file"

                                    name="room_image"

                                    accept="image/*"

                                    onChange={changeHandler}

                                />
                                {
                                    errors.room_image && (

                                        <p className="error-text">

                                            {errors.room_image}

                                        </p>

                                    )
                                }

                            </div>

                        </>

                    }

                    <button
                        type="submit"
                        className="save-btn"
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Please wait..."
                                : isAdmin === "Yes"
                                    ? "Save Room"
                                    : "Find Matching Design"
                        }
                    </button>

                </form>

                {
                    isAdmin === "Yes" && (

                        <div className="bulk-upload">

                            <h2>

                                Bulk Upload Rooms

                            </h2>

                            <p>

                                Upload multiple room designs using an Excel file.

                            </p>


                            <Link

                                to="/bulk-upload"

                                className="upload-btn"

                            >

                                Bulk Upload

                            </Link>

                        </div>

                    )
                }
                {
                    message && (

                        <div className="search-message">

                            <h3>{message}</h3>

                        </div>

                    )
                }


                {
                    rooms.length > 0 && (

                        <div className="room-results">

                            {rooms.map((roomItem) => (

                                <div
                                    className="room-result"
                                    key={roomItem.room_id}
                                >

                                    <img
                                        src={`https://zealous-possibility-production-b1ef.up.railway.app/uploads/${roomItem.room_image}`}
                                        alt={roomItem.room_name}
                                        className="result-image"
                                    />

                                    <div className="result-details">

                                        <h3>
                                            {roomItem.room_name}
                                        </h3>

                                        <p>
                                            <strong>Room:</strong>{" "}
                                            {roomItem.room_type}
                                        </p>

                                        <p>
                                            <strong>Style:</strong>{" "}
                                            {roomItem.interior_style}
                                        </p>

                                        <p>
                                            <strong>Budget:</strong>{" "}
                                            ₹{roomItem.budget}
                                        </p>

                                        <p>
                                            <strong>Wall Color:</strong>{" "}
                                            {roomItem.wall_color}
                                        </p>

                                        <p>
                                            {roomItem.description}
                                        </p>

                                    </div>

                                    <button
                                        className="save-btn"
                                        onClick={() => saveDesign(roomItem)}
                                    >
                                        💾 Save Design
                                    </button>

                                </div>

                            ))}

                        </div>

                    )
                }
            </div>

        </div>

    );

}

export default AddRoom;