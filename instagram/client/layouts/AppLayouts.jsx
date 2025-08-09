import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import RightSidebar from "../components/RightSidebar";
import "../styles/app.layout.css";
import "../fonts/css/all.min.css";

const AppLayouts = () => {
    return (
        <>
            <Header />
            <Sidebar />
            <RightSidebar />
            <main>
                <Outlet />
            </main>
        </>
    );
};

export default AppLayouts;
