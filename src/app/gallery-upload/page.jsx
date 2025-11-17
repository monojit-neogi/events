"use client";
import axios from "axios";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../../components/Footer";

const GalleryUploadPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    images: [],
    coverImage: "", // Cover image
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const selectedFiles = e.target.files;
    const imageArray = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const reader = new FileReader();
      reader.onloadend = () => {
        imageArray.push(reader.result);
        setFormData((prevData) => ({
          ...prevData,
          images: imageArray,
          coverImage: imageArray[0], // Set default cover image as the first image
        }));
      };
      reader.readAsDataURL(selectedFiles[i]);
    }
  };

  const handleCoverImageChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      coverImage: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/gallery/upload-images", formData);
      toast.success("Gallery images uploaded successfully 👍");
      router.push("/gallery");
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload gallery images.");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="nav-backed-header parallax">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <ol className="breadcrumb pb-0">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li className="active">Gallery Upload</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="row" style={{ margin: "0", paddingBottom:"50px" }}>
        <div className="body" style={{ padding: "0" }}>
          {/* Page header */}
          <div className="page-header">
            <div className="container">
              <div className="row">
                <div className="col-12 active breadcrumb pt-1 pb-1 mb-0">
                  <h1
                    style={{
                      marginBottom:0,
                      color: "#007F7B",
                      // fontSize: "calc(1.1rem + 1.5vw)",
                      // fontFamily: "Roboto Condensed",
                    }}
                  >
                    UPLOAD IMAGES TO GALLERY
                  </h1>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery upload form */}
          <div className="content main-container" id="site-content">
            <div className="container">
              <div className="row">
                <div className="col-lg-12 col-md-12">
                  <div className="post-content" style={{ borderTop: "0px" }}>
                    <form onSubmit={handleSubmit}>
                      {/* Form fields for gallery upload */}
                      <div className="row">
                        {/* Gallery title */}
                        <div className="col-md-12">
                          <div className="form-group">
                            <label>Title *</label>
                            <input
                              type="text"
                              name="title"
                              className="form-control input-md"
                              value={formData.title}
                              onChange={handleChange}
                              placeholder="Title"
                              required
                            />
                          </div>
                        </div>
                        {/* Gallery images */}
                        <div className="col-md-12">
                          <div className="form-group">
                            <label>Upload Images *</label>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleImageChange}
                              required
                            />
                            {formData.images.length > 0 && (
                              <div className="image-preview">
                                {formData.images.map((image, index) => (
                                  <div key={index} style={{ position: "relative", display: "inline-block", margin: "5px" }}>
                                    <img
                                      src={image}
                                      alt={`Uploaded ${index + 1}`}
                                      style={{ maxWidth: "100px", margin: "5px", border: formData.coverImage === image ? "2px solid #007F7B" : "none" }}
                                    />
                                    <input
                                      type="radio"
                                      name="coverImage"
                                      value={image}
                                      checked={formData.coverImage === image}
                                      onChange={handleCoverImageChange}
                                      style={{ position: "absolute", bottom: "5px", left: "5px" }}
                                    />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {/* Submit button */}
                      <div className="col-md-12 justify-content-end display-flex">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          style={{
                            backgroundColor: "#007F7B",
                            color: "white",
                            textAlign: "center",
                          }}
                        >
                          Upload
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
  );
};

export default GalleryUploadPage;
