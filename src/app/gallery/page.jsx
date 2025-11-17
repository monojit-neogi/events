"use client";
import axios from "axios";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../../components/Footer";

const GalleryPage = () => {
  const [galleries, setGalleries] = useState([]);
  const [viewMode, setViewMode] = useState("grid"); // "list" or "grid"
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true); // Loading state
  const router = useRouter();

  const fetchGalleries = async (page) => {
    try {
      setLoading(true); // Start loading
      const response = await axios.get(`/api/gallery/get-galleries?page=${page}`);
      setGalleries(response.data.galleries);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch galleries.");
    } finally {
      setLoading(false); // End loading
    }
  };

  useEffect(() => {
    fetchGalleries(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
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
                <li className="active">Gallery</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="row" style={{ margin: "0", paddingBottom:"50px" }}>
        <div className="body" style={{ padding: "0" }}>
          <div className="page-header">
            <div className="container">
              <div className="row">
                <div className="col-12 active breadcrumb pt-1 pb-1 mb-0">
                  <h1
                    style={{
                      marginBottom:0,
                      color: "#007F7B",
                    }}
                  >
                    GALLERY
                  </h1>
                </div>
              </div>
            </div>
          </div>

          {/* View mode toggle
          <div className="view-toggle">
            <button
              className={`btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              Grid View
            </button>
            <button
              className={`btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
            >
              List View
            </button>
          </div> */}

          {/* Loading Screen */}
          {loading ? (
            <div className="loading-screen">
              <div className="spinner"></div>
              <p>Loading...</p>
            </div>
          ) : (
            <>
              {/* Gallery display */}
              <div className={`gallery-container pt-6 ${viewMode}`}>
                {galleries.map((gallery) => (
                  <div key={gallery._id} className="gallery-item">
                    <Link href={`/gallery/${gallery._id}`} className="img-thumbnail">
                      <img
                        src={gallery.coverImage}
                        alt={gallery.title}
                        className="gallery-cover"
                      />
                      <strong className="gallery-title">{gallery.title}</strong>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="pagination pb-6">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span style={{alignContent:"center"}}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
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
        .view-toggle {
          margin: 20px 0;
          text-align: right;
          padding-right: 20px;
        }
        .view-toggle .btn {
          margin: 0 10px;
          padding: 10px 20px;
          border: 1px solid #007F7B;
          color: #007F7B;
          background: white;
          cursor: pointer;
        }
        .view-toggle .btn.active {
          background: #007F7B;
          color: white;
        }
        .gallery-container.grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content:center;
        }
        .gallery-container.list {
          display: block;
        }
        .gallery-item {
          position: relative;
          overflow: hidden;
          border: 1px solid #ddd;
          border-radius: 5px;
          text-align: center;
          width: 100%;
          max-width: 300px;
          margin: 10px;
        }
        .gallery-item .img-thumbnail {
          display: block;
          position: relative;
          overflow: hidden;
          text-decoration: none;
        }
        .gallery-item .gallery-cover {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .gallery-item .gallery-title {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          color: white;
          font-size: 1.2rem;
          font-weight: bold;
          z-index: 1;
          background: rgba(0, 0, 0, 0.5);
          padding: 5px;
          text-align: center;
        }
        .pagination {
          margin: 20px 0;
          text-align: center;
        }
        .pagination button {
          margin: 0 5px;
          padding: 10px 20px;
          border: 1px solid #007F7B;
          color: #007F7B;
          background: white;
          cursor: pointer;
        }
        .pagination button:disabled {
          background: #f0f0f0;
          cursor: not-allowed;
        }
        .loading-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 300px;
        }
        .spinner {
          width: 50px;
          height: 50px;
          border: 5px solid rgba(0, 127, 123, 0.3);
          border-top-color: #007F7B;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default GalleryPage;
