import React, { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import useAppStore from "../store/useAppStore";

const Header = () => {
    const notificationRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [isPlus, setPlus] = useState(false);
    const { isMobileRight, isMobileLeft, mobileLeft, mobileRight } =
        useAppStore();

    return (
        <header>
            <h3>Instagram</h3>
            <div className="links">
                <NavLink
                    onClick={e => {
                        e.preventDefault();
                        setIsOpen(!isOpen);
                    }}
                    to="#"
                >
                    <i
                        style={{ color: isOpen && "#097abd" }}
                        className="fas fa-bell"
                    ></i>
                </NavLink>
                <NavLink to="#">
                    <i className="fas fa-comment"></i>
                </NavLink>
                <NavLink
                    onClick={e => {
                        e.preventDefault();
                        setPlus(!isPlus);
                    }}
                    to="#"
                >
                    <i
                        style={{ color: isPlus && "#097abd" }}
                        className="fas fa-plus"
                    ></i>
                </NavLink>
                <NavLink
                    id="mobile-icon"
                    onClick={e => {
                        e.preventDefault();
                        mobileLeft();
                    }}
                    to="#"
                >
                    <i className="fas fa-users"></i>
                </NavLink>
                <NavLink
                    id="mobile-icon"
                    onClick={e => {
                        e.preventDefault();
                        mobileRight();
                    }}
                    to="#"
                >
                    <i className="fa fa-bars"></i>
                </NavLink>
            </div>

            {/*--> Notification Container <--*/}
            <div
                ref={notificationRef}
                className="notification"
                style={{ display: isOpen ? "block" : "none" }}
            >
                <div className="head">
                    <h3>Notifications</h3>
                </div>
                <div className="main">
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                    <div className="noti">
                        <img src="/icons/ghs.jpg" />
                        <p>Alina Lopez Reacted to your post</p>
                    </div>
                </div>
            </div>
            {/*--> Plus Add Container <--*/}
            <div
                style={{ display: isPlus ? "block" : "none" }}
                className="add-option"
            >
                <li>Create Post</li>
                <li>Create Story</li>
                <li>Create Reels</li>
            </div>
        </header>
    );
};

export default Header;
