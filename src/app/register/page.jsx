"use client";

import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { useAuth } from "../../context/AuthContext";
import Footer from "../../components/Footer";

const page = () => {
  const router = useRouter();

  const { handleLogin, setUser, setEmail } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setPasswordError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
    } else {
      // Handle registration logic here
      console.log("Registration data:", formData);

      const promise = axios.post("api/users/register", {
        Email: formData.email,
        Password: formData.password,
      });
      console.log(promise);

      toast
        .promise(promise, {
          pending: {
            render() {
              return "Registering...";
            },
          },
          success: {
            render() {
              return "Logged in successfully 👌";
            },
          },
          error: {
            render({ data }) {
              // When the promise reject, data will contains the error
              if (data?.response) {
                return data?.response?.data?.message;
              } else if (data.request) {
                return "Failed to send request.";
              } else {
                return "Unknown error.";
              }
            },
          },
        })
        .then((response) => {
          console.log("response", response);
          console.log("response.data = ", response.data);
          console.log("Token: ", response.data?.token);
          // Storing token and user data in local storage
          window.localStorage.setItem("token", response.data?.token);
          window.localStorage.setItem("user", response.data?.role);
          window.localStorage.setItem("email", response.data?.email);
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

          // Redirect the user to the dashboard page
          handleLogin();
          router.push("/");

          // Reset form fields
          setFormData({
            email: "",
            password: "",
            confirmPassword: "",
          });
          setPasswordError("");
        })
        .catch((error) => {
          console.log(error);
        });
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
                  <h2>Registration</h2>
                </div>
              </div>
            </div>
          </div>
          <div
            className="content main-container"
            id="site-content"
            style={{ paddingTop: "0", paddingBottom: "40px" }}
          >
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
                                name="password"
                                className="form-control input-md"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password*"
                                required
                              />
                            </div>
                          </div>
                          <div className="col-md-12">
                            <div className="form-group">
                              <label>Confirm Password:</label>
                              <input
                                type="password"
                                name="confirmPassword"
                                className="form-control input-md"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm Password*"
                                required
                              />
                            </div>
                          </div>
                          {passwordError && (
                            <p style={{ color: "red", textAlign: "center" }}>
                              {passwordError}
                            </p>
                          )}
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
                            Register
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
            style={{ textAlign: "center" }}
          >
            <p>
              Already have an account? &nbsp;
              <Link href="/login">Login here</Link>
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
