import React, { useEffect } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from "react-router-dom";
import AppLayouts from "./layouts/AppLayouts";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Chats from "./pages/Chats";
import Inbox from "./pages/Inbox";

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<AppLayouts />}>
                    <Route path="/" exact element={<Home />} />
                    <Route path="/profile/:id" element={<Profile />} />
                    <Route path="/chats" element={<Chats />} />
                    <Route path="/inbox/:id" element={<Inbox />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;
