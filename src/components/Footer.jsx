"use client"
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter,
  faFontAwesome,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

library.add(fas, faTwitter, faFontAwesome);

const Footer = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="copyrights-col-left col-lg-6 col-md-6 col-sm-12">
          <p>&copy; 2024 NRDN. All Rights Reserved</p>
        </div>
        <div className="copyrights-col-right col-lg-6 col-md-6 col-sm-12">
          <div className="social-icons">
            <a href="https://www.facebook.com/" target="_blank">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com/" target="_blank">
              <FontAwesomeIcon icon={faXTwitter} />{" "}
            </a>
            <a href="http://www.pinterest.com/" target="_blank">
              <i className="fab fa-pinterest"></i>
            </a>
            <a href="https://plus.google.com/" target="_blank">
              <i className="fab fa-google-plus-g"></i>
            </a>
            <a href="http://www.pinterest.com/" target="_blank">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
