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
  const { setEvents } = useAuth();
  const router = useRouter();

  const imageRef = useRef();
  const [image, setImage] = useState("");
  const [userEmails, setUserEmails] = useState([]);
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    eventDescription: "",
    imageUrl: "",
  });

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 1048576) {
        // Check if file size is more than 1MB
        alert("File size exceeds the limit of 1MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result; // Convert the image blob to base64
        setImage(base64Image); // Set the base64 image in the state
      };
      reader.readAsDataURL(selectedFile); // Read the file as a data URL (base64)
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const extractEmails = (users) => {
    return users.map((user) => user.Email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission, e.g., send data to server
    console.log("Login data:", formData);
    const promise = await axios
      .post("api/events/upload-event", {
        EventName: formData.eventName,
        EventDate: formData.eventDate,
        Description: formData.eventDescription,
        ImageUrl: image,
      })
      .then((response) => {
        console.log("response.data = " + response.data);
        toast.success("Event added successfully 👍");
        router.push("/upcoming-events");
      })
      .catch((error) => {
        console.log(error);
      });

    // try {
    //   const response = await axios.get(
    //     `/api/users/get-users?pageNumber=${1}&pageSize=${9999999}`
    //   );

    //   console.log("response.data.users : " + response.data.users);
    //   const emails = extractEmails(response.data.users);
    //   setUserEmails(emails);
    //   console.log("userEmails : " + userEmails);
    // } catch (error) {
    //   console.error("Error fetching users:", error);
    //   toast.error("Failed to fetch users");
    // }

    // const prom = await axios
    //   .post("api/events/upload-event", {
    //     EventName: formData.eventName,
    //     EventDate: formData.eventDate,
    //     Description: formData.eventDescription,
    //     ImageUrl: image,
    //   })
    //   .then((response) => {
    //     console.log("response.data = " + response.data);
    //     toast.success("Event added successfully 👍");
    //     router.push("/upcoming-events");

    //     setFormData({
    //       // eventId: uuidv4(), // Generate new UUID for the next event
    //       eventName: "",
    //       eventDate: "",
    //       eventDescription: "",
    //       imageUrl: "",
    //     });
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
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
                <li className="active">Events</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}

      <div className="row" style={{ margin: "0" }}>
        <div className="body" style={{ padding: "0" }}>
          {/* Page header */}
          <div className="page-header">
            <div className="container">
              <div className="row">
                <div
                  className="col-12 active breadcrumb mb-0 "
                  style={{ textAlign: "left", alignItems: "center" }}
                >
                  <h2
                    style={{
                      color: "#007F7B",
                      fontSize: "calc(1.375rem + 1.5vw)",
                      fontFamily: "Roboto",
                    }}
                  >
                    CREATE EVENT
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Event upload form */}
          <div className="content main-container" id="site-content">
            <div className="container">
              <div className="row">
                <div className="col-lg-12 col-md-12">
                  <div className="post-content" style={{ borderTop: "0px" }}>
                    <form onSubmit={handleSubmit}>
                      {/* Form fields for event upload */}
                      <div className="row">
                        {/* Event name */}
                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Event Name *</label>
                            <input
                              type="text"
                              name="eventName"
                              className="form-control input-md"
                              value={formData.eventName}
                              onChange={handleChange}
                              placeholder="Event Name"
                              required
                            />
                          </div>
                        </div>
                        {/* Event date */}
                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Event Date *</label>
                            <input
                              type="date"
                              name="eventDate"
                              className="form-control input-md"
                              value={formData.eventDate}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        {/* Event description */}
                        <div className="col-md-12">
                          <div className="form-group">
                            <label>Event Description</label>
                            <textarea
                              name="eventDescription"
                              className="form-control"
                              value={formData.eventDescription}
                              onChange={handleChange}
                              placeholder="Description here..."
                              style={{ height: "150px" }}
                            />
                          </div>
                        </div>
                        {/* Event resources */}
                        <div className="col-md-12">
                          <div className="form-group">
                            <input
                              ref={imageRef}
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                            />
                            {image && <img src={image} alt="Uploaded" />}
                          </div>
                        </div>
                      </div>
                      {/* Submit button */}
                      <div className="col-md-12 justify-content-end display-flex">
                        <button
                          type="submit"
                          className="btn btn-primary "
                          style={{
                            backgroundColor: "#007F7B",
                            color: "white",
                            textAlign: "center",
                          }}
                        >
                          Upload Event
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer
          className="site-footer-bottom"
          style={{
            position: "static",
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
