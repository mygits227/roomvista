import React, {useEffect,useState} from "react";
import axios from "axios";
import { useNavigate, useParams} from "react-router-dom";
import "../styles/AddRoom.css";


function EditRoom() {

    const navigate = useNavigate();

    const { id } = useParams();


    const [room, setRoom] = useState({

        room_name: "",
        room_type: "",
        interior_style: "",
        budget: "",
        wall_color: "",
        description: "",
        room_image: ""

    });


    const [selectedImage, setSelectedImage] =
        useState(null);


    // ==========================================
    // LOAD SELECTED ROOM
    // ==========================================

    const loadRoom = async () => {

        try {

            const response = await axios.get(

                `https://zealous-possibility-production-b1ef.up.railway.app/room/${id}`

            );


            setRoom({

                room_name:
                    response.data.room_name,

                room_type:
                    response.data.room_type,

                interior_style:
                    response.data.interior_style,

                budget:
                    String(response.data.budget),

                wall_color:
                    response.data.wall_color,

                description:
                    response.data.description,

                room_image:
                    response.data.room_image

            });

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to load room design"

            );

        }

    };


    // ==========================================
    // CALL LOAD ROOM
    // ==========================================

    useEffect(() => {

    loadRoom();

  }, [id]);



    // ==========================================
    // INPUT CHANGE
    // ==========================================

    const changeHandler = (e) => {

        const {

            name,
            value,
            files

        } = e.target;


        if (files) {

            setSelectedImage(
                files[0]
            );

        }

        else {

            setRoom({

                ...room,

                [name]: value

            });

        }

    };



    // ==========================================
    // UPDATE ROOM
    // ==========================================

    const submitHandler = async (e) => {

        e.preventDefault();


        try {

            const formData = new FormData();

            const user_id = sessionStorage.getItem("user_id");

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


            // Only send image if admin selects new image

            if (selectedImage) {

                formData.append(

                    "room_image",

                    selectedImage

                );

            }


            const response = await axios.put(

                `https://zealous-possibility-production-b1ef.up.railway.app/edit-room/${id}`,

                formData,

                {

                    headers: {

                        "Content-Type":
                            "multipart/form-data"

                    }

                }

            );


            alert(

                response.data.message ||

                "Room design updated successfully"

            );


            navigate("/my-design");

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to update room design"

            );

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

                        Edit Room Design

                    </h1>


                    {/* ROOM NAME */}

                    <div className="input-group">

                        <label>

                            Room Name

                        </label>

                        <input

                            type="text"

                            name="room_name"

                            value={room.room_name}

                            onChange={changeHandler}

                        />

                    </div>



                    {/* ROOM TYPE */}

                    <h3 className="section-title">

                        Room Type

                    </h3>


                    <div className="room-grid">


                        <div

                            className={`room-card ${
                                room.room_type ===
                                "Living Room"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    room_type:
                                        "Living Room"

                                })

                            }

                        >

                            🛋️

                            <span>

                                Living Room

                            </span>

                        </div>



                        <div

                            className={`room-card ${
                                room.room_type ===
                                "Bedroom"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    room_type:
                                        "Bedroom"

                                })

                            }

                        >

                            🛏️

                            <span>

                                Bedroom

                            </span>

                        </div>



                        <div

                            className={`room-card ${
                                room.room_type ===
                                "Kitchen"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    room_type:
                                        "Kitchen"

                                })

                            }

                        >

                            🍽️

                            <span>

                                Kitchen

                            </span>

                        </div>


                    </div>



                    {/* INTERIOR STYLE */}

                    <h3 className="section-title">

                        Interior Style

                    </h3>


                    <div className="style-grid">


                        <div

                            className={`style-card ${
                                room.interior_style ===
                                "Modern"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    interior_style:
                                        "Modern"

                                })

                            }

                        >

                            Modern

                        </div>



                        <div

                            className={`style-card ${
                                room.interior_style ===
                                "Luxury"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    interior_style:
                                        "Luxury"

                                })

                            }

                        >

                            Luxury

                        </div>



                        <div

                            className={`style-card ${
                                room.interior_style ===
                                "Minimal"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    interior_style:
                                        "Minimal"

                                })

                            }

                        >

                            Minimal

                        </div>


                    </div>



                    {/* BUDGET */}

                    <h3 className="section-title">

                        Budget

                    </h3>


                    <div className="budget-grid">


                        <div

                            className={`budget-card ${
                                room.budget === "20000"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    budget: "20000"

                                })

                            }

                        >

                            ₹20K

                        </div>



                        <div

                            className={`budget-card ${
                                room.budget === "40000"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    budget: "40000"

                                })

                            }

                        >

                            ₹40K

                        </div>



                        <div

                            className={`budget-card ${
                                room.budget === "60000"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    budget: "60000"

                                })

                            }

                        >

                            ₹60K

                        </div>


                    </div>



                    {/* WALL COLOR */}

                    <h3 className="section-title">

                        Wall Color

                    </h3>


                    <div className="color-grid">


                        <div

                            className={`color-circle white ${
                                room.wall_color === "White"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    wall_color:
                                        "White"

                                })

                            }

                        />


                        <div

                            className={`color-circle sage ${
                                room.wall_color ===
                                "Sage Green"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    wall_color:
                                        "Sage Green"

                                })

                            }

                        />


                        <div

                            className={`color-circle blue ${
                                room.wall_color === "Blue"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    wall_color:
                                        "Blue"

                                })

                            }

                        />


                        <div

                            className={`color-circle grey ${
                                room.wall_color === "Grey"
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>

                                setRoom({

                                    ...room,

                                    wall_color:
                                        "Grey"

                                })

                            }

                        />


                    </div>



                    {/* DESCRIPTION */}

                    <div className="input-group full-width">

                        <label>

                            Description

                        </label>


                        <textarea

                            rows="5"

                            name="description"

                            value={room.description}

                            onChange={changeHandler}

                        />

                    </div>



                    {/* CURRENT IMAGE */}

                    <div className="input-group full-width">

                        <label>

                            Current Room Image

                        </label>


                        {
                            room.room_image && (

                                <img

                                    src={
                                        `https://zealous-possibility-production-b1ef.up.railway.app/uploads/${room.room_image}`
                                    }

                                    alt="Room"

                                    className="result-image"

                                />

                            )

                        }

                    </div>



                    {/* NEW IMAGE */}

                    <div className="input-group full-width">

                        <label>

                            Change Room Image
                            (Optional)

                        </label>


                        <input

                            type="file"

                            name="room_image"

                            accept="image/*"

                            onChange={changeHandler}

                        />

                    </div>



                    <button

                        type="submit"

                        className="save-btn"

                    >

                        Update Room Design

                    </button>


                </form>


            </div>

        </div>

    );

}


export default EditRoom;