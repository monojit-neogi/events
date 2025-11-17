"use client";
import React from "react";
import Footer from "../../components/Footer";

const page = () => {
  return (
    <div>
      <div className="body">
        {/* <!-- Start Site Header --> */}

        {/* <!-- End Site Header -->
	<!-- start nav backed header --> */}
        <div
          className="nav-backed-header parallax"
          // style={{
          //   backgroundImage: `url(${Slide1Image})`,
          // }}
        >
          <div className="container">
            <div className="row">
              <div className="col-12">
                <ol className="breadcrumb">
                  <li>
                    <a href="index.html">Home</a>
                  </li>
                  <li className="active">About Us</li>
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
              <div className="col-12 black">
                <h1>About Us</h1>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- end page header --> */}
        <div
          className="parallax"
          style={{
            backgroundImage: `url("/images/single-event.jpg")`,
            height: "100vh",
          }}
        >
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <div
            className="content main-container "
            id="site-content"
            style={{ backgroundColor: "white" }}
          >
            {" "}
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <p>
                    <strong>
                      INTRODUCTION TO THE NAME AND ITS CONCEPTION:
                    </strong>{" "}
                    Rohingyas are the ab origins and natives of former Arakan
                    (Rakhine State) aka Mrauk U Kingdom which was annexed and
                    incorporated into the Burmese Empire in 1784 A.D. The NRDN,
                    a non-profit-oriented Community Centre, was initiated by the
                    genocide victims who were born and raised in former Arakan
                    who were compelled to flee their homeland where their lives,
                    properties, and dignity threatened beyond human imagination
                    which transformed later into "well-founded fear." The UNHCR,
                    The IOM, and the respective host countries around the World
                    have come forwards to resettle and safeguard this section of
                    the World's long-ignored Community with the primary aims of
                    guaranteeing theirs and their generations' bright and
                    dignified future and in return, the same Community will pay
                    back to the host nations by ways of national loyalty and the
                    other various ways of reciprocal contribution for humanity.
                  </p>
                  <p>
                    <strong>AIMS AND OBJECTIVES:</strong> Social welfares,
                    education, cultural, literature, related research and
                    reeducation of the members of the Community, consultations
                    are, among others, the primary objectives of the
                    establishment.
                  </p>
                  <p>
                    <strong>VISION:</strong> The aim is to foster a healthy,
                    productive, and responsible native Rohingya community in the
                    USA and across the globe.
                  </p>
                  <p>
                    TO INCULCATE THE NOTION OF{" "}
                    <strong>
                      "PROVIDING SERVICES FOR ALL BY THE LAW-ABIDING PEOPLE FOR
                      THE PEOPLE"
                    </strong>{" "}
                  </p>
                  <p>
                    CREATING A LONG-LASTING MECHANISM IN ORDER TO PREPARE THE
                    YOUNGER GENERATIONS UNDER THE MOTTO OF{" "}
                    <strong>"LIVE AND LET LIVE"</strong>
                  </p>
                  <hr />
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
            position: "fixed",
            bottom: 0,
            zIndex: 9999,
            width: "100%",
          }}
        >
          {" "}
          <Footer />
        </footer>
        {/* <!-- End Footer --> */}
        <a id="back-to-top">
          <i className="fas fa-angle-double-up"></i>
        </a>
      </div>
    </div>
  );
};

export default page;
