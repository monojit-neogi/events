"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { usePathname } from "next/navigation";

const NavigationBar = () => {
  const { handleLogout } = useAuth();
  const router = useRouter();
  let storedUserString;
  if (typeof window !== "undefined") {
    // Perform localStorage action
    storedUserString = localStorage.getItem("user");
  }
  var storedUser = storedUserString !== undefined ? storedUserString : [];

  console.log("storedUserString: " + storedUserString);

  var storedTokenString;

  if (typeof window !== "undefined") {
    // Perform localStorage action
    storedTokenString = localStorage.getItem("token");
  }
  var storedToken = storedTokenString !== undefined ? storedTokenString : null;
  console.log("storedToken: " + storedToken);
  // console.log("localStorage.getItem('user')" + localStorage.getItem("user"));
  // console.log("localStorage.getItem('token')" + localStorage.getItem("token"));
  const path = usePathname();

  const handleAndNavigateLogout = () => {
    if (typeof window !== "undefined") {
      // Perform localStorage action
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("email");
    }

    handleLogout();
    console.log("logged out");
    router.push("/");
  };
  const handleAndNavigateLogin = () => {
    router.push("/login");
  };
  const handleAndNavigateRegister = () => {
    router.push("/register");
  };

  const [activeLink, setActiveLink] = useState(null); // State to track the active link

  const linkStyle = {
    color: "#007f7b",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "1.2rem",
  };

  const handleMouseEnter = (e) => {
    e.target.style.color = "grey";
    e.target.style.fontWeight = "bold";
  };

  const handleMouseLeave = (e) => {
    if (e.target !== activeLink) {
      e.target.style.color = "#007f7b";
      e.target.style.fontWeight = "bold";
      e.target.style.textDecoration = "none";
    }
  };

  const handleClick = (e) => {
    if (activeLink && activeLink !== e.target) {
      activeLink.style.color = "#007f7b"; // Reset previous active link
    }
    setActiveLink(e.target); // Set the clicked link as active
    e.target.style.color = "#007f7b"; // Change color when clicked
    e.target.style.fontWeight = "bold"; // Change font weight when clicked
  };

  return (
    <header
      suppressHydrationWarning={true}
      className={`${
        path === "/login" || path === "/register" ? "hidden" : ""
      } site-header body`}
      style={{ position: "sticky", top: 0, zIndex: 100 }}
    >
      <div className="main-menu-wrapper">
        <nav className="navigation" style={{ width: "-webkit-fill-available" }}>
          <ul className="sf-menu">
            <li>
              <Link
                href="/"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                href="/upcoming-events"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                EVENTS
              </Link>
              <ul className="dropdown">
                <li>
                  <Link
                    href="/upcoming-events"
                    style={{
                      color: "#007f7b",
                      textDecoration: "none",
                      fontSize: "1.0rem",
                      fontWeight: "bold",
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onClick={handleClick}
                  >
                    Upcoming Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/all-events"
                    style={{
                      color: "#007f7b",
                      textDecoration: "none",
                      fontSize: "1.0rem",
                      fontWeight: "bold",
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onClick={handleClick}
                  >
                    All Events
                  </Link>
                </li>
                {storedToken &&
                  storedUser.toLowerCase() === "admin" && ( // Check if the user role is "member"
                    <li>
                      <Link
                        href="/upload-event"
                        style={{
                          color: "#007f7b",
                          textDecoration: "none",
                          fontSize: "1.0rem",
                          fontWeight: "bold",
                        }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onClick={handleClick}
                      >
                        Add Event
                      </Link>
                    </li>
                  )}
              </ul>
            </li>
            <li>
              <Link
                href="/gallery"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                Gallery
              </Link>
                {storedToken &&
                  storedUser.toLowerCase() === "admin" && (
                    <ul className="dropdown">
                      <li>
                        <Link
                          href="/gallery"
                          style={{
                          color: "#007f7b",
                          textDecoration: "none",
                          fontSize: "1.0rem",
                          fontWeight: "bold",
                        }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onClick={handleClick}
                        >
                          Open Gallery
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gallery-upload"
                          style={{
                          color: "#007f7b",
                          textDecoration: "none",
                          fontSize: "1.0rem",
                          fontWeight: "bold",
                        }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onClick={handleClick}
                        >
                          Upload Images
                        </Link>
                      </li>
                    </ul>
                  )}
            </li>
            
            {storedToken &&
              storedUser.toLowerCase() === "admin" && ( // Check if the user role is "admin"
                <li>
                  <Link
                    href="/users"
                    style={linkStyle}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onClick={handleClick}
                  >
                    Users
                  </Link>
                </li>
              )}
            <li>
              <Link
                href="/about"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                ABOUT
              </Link>
            </li>
            <li>
              <Link
                href="/directors"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                Board Of Directors
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                CONTACT US
              </Link>
            </li>
            {/* {user === "admin" && ( // Check if the user role is "admin" */}
            {/* <li>
              <Link
                href="/users"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                Users
              </Link>
            </li> */}
            {/* )} */}
            <li>
              <Link
                href="#"
                style={linkStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
              >
                PROFILE
              </Link>
              <ul
                className="center justify-center"
                style={{
                  // backgroundColor: "transparent",
                  padding: "0px",
                  margin: "0px",
                }}
              >
                {storedToken && (
                  // <li>
                  <li
                    className="btn btn-primary"
                    onClick={handleAndNavigateLogout}
                    style={{
                      backgroundColor: "white",
                      textAlign: "center",
                      border: "none",
                    }}
                  >
                    <h6 style={{ color: "#007F7B", margin: "0px" }}>Logout</h6>
                  </li>
                  // </li>
                )}
                {!storedToken && (
                  <>
                    <li>
                      <Link href="/login" style={{ padding: "0px" }}>
                        <span
                          className="btn btn-primary"
                          // onClick={handleAndNavigateLogin}
                          style={{
                            backgroundColor: "white",
                            textAlign: "center",
                            border: "none",
                          }}
                        >
                          {" "}
                          <h6 style={{ color: "#007F7B", margin: "0px" }}>
                            Login
                          </h6>
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/register" style={{ padding: "0px" }}>
                        <span
                          className="btn btn-primary"
                          // onClick={handleAndNavigateRegister}
                          style={{
                            backgroundColor: "white",
                            textAlign: "center",
                            border: "none",
                          }}
                        >
                          {" "}
                          <h6 style={{ color: "#007F7B", margin: "0px" }}>
                            Register
                          </h6>
                        </span>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default NavigationBar;
