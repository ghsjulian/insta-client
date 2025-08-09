import React from "react";
import useAppStore from "../store/useAppStore";

const Sidebar = () => {
    const { isMobileRight, isMobileLeft, mobileLeft, mobileRight } =
        useAppStore();
    return (
        <div
            className={isMobileLeft ? "left-side-bar mobile" : "left-side-bar"}
        >
            <div className="back">
                <i onClick={mobileLeft} className="fas fa-arrow-left"></i>
            </div>
            <h3>Your Chats & Followers</h3>
            <div className="list">
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
                <div className="user">
                    <div className="left">
                        <img src="/icons/ghs.jpg" />
                        <span>Ghs Julian </span>
                    </div>
                    <div className="more">...</div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
