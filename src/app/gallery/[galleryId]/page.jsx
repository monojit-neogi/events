"use client";
import axios from "axios";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Link from "next/link";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../../../components/Footer";

const GalleryDetailPage = ({ params }) => {
  const [gallery, setGallery] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(-1); // Start with -1 to avoid auto-opening the modal
  const [selectedImage, setSelectedImage] = useState(null); // State for the selected image
  const [imageOpacity, setImageOpacity] = useState(1); // State for image opacity (transition effect)
  const router = useRouter();
  const { galleryId } = params;

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await axios.get(`/api/gallery/${galleryId}`);
        setGallery(response.data.gallery);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch gallery details.");
      }
    };

    fetchGallery();
  }, [galleryId]);

  // Navigate to next image
  const handleNextImage = useCallback(() => {
    setImageOpacity(0); // Start fading out the current image
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === gallery.images.length - 1 ? 0 : prevIndex + 1
      );
    }, 300); // Wait for the fade-out to complete before changing the image
  }, [gallery]);

  // Navigate to previous image
  const handlePrevImage = () => {
    setImageOpacity(0); // Start fading out the current image
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? gallery.images.length - 1 : prevIndex - 1
      );
    }, 300); // Wait for the fade-out to complete before changing the image
  };

  // Start auto-cycling images
  useEffect(() => {
    if (selectedImage !== null) {
      const interval = setInterval(handleNextImage, 5000);
      return () => clearInterval(interval); // Clear interval on unmount or manual navigation
    }
  }, [selectedImage, handleNextImage]);

  const handleImageClick = (index) => {
    setCurrentImageIndex(index); // Set the clicked image's index
    setSelectedImage(gallery?.images[index]); // Open modal with the clicked image
  };

  const closeModal = () => {
    setSelectedImage(null); // Close the modal
  };

  useEffect(() => {
    if (gallery && currentImageIndex !== -1) { // Only run this effect if an image has been clicked
      setSelectedImage(gallery?.images[currentImageIndex]); // Update the modal image when currentImageIndex changes
      setImageOpacity(1); // Fade in the new image
    }
  }, [currentImageIndex, gallery]);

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
                <li>
                  <Link href="/gallery">Gallery</Link>
                </li>
                <li className="active">{gallery?.title}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="row" style={{ margin: "0", paddingBottom: "50px" }}>
        <div className="body" style={{ padding: "0" }}>
          <div className="page-header">
            <div className="container">
              <div className="row">
                <div className="col-12 active breadcrumb pt-1 pb-1 mb-0">
                  <h1
                    style={{
                      marginBottom: 0,
                      color: "#007F7B",
                    }}
                  >
                    {gallery?.title}
                  </h1>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery images */}
          <div className="gallery-detail-container p-10">
            {gallery?.images?.map((image, index) => (
              <div
                key={index}
                className="gallery-detail-item p-1 m-1"
                onClick={() => handleImageClick(index)} // Handle image click
              >
                <img
                  src={image}
                  alt={`Image ${index}`}
                  className="gallery-detail-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div className="image-modal" >
          <span className="close" onClick={closeModal}>&times;</span>
          <img
            className="modal-content"
            src={selectedImage}
            alt="Full-size"
            style={{ opacity: imageOpacity }}
          />

          {/* Navigation Buttons */}
          <button className="prev" onClick={handlePrevImage}>
            &#10094;
          </button>
          <button className="next" onClick={handleNextImage}>
            &#10095;
          </button>
        </div>
      )}

      <footer
        className="site-footer-bottom"
        style={{
          position: "fixed",
          bottom: 0,
          zIndex: 999,
          width: "100%",
        }}
      >
        <Footer />
      </footer>
      <style jsx>{`
        .gallery-detail-container {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }
        .gallery-detail-item {
          width: 100%;
          max-width: 300px;
          border: 1px solid #ddd;
          border-radius: 5px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .gallery-detail-item:hover .gallery-detail-image {
          transform: scale(1.1); /* Zoom in on hover */
        }
        .gallery-detail-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        /* Modal Styles */
        .image-modal {
          display: flex;
          justify-content: center;
          align-items: center;
          position: fixed;
          z-index: 1000;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          overflow: auto;
          background-color: rgba(0, 0, 0, 0.9);
        }
        .close {
          position: absolute;
          top: 20px;
          right: 30px;
          color: #fff;
          font-size: 40px;
          font-weight: bold;
          transition: 0.3s;
        }
        .close:hover,
        .close:focus {
          color: red;
          text-decoration: none;
          cursor: pointer;
        }
        .modal-content {
          max-width: 90%;
          max-height: 80%;
          width: auto;
          height: auto;
          transition: opacity 0.3s ease-in-out; /* Smooth fade-in effect */
        }
        .modal-image {
          width: 100%;
          height: 100%;
          object-fit: contain; /* Maintain aspect ratio and fit inside the modal */
        }

        /* Navigation Button Styles */
        .prev,
        .next {
          position: absolute;
          top: 50%;
          width: auto;
          padding: 16px;
          margin-top: -22px;
          color: white;
          font-weight: bold;
          font-size: 20px;
          cursor: pointer;
          background-color: rgba(0, 0, 0, 0.5);
          border: none;
          border-radius: 3px;
          user-select: none;
        }

        .prev {
          left: 10px;
        }

        .next {
          right: 10px;
        }

        .prev:hover,
        .next:hover {
          background-color: rgba(0, 0, 0, 0.8);
        }
      `}</style>

    </div>
  );
};

export default GalleryDetailPage;
