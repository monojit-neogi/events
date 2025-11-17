"use client";
import React from "react";
// import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePathname } from "next/navigation";

const Header = () => {
  const { token } = useAuth();
  let email;
  if (typeof window !== "undefined") {
    // Perform localStorage action
    email = localStorage.getItem("email");
  }
  const atIndex = email?.indexOf("@");
  const username = atIndex !== -1 ? email?.substring(0, atIndex) : "";
  console.log("email is : " + email);
  const path = usePathname();

  return (
    <div
      className={`${
        path === "/login" || path === "/register" ? "hidden" : ""
      } site-header`}
    >
      <div className="topbar">
        {/* <div className="container"> */}
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6 col-sm-8">
            {/* <h1 className="logo">
            </h1> */}
            <img
              src="new-logo.png"
              style={{ width: "135px", height: "80px", marginLeft: "50px" }}
              alt=""
              className="logo"
            />{" "}
            {/* <Link href="/">HOME</Link> */}
          </div>
          <div className="col-lg-8 col-md-6 col-sm-4">
            <div className="top-navigation hidden-sm hidden-xs">
              <p
                className="col-lg-2 col-md-6 col-sm-12 d-sm-none d-md-block"
                style={{ textAlign: "end", marginRight: "50px" }}
              >
                {" "}
                {/* <button
                    className="btn btn-primary btn-md btn-block"
                    onClick={handleAndNavigateLogout}
                  >
                    {" "}
                    Log out
                    
                  </button> */}
                {username}
              </p>
            </div>
            <a href="#" className=" d-sm-block d-lg-none menu-toggle">
              <i className="fas fa-bars"></i>
            </a>
          </div>
        </div>
        {/* </div> */}
      </div>
    </div>
  );
};

export default Header;
