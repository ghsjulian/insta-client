import React from "react";
import useAppStore from "../store/useAppStore";

const RightSidebar = () => {
    const { isMobileRight, isMobileLeft, mobileLeft, mobileRight } =
        useAppStore();
    return (
        <div
            className={
                isMobileRight ? "right-side-bar mobile-right" : "right-side-bar"
            }
        >
            <div className="back">
                <i onClick={mobileRight} className="fas fa-arrow-left"></i>
            </div>
            <h3>Main Menu & Settings</h3>
            <div className="list">
                <div className="option">
                    <i className="fas fa-home"></i>
                    <span>Home & News Feed</span>
                </div>
                <div className="option">
                    <i className="fas fa-comments"></i>
                    <span>Messages & Chats</span>
                </div>
                <div className="option">
                    <i className="fas fa-bell"></i>
                    <span>Notifications & Status</span>
                </div>
                <div className="option">
                    <i className="fas fa-user-circle"></i>
                    <span>Your Account & Profile</span>
                </div>
                <div className="option">
                    <i className="fas fa-video"></i>
                    <span>Reels & Videos</span>
                </div>
                <div className="option">
                    <i className="fas fa-search"></i>
                    <span>Search Peoples/Medias</span>
                </div>
                <div className="option">
                    <i className="fas fa-user"></i>
                    <span>Find Peoples</span>
                </div>
                <div className="option">
                    <i className="fas fa-gear"></i>
                    <span>Account & Settings</span>
                </div>
                <div className="option">
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
                <div className="option">
                    <i className="fas fa-file-alt"></i>
                    <span>Terms & Condition</span>
                </div>
                <div className="option">
                    <i className="fas fa-lock"></i>
                    <span>Privacy & Policy</span>
                </div>
                <div className="option">
                    <i className="fas fa-phone"></i>
                    <span>Contact US</span>
                </div>
                <div className="option">
                    <i className="fas fa-info-circle"></i>
                    <span>About US</span>
                </div>
            </div>
        </div>
    );
};

export default RightSidebar;
