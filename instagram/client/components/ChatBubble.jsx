import React from "react";

const ChatBubble = ({ message, index }) => {
    return (<>
        {/* If It Is Receiver */}
        {/*
        <div className="message received">
                    <div className="message-bubble">Hey, how's it going?</div>
                    <div className="message-time">10:30 AM</div>
                </div>
        */}
        <div index={index} className="message sent">
            <div className="message-bubble">
                {message.message_text}
            </div>
            <div className="message-time">{message.time_stamp}</div>
        </div>
   </> );
};

export default ChatBubble;
