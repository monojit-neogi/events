"use client";
import React from "react";
import Link from "next/link";
import Footer from "../../components/Footer";

const page = () => {
  return (
    <div className="body">
      {/* <!-- Start Site Header --> */}

      {/* <!-- End Site Header -->
	<!-- start nav backed header --> */}
      <div className="nav-backed-header parallax">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Home</Link>

                  {/* <a href="index.html">Home</a> */}
                </li>
                <li className="active">Contact</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- end nav backed header -->
	<!-- start page header --> */}
      <div className="page-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h1>Contact</h1>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- end page header --> */}
      <div className="content main-container" id="site-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 col-md-12">
              <header className="single-post-header clearfix">
                <h2 className="post-title">Our Location</h2>
              </header>
              <div className="post-content">
                <div id="gmap">
                  <iframe src="https://maps.google.com/?ie=UTF8&amp;ll=40.717989,-74.002705&amp;spn=0.043846,0.077162&amp;t=m&amp;z=14&amp;output=embed"></iframe>
                </div>
                <form
                  method="post"
                  id="contactform"
                  name="contactform"
                  className="contact-form"
                  action="mail/contact.php"
                >
                  <div className="row">
                    <div className="col-md-6 margin-15">
                      <div className="form-group">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="form-control input-lg"
                          placeholder="Name*"
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control input-lg"
                          placeholder="Email*"
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          id="phone"
                          name="phone"
                          className="form-control input-lg"
                          placeholder="Phone"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <textarea
                          cols="6"
                          rows="7"
                          id="comments"
                          name="comments"
                          className="form-control input-lg"
                          placeholder="Message"
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-md-12 justify-content-end display-flex">
                      <input
                        id="submit"
                        name="submit"
                        type="submit"
                        className="btn btn-primary btn-lg"
                        value="Submit now!"
                        style={{ backgroundColor: "#007F7B", color: "white" }}
                      />
                    </div>
                  </div>
                </form>
                <div className="clearfix"></div>
                <div className="row">
                  <div className="col-md-12">
                    <div id="message"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* <!-- Start Sidebar --> */}
            <div className="col-lg-3 col-md-12 sidebar">
              {/* <!-- Recent Posts Widget --> */}
              <div className="listing post-listing">
                <header className="listing-header">
                  <h3>Latest News</h3>
                </header>
                <section className="listing-cont">
                  <ul>
                    <li className="item post">
                      <div className="row">
                        <div className="col-md-4">
                          {" "}
                          <a href="#" className="media-box">
                            {" "}
                            <img
                              src="/images/news1.jpg"
                              alt="image here"
                              className="img-thumbnail"
                            />{" "}
                          </a>
                        </div>
                        <div className="col-md-8">
                          <div className="post-title">
                            <h2>
                              <a href="#">
                                Powerful monsoon rains hit Rohingya refugee
                                camps
                              </a>
                            </h2>
                            <span className="meta-data">
                              <i className="far fa-calendar-alt"></i> on 17th
                              Dec, 2013
                            </span>
                          </div>
                          <p>
                            The heavy rain brought flooding and landslides –
                            with reports of one young child killed in a
                            landslide
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="item post">
                      <div className="row">
                        <div className="col-md-4">
                          {" "}
                          <a href="#" className="media-box">
                            {" "}
                            <img
                              src="/images/news2.jpg"
                              alt="image here"
                              className="img-thumbnail"
                            />{" "}
                          </a>
                        </div>
                        <div className="col-md-8">
                          <div className="post-title">
                            <h2>
                              <a href="#">
                                despair in Cox’s Bazar as chronic illness
                                blights camps
                              </a>
                            </h2>
                            <span className="meta-data">
                              <i className="far fa-calendar-alt"></i> on 17th
                              Dec, 2013
                            </span>
                          </div>
                          <p>
                            Rohingya people who fled genocide in Myanmar for the
                            refugee camps in Bangladesh, are finding their lives
                            devastated by diseases
                          </p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- start site footer --> */}

      {/* <!-- end site footer --> */}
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
      {/* <!-- End Footer -->  */}
      <a id="back-to-top">
        <i className="fas fa-angle-double-up"></i>
      </a>
    </div>
  );
};

export default page;
