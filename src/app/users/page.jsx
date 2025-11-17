"use client";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid"; // Import uuidv4 function
import { useAuth } from "../../context/AuthContext";
import Footer from "../../components/Footer";

const page = () => {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageOnFrontend, setPageOnFrontend] = useState(1);
  //   const [addInIndex, setAddInIndex] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [userIdToRemove, setUserIdToRemove] = useState("");
  const [userNameToRemove, setUserNameToRemove] = useState("");

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Function to fetch users data from the API
  const fetchUsers = async (pageNumber, pageSize) => {
    try {
      const response = await axios.get(
        `/api/users/get-users?pageNumber=${pageNumber}&pageSize=${pageSize}`
      );
      setUsers(response.data.users);
      setHasMore(response.data.hasMore);
      setPageOnFrontend((pageOnFrontend) => currentPage);
      //   setAddInIndex(addInIndex + pageNumber * pageSize);
      //   if (pageNumber == 1) {
      //     setAddInIndex(0);
      //   }

      console.log("response.data.users : " + response.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to fetch users. Please try again later.");
    }
  };

  // Fetch users data when component mounts
  useEffect(() => {
    // Set default pagination values
    const defaultPageSize = 3; // Set your default page size here
    fetchUsers(currentPage, defaultPageSize);
  }, [currentPage, isDeleted]);

  const handleRemoveConfirmation = (userId, userName) => {
    setConfirmationOpen(true);
    setUserIdToRemove(userId);
    setUserNameToRemove(userName);
  };
  // Function to remove user
  const handleRemoveUser = async () => {
    try {
      console.log("Id passed to API : " + userIdToRemove);
      const response = await axios.delete(
        `api/users/remove-user?id=${userIdToRemove}`
      );

      if (response.status !== 200) {
        throw new Error("Failed to remove user " + userNameToRemove);
      }
      console.log(userNameToRemove + " Removed successfully");
      console.log("response.data : " + response.data);
      setIsDeleted((isDeleted) => {
        !isDeleted;
      });
      setConfirmationOpen(false);

      return response.data.users;
    } catch (error) {
      console.error("Error removing user ", error);
      setError("Failed to Remove : " + userNameToRemove);
    }
  };
  const handleCancelRemove = () => {
    setConfirmationOpen(false);
    setUserIdToRemove("");
    setUserNameToRemove("");
  };
  return (
    <div>
      {/* Header */}
      <div
        className="nav-backed-header parallax"
        // style="background-image:url(http://placehold.it/1280x635&amp;text=IMAGE+PLACEHOLDER);"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Home</Link>

                  {/* <a href="index.html">Home</a> */}
                </li>
                <li className="active">Users</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="content main-container" id="site-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="post-content" style={{ borderTop: "0px" }}>
                {/* Display users */}
                <section className="listing-cont">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th style={{ textAlign: "center" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => (
                        <tr
                          key={index}
                          className="item event-item  align-items-center"
                        >
                          <td>{user.UserName}</td>
                          <td>{user.Role}</td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              className="btn btn-primary"
                              style={{
                                backgroundColor:
                                  user.Role == "member" ? "red" : "gray",
                              }}
                              onClick={() => {
                                if (user.Role == "member") {
                                  handleRemoveConfirmation(
                                    user.Id,
                                    user.UserName
                                  );
                                }
                              }}
                              disabled={user.Role !== "member"}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {confirmationOpen && (
                    <div className="confirmation-modal">
                      <p>
                        Are you sure you want to remove "{userNameToRemove}" ?
                      </p>
                      <div className="confirmation-button-div">
                        <button
                          className="yes-remove"
                          onClick={handleRemoveUser}
                        >
                          Yes
                        </button>
                        <button
                          className="cancel-remove"
                          onClick={handleCancelRemove}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
          {/* Navigation buttons */}
          <ul className="pager text-align-right">
            {pageOnFrontend > 1 && (
              <li>
                <button
                  onClick={() => paginate(currentPage - 1)}
                  style={{ color: "#0d6efd" }}
                >
                  &larr; Prev
                </button>
              </li>
            )}
            {hasMore && (
              <li>
                <button
                  onClick={() => paginate(currentPage + 1)}
                  style={{ color: "#0d6efd", marginLeft: "10px" }}
                >
                  Next &rarr;
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Footer */}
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
