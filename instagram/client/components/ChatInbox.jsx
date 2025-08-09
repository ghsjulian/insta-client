import React, { useState, useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";
import useMessageStore from "../store/useMessageStore";

const ChatInbox = () => {
    const { messages, sendMessage } = useMessageStore();
    const [typeMessage, setTypedMessage] = useState("");

    const handleMessageSend = () => {
    if(typeMessage === "" || !typeMessage ) return 
    const msgOption = {
            message_text: typeMessage,
            sender_id: "123456",
            receiver_id: "7890",
            time_stamp: "12 July 2025"
        };
        sendMessage(msgOption);
        setTypedMessage("");
    };

    return (
        <div className="inbox">
            <div className="chat-header">
                <div className="user">
                    <img src="/icons/ghs.jpg" />
                    <div>
                        <span>Ghs Julian</span>
                        <p>
                            <div className="status offline"></div>Active Now
                        </p>
                    </div>
                </div>
                <a>
                    <i className="fas fa-info-circle"></i>
                </a>
            </div>
            <div className="chat-container">
                <div className="chat-messages">
                    {messages?.length !== 0 &&
                        messages.map((message, index) => {
                            return (
                                <ChatBubble
                                    key={index}
                                    message={message}
                                    index={index}
                                />
                            );
                        })}
                </div>
            </div>
            <div className="chat-bottom">
                <label className="add-file">
                    <i className="fas fa-plus"></i>
                </label>
                <input
                    type="text"
                    onKeyDown={e => {
                        if (e.keyCode === 13) {
                            handleMessageSend();
                        }
                    }}
                    value={typeMessage}
                    onChange={e => setTypedMessage(e.target.value)}
                    placeholder="Write Message Here..."
                />
                <button onClick={handleMessageSend} className="send">
                    <img src="/icons/send.png" />
                </button>
            </div>
        </div>
    );
};

export default ChatInbox;
