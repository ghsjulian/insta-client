import React from "react";

const UserProfile = () => {
    return (
        <section>
            <div className="profile-area">
                <div className="cover">
                    <div className="add-cover">
                        <i className="fas fa-camera"></i>
                    </div>
                    <img src="/icons/ghs.jpg" />
                    <div className="profile">
                        <div className="add-profile">
                        <i className="fas fa-camera"></i>
                    </div>
                        <img src="/icons/ghs.jpg" />
                    </div>
                </div>
                <div className="profile-info">
                    <h3>Ghs Julian</h3>
                    <p>ghsjulian@gmail.com</p>
                    <p>Joind Since - 12 March 2025</p>

                    <div className="action-area">
                        <button className="follow">
                            <i className="fas fa-plus"></i>
                            Follow
                        </button>
                        <button className="message">
                            <i className="fas fa-comments"></i>
                            Message
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UserProfile;
