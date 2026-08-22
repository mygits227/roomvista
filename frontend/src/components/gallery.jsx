import React, {
    useEffect,
    useState
} from "react";

import axios from "axios";

import "../styles/Gallery.css";


function Gallery() {


    const [rooms, setRooms] =useState([]);
    const [loading, setLoading] =useState(true);
    const [message, setMessage] =useState("");

     const [page, setPage] = useState(1);
     const [limit] = useState(8);
    const [totalPages, setTotalPages] = useState(1);


    // ==========================================
    // LOAD ADMIN ROOM DESIGNS
    // ==========================================

    const loadGallery = async () => {

        try {

            const response = await axios.get(
                `https://zealous-possibility-production-b1ef.up.railway.app/gallery?page=${page}&limit=${limit}`
            );


            console.log(

                "Gallery Designs:",

                response.data

            );


            setRooms(

                response.data.rooms || []

            );

            setTotalPages(response.data.totalPages);

            if (

                response.data.rooms.length === 0

            ) {

                setMessage(

                    "No room designs available yet."

                );

            }


        }

        catch (err) {

            console.log(err);


            setMessage(

                err.response?.data?.message ||

                "Unable to load gallery designs."

            );

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // CALL GALLERY API
    // ==========================================

    useEffect(() => {

    loadGallery();

}, [page]);



    return (

        <div className="gallery-page">


            {/* ================= HEADER ================= */}

            <div className="gallery-header">


                <h1>

                    Room Design Gallery

                </h1>


                <p>

                    Explore our collection of beautiful
                    interior room designs.

                </p>


            </div>



            {/* ================= LOADING ================= */}

            {

                loading && (

                    <div className="gallery-message">

                        <h3>

                            Loading room designs...

                        </h3>

                    </div>

                )

            }



            {/* ================= MESSAGE ================= */}

            {

                !loading &&

                message &&

                rooms.length === 0 && (

                    <div className="gallery-message">

                        <h3>

                            {message}

                        </h3>

                    </div>

                )

            }



            {/* ================= ROOM GALLERY ================= */}

            {

                !loading &&

                rooms.length > 0 && (

                    <div className="gallery-grid">


                        {

                            rooms.map(

                                (roomItem) => (

                                    <div

                                        className="gallery-card"

                                        key={
                                            roomItem.room_id
                                        }

                                    >


                                        {/* ROOM IMAGE */}

                                        <div className="gallery-image-box">

                                            <img

                                                src={
                                                    `https://zealous-possibility-production-b1ef.up.railway.app/uploads/${roomItem.room_image}`
                                                }

                                                alt={
                                                    roomItem.room_name
                                                }

                                                className="gallery-image"

                                            />

                                        </div>



                                        {/* ROOM DETAILS */}

                                        <div className="gallery-details">


                                            <h2>

                                                {
                                                    roomItem.room_name
                                                }

                                            </h2>


                                            <div className="gallery-info">


                                                <span>

                                                    🏠 {
                                                        roomItem.room_type
                                                    }

                                                </span>


                                                <span>

                                                    ✨ {
                                                        roomItem.interior_style
                                                    }

                                                </span>
                                                <span>

                                                    💰 ₹{
                                                        roomItem.budget
                                                    }

                                                </span>


                                                <span>

                                                    🎨 {
                                                        roomItem.wall_color
                                                    }

                                                </span>



                                            </div>



                                            {/* <div className="gallery-info">


                                                <span>

                                                    💰 ₹{
                                                        roomItem.budget
                                                    }

                                                </span>


                                                <span>

                                                    🎨 {
                                                        roomItem.wall_color
                                                    }

                                                </span>


                                            </div> */}



                                            <p className="gallery-description">

                                                {
                                                    roomItem.description
                                                }

                                            </p>


                                        </div>


                                    </div>

                                )

                            )

                        }


                    </div>

                )

            }
            {
                !loading &&
                rooms.length > 0 &&
                totalPages > 1 && (

                    <div className="pagination">

                        <button
                            onClick={() => setPage(page - 1)}
                            disabled={page === 1}
                        >
                            Previous
                        </button>


                        <span>
                            Page {page} of {totalPages}
                        </span>


                        <button
                            onClick={() => setPage(page + 1)}
                            disabled={page === totalPages}
                        >
                            Next
                        </button>

                    </div>

                )
            }


        </div>

    );

}


export default Gallery;