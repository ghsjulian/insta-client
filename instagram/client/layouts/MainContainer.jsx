import React from "react";
import "../styles/app.style.css";

const MainContainer = ({ children }) => {
    return <div className="app"><div className="main-container">{children}</div></div>;
};

export default MainContainer;
