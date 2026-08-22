import React, {
    useEffect,
    useState
} from "react";

import axios from "axios";

import "../styles/MyAccount.css";


function MyAccount() {

    const [user, setUser] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [message, setMessage] =
        useState("");


    // ==========================================
    // LOAD ACCOUNT
    // ==========================================

    const loadAccount = async () => {

        try {

            const user_id =
                sessionStorage.getItem("user_id");


            if (!user_id) {

                setMessage(
                    "Please login first."
                );

                setLoading(false);

                return;

            }


            const response =
                await axios.get(

                    `https://zealous-possibility-production-b1ef.up.railway.app/my-account/${user_id}`

                );


            console.log(
                "Account:",
                response.data
            );


            setUser(
                response.data.user
            );

        }

        catch (err) {

            console.log(err);

            setMessage(

                err.response?.data?.message ||

                "Unable to load account details."

            );

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOAD WHEN PAGE OPENS
    // ==========================================

    useEffect(() => {

        loadAccount();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="account-page">

                <div className="account-message">

                    Loading account details...

                </div>

            </div>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (!user) {

        return (

            <div className="account-page">

                <div className="account-message">

                    {message}

                </div>

            </div>

        );

    }


    return (

        <div className="account-page">


            {/* ================= HEADER ================= */}

            <div className="account-header">

                <h1>

                    My Account

                </h1>

                <p>

                    View your RoomVista account information.

                </p>

            </div>


            {/* ================= ACCOUNT CARD ================= */}

            <div className="account-card">


                {/* PROFILE */}

                <div className="account-profile">

                    <div className="profile-icon">

                        👤

                    </div>


                    <div>

                        <h2>

                            {user.full_name}

                        </h2>

                        <p>

                            {user.email}

                        </p>

                    </div>

                </div>


                {/* ================= DETAILS ================= */}

                <div className="account-details">


                    <div className="account-detail">

                        <span className="detail-icon">

                            📱

                        </span>

                        <div>

                            <small>

                                Phone Number

                            </small>

                            <p>

                                {user.phone || "Not provided"}

                            </p>

                        </div>

                    </div>


                    <div className="account-detail">

                        <span className="detail-icon">

                            📍

                        </span>

                        <div>

                            <small>

                                City

                            </small>

                            <p>

                                {user.city || "Not provided"}

                            </p>

                        </div>

                    </div>


                    <div className="account-detail">

                        <span className="detail-icon">

                            🔐

                        </span>

                        <div>

                            <small>

                                Account Type

                            </small>

                            <p>

                                {user.is_admin === "Yes"

                                    ? "Administrator"

                                    : "User"

                                }

                            </p>

                        </div>

                    </div>


                    <div className="account-detail">

                        <span className="detail-icon">

                            📅

                        </span>

                        <div>

                            <small>

                                Joined Date

                            </small>

                            <p>

                                {user.created_at
                                    ? new Date(
                                        user.created_at
                                      ).toLocaleDateString(
                                        "en-IN",
                                        {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric"
                                        }
                                      )
                                    : "Not available"
                                }

                            </p>

                        </div>

                    </div>


                </div>


            </div>

        </div>

    );

}


export default MyAccount;