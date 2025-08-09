import React, { useState, useRef, useEffect } from "react";

const PostContainer = () => {
    const commentArea = useRef(null);

    const handleSeeMore = (target, postId) => {
        let post = document.querySelector("#" + postId);
        if (post.getAttribute("see") === "OFF") {
            post.style.height = "auto";
            target.textContent = "See Less";
            post.setAttribute("see", "ON");
        } else {
            post.setAttribute("see", "OFF");
            post.style.height = "100px";
            target.textContent = "...See More";
        }
    };
    const handleReact = (target, postId) => {
        if (target.getAttribute("class").split(" ").length === 2) {
            target.classList.add("reacted");
        } else {
            target.classList.remove("reacted");
            target.style.transform = "scale(0)";
            setTimeout(() => {
                target.style.transform = "scale(1)";
                target.style.transition = ".3s ease-in";
            }, 400);
        }
    };
    const handleComment = (target, postId) => {
        commentArea.current.style.display = "flex";
    };
    const closeComment = () => {
        commentArea.current.style.display = "none";
    };

    return (
        <>
            <section className="post-container">
                <div className="post">
                    <div className="user">
                        <img src="/icons/ghs.jpg" alt="User Image" />
                        <div>
                            <span>Ghs Julian</span>
                            <time>Posted 2 Hours Ago</time>
                        </div>
                    </div>
                    <div className="more">
                        <span>...</span>
                    </div>
                    <p id="post-id-1" see="OFF">
                        I have added more advanced functionalities like file
                        validation when user select file. Live view after
                        completing upload process. It will show the progress
                        loading system while file will being upload. information
                        about a uploaded or selected file. i learn how to get
                        bytes from files and total size etc and many more. i
                        have hosted this project on live free server you can see
                        the demo easily.
                    </p>
                    <div
                        onClick={e => {
                            handleSeeMore(e.target, "post-id-1");
                        }}
                        className="see-more"
                    >
                        ...See More
                    </div>
                    <div className="post-action">
                        <button>
                            <i
                                onClick={e => {
                                    handleReact(e.target, "postId");
                                }}
                                className="fas fa-heart"
                            ></i>
                            <span>234K</span>
                        </button>
                        <button
                            onClick={e => {
                                handleComment(e.target, "postId");
                            }}
                        >
                            <i className="fas fa-comments"></i>
                            <span>160</span>
                        </button>
                        <button>
                            <i className="fas fa-share"></i>
                            <span>50</span>
                        </button>
                    </div>
                </div>
            </section>
            <section className="post-container">
                <div className="post">
                    <div className="user">
                        <img src="/icons/ghs.jpg" alt="User Image" />
                        <div>
                            <span>Ghs Julian</span>
                            <time>Posted 2 Hours Ago</time>
                        </div>
                    </div>
                    <div className="more">
                        <span>...</span>
                    </div>
                    <p id="post-id-2">
                        I have added more advanced functionalities like file
                        validation when user select file. Live view after
                        completing upload process. It will show the progress
                        loading system while file will being upload. information
                        about a uploaded or selected file. i learn how to get
                        bytes from files and total size etc and many more. i
                        have hosted this project on live free server you can see
                        the demo easily.
                    </p>
                    <div
                        onClick={e => {
                            handleSeeMore(e.target, "post-id-2");
                        }}
                        className="see-more"
                    >
                        ...See More
                    </div>
                    <div className="post-action">
                        <button>
                            <i className="fas fa-heart loved"></i>
                            <span>234K</span>
                        </button>
                        <button>
                            <i className="fas fa-comments"></i>
                            <span>160</span>
                        </button>
                        <button>
                            <i className="fas fa-share"></i>
                            <span>50</span>
                        </button>
                    </div>
                </div>
            </section>
            <section className="post-container">
                <div className="post">
                    <div className="user">
                        <img src="/icons/ghs.jpg" alt="User Image" />
                        <div>
                            <span>Ghs Julian</span>
                            <time>Posted 2 Hours Ago</time>
                        </div>
                    </div>
                    <div className="more">
                        <span>...</span>
                    </div>
                    <p id="post-id-3">
                        I have added more advanced functionalities like file
                        validation when user select file. Live view after
                        completing upload process. It will show the progress
                        loading system while file will being upload. information
                        about a uploaded or selected file. i learn how to get
                        bytes from files and total size etc and many more. i
                        have hosted this project on live free server you can see
                        the demo easily.
                    </p>
                    <div
                        onClick={e => {
                            handleSeeMore(e.target, "post-id-3");
                        }}
                        className="see-more"
                    >
                        ...See More
                    </div>
                    <div className="post-action">
                        <button>
                            <i className="fas fa-heart loved"></i>
                            <span>234K</span>
                        </button>
                        <button>
                            <i className="fas fa-comments"></i>
                            <span>160</span>
                        </button>
                        <button>
                            <i className="fas fa-share"></i>
                            <span>50</span>
                        </button>
                    </div>
                </div>
            </section>
            <div ref={commentArea} className="comment-area">
                <div onClick={closeComment} className="close">
                    <i className="fas fa-x"></i>
                </div>
                <div className="comment-section">
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                    <div className="comment">
                        <a>
                            <img src="/icons/ghs.jpg" />
                            <span>Ghs Julian</span>
                        </a>
                        <p>This is simple comments!</p>
                        <time>Comment On - 23 January 2025</time>
                    </div>
                </div>
                <div className="comment-input">
                    <img src="/icons/ghs.jpg" />
                    <input type="text" placeholder="Write A Comment..." />
                </div>
            </div>
        </>
    );
};

export default PostContainer;
