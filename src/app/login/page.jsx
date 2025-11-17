"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Footer from "../../components/Footer";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const page = () => {
  const { handleLogin, setUser, setEmail } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  // useEffect(() => {
  //   const fitVidsStyleDiv1 = document.querySelector(".site-header");
  //   const fitVidsStyleDiv2 = document.querySelector(".main-menu-wrapper");
  //   if (fitVidsStyleDiv1) {
  //     fitVidsStyleDiv1.remove();
  //   }
  //   if (fitVidsStyleDiv2) {
  //     fitVidsStyleDiv2.remove();
  //   }
  // }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle login logic here
    // <Link href="/">Sountheast Asia Meet</Link>;
    console.log("Login data:", formData);

    try {
      const response = await axios.post("api/users/login", {
        Email: formData.email,
        Password: formData.password,
      });

      if (response.data.userId == "") {
        toast.error("User Not Found");
        return;
      }
      console.log("response", response);
      console.log("response.data = ", response.data);
      console.log("Token: ", response.data?.token);
      // Storing token and user data in local storage
      window.localStorage.setItem("token", response.data?.token);
      window.localStorage.setItem("user", response.data?.role);
      window.localStorage.setItem("email", response.data?.email);
      // window.localStorage.setItem("isReloaded", "no");
      console.log(
        "localStorage.getItem('user')" + localStorage.getItem("user")
      );
      console.log(
        "localStorage.getItem('token')" + localStorage.getItem("token")
      );
      // Updating user state
      console.log("response.data?.roles = " + response.data?.role);
      console.log("response.data?.email = " + response.data?.email);
      setUser(response.data?.role); //   Not working  :(
      setEmail(response.data?.email); //  Not working  :(

      // Perform additional actions after successful login
      handleLogin();
      router.replace("/");

      // Reset form fields
      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      toast.error("Failed to process request");
      console.log("Error:", error);
    }
  };

  return (
    <div>
      <div className="row" style={{ margin: "0" }}>
        <div className="body" style={{ padding: "0" }}>
          <div className="page-header">
            <div className="container">
              <div className="row">
                <div className="col-12" style={{ textAlign: "center" }}>
                  <h2>Login</h2>
                </div>
              </div>
            </div>
          </div>
          <div className="content main-container" id="site-content">
            <div className="container">
              <div className="row">
                <div className="col-lg-9 col-md-12">
                  <div
                    className="post-content"
                    style={{ borderTop: "0px", alignItems: "center" }}
                  >
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-md-5"> </div>

                        <div className="col-md-6 margin-15 justify-content-center">
                          <h4
                            className="py-3"
                            style={{
                              textAlign: "center",
                            }}
                          >
                            WELCOME
                          </h4>
                          <div className="form-group">
                            <label>Email:</label>

                            <input
                              type="email"
                              id="email"
                              name="email"
                              className="form-control input-md"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Email*"
                              required
                            />
                          </div>
                          <div className="col-md-12">
                            <div className="form-group">
                              <label>Password:</label>

                              <input
                                type="password"
                                id="password"
                                name="password"
                                className="form-control input-md"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password*"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="col-md-11 justify-content-end display-flex">
                          <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            style={{
                              backgroundColor: "#007F7B",
                              color: "white",
                              textAlign: "center",
                            }}
                          >
                            Login
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="form-group container "
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <p>
              Don't have an account? &nbsp;
              <Link href="/register"> Register here </Link>
            </p>
          </div>
        </div>
        <footer
          className="site-footer-bottom"
          style={{
            position: "fixed",
            bottom: 0,
            zIndex: 9999,
            width: "100%",
          }}
        >
          {" "}
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default page;
