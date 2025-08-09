import { create } from "zustand";
import { useState } from "react";

const useMessageStore = create((set, get) => ({
    messages: [
        {
            message_text: "Hello, how are you",
            sender_id: "123456",
            receiver_id: "7890",
            time_stamp: "12 July 2025"
        }
        ],

    sendMessage: async (msgOption) => {
        set({ messages: [...get().messages, msgOption] });
    }
}));

export default useMessageStore;
