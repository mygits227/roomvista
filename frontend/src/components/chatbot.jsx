import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

import "../styles/ChatBot.css";


function ChatBot() {

    const [isOpen, setIsOpen] = useState(false);

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);


    // ==========================================
    // SEND MESSAGE
    // ==========================================

    const sendMessage = async (e) => {

        e.preventDefault();

        const userMessage = message.trim();

        if (!userMessage || loading) {
            return;
        }


        // Show user message immediately

        setMessages((prev) => [

            ...prev,

            {
                sender: "user",
                text: userMessage
            }

        ]);


        setMessage("");

        setLoading(true);


        try {

            const response = await axios.post(

                "https://zealous-possibility-production-b1ef.up.railway.app/chat",

                {
                    message: userMessage
                }

            );


            setMessages((prev) => [

                ...prev,

                {
                    sender: "bot",
                    text:
                        response.data.reply ||
                        "Sorry, I couldn't generate a response."
                }

            ]);

        }

        catch (err) {

            console.log("Chatbot Error:", err);


            setMessages((prev) => [

                ...prev,

                {
                    sender: "bot",
                    text:
                        err.response?.data?.message ||
                        "Unable to connect to RoomVista Assistant."
                }

            ]);

        }

        finally {

            setLoading(false);

        }

    };


    return (

        <div className="chatbot-wrapper">


            {/* ======================================
                CHAT WINDOW
            ====================================== */}

            {

                isOpen && (

                    <div className="chatbot-window">


                        {/* HEADER */}

                        <div className="chatbot-header">

                            <div className="chatbot-title">

                                <div className="chatbot-avatar">

                                    🤖

                                </div>


                                <div>

                                    <h3>

                                        RoomVista Assistant

                                    </h3>

                                    <span>

                                        AI Interior Planner

                                    </span>

                                </div>

                            </div>


                            <button

                                className="chatbot-close"

                                onClick={() =>
                                    setIsOpen(false)
                                }

                            >

                                ×

                            </button>

                        </div>



                        {/* MESSAGES */}

                        <div className="chatbot-messages">


                            {

                                messages.length === 0 && (

                                    <div className="chatbot-welcome">

                                        <div className="welcome-icon">

                                            🏠

                                        </div>

                                        <h4>

                                            Welcome to RoomVista!

                                        </h4>

                                        <p>

                                            Ask me about room designs,
                                            styles, colors, budgets or
                                            how to use RoomVista.

                                        </p>

                                    </div>

                                )

                            }


                            {

                                messages.map((msg, index) => (

                                    <div

                                        key={index}

                                        className={
                                            `chat-message ${
                                                msg.sender === "user"
                                                    ? "user-message"
                                                    : "bot-message"
                                            }`
                                        }

                                    >

                                       <div className="message-bubble">

                                            {msg.sender === "bot" ? (

                                                <ReactMarkdown>

                                                    {msg.text}

                                                </ReactMarkdown>

                                            ) : (

                                                msg.text

                                            )}

                                        </div>

                                    </div>

                                ))

                            }


                            {

                                loading && (

                                    <div className="chat-message bot-message">

                                        <div className="message-bubble typing">

                                            <span></span>
                                            <span></span>
                                            <span></span>

                                        </div>

                                    </div>

                                )

                            }


                        </div>



                        {/* INPUT */}

                        <form

                            className="chatbot-input-area"

                            onSubmit={sendMessage}

                        >

                            <input

                                type="text"

                                placeholder="Ask RoomVista Assistant..."

                                value={message}

                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }

                            />


                            <button

                                type="submit"

                                disabled={
                                    !message.trim() ||
                                    loading
                                }

                            >

                                ➤

                            </button>

                        </form>

                    </div>

                )

            }



            {/* ======================================
                FLOATING BUTTON
            ====================================== */}

            <button

                className={
                    `chatbot-toggle ${
                        isOpen ? "chat-open" : ""
                    }`
                }

                onClick={() =>
                    setIsOpen(!isOpen)
                }

                aria-label="Open RoomVista Assistant"

            >

                {

                    isOpen

                        ? "×"

                        : "🤖"

                }

            </button>


        </div>

    );

}


export default ChatBot;