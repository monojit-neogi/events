"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // Import calendar styles

// import Slide1Image from "/images/home-background-1.jpeg";
// import Slide2Image from "/images/home-background-2.jpg";
// import Slide3Image from "/images/home-background-3.jpg";
// import Slide4Image from "/images/home-background-4.jpg";
// import event1 from "/images/event1.jpg";
// import event2 from "/images/event2.jpg";
// import event3 from "/images/event3.jpg";
// import news1 from "/images/news1.jpg";
// import news2 from "/images/news2.jpg";

import $ from "jquery";
import Footer from "../components/Footer";
import axios from "axios";

export default function Home() {
  const locale = { name: "en-US", label: "English (US)" };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageOnFrontend, setPageOnFrontend] = useState(1);
  const [eventsOnDate, setEventsOnDate] = useState([]);
  // const [shouldFadeOut, setShouldFadeOut] = useState(false);
  const [highlightedDates, setHighlightedDates] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  var dateOnListTitle;
  useEffect(() => {
    const fitVidsStyleDiv1 = document.querySelector(".fit-vids-style");
    if (fitVidsStyleDiv1) {
      fitVidsStyleDiv1.remove();
    }
  }, []);
  const eventsPerPage = 5;

  const paginate = (pageNumber) => {
    setCurrentPage((prevPage) => pageNumber);
  };

  const fetchEventDates = async () => {
    try {
      const response = await axios.get("api/events/event-dates");
      console.log("Response data.event_dates:", response.data.event_dates);
      // Log the response data
      setHighlightedDates(response.data.event_dates);
    } catch (error) {
      console.error("Error fetching event dates:", error);
    }
  };

  const fetchEventsOnDate = async (date) => {
    try {
      const prevDate = new Date(date); // Create a new Date object with the current date
      prevDate.setDate(prevDate.getDate() + 1); // Subtract one day from the current date
      const isoDate = prevDate.toISOString().split("T")[0];
      console.log("date passed to API : " + isoDate); // Get current date in ISO format
      const response = await axios.get(
        `api/events/events-on-date?date=${isoDate}`
      );

      if (response.status !== 200) {
        throw new Error("Failed to fetch events on date");
      }
      console.log("Fetched events on " + date + " : " + response.data);
      return response.data.events;
    } catch (error) {
      console.error("Error fetching events on date:", error);
      setError("Failed to fetch events on date");
    }
  };

  const handleDateChange = async (date) => {
    setSelectedDate(date);
    try {
      const eventsOnDate = await fetchEventsOnDate(date);
      console.log("selected date is : " + date);

      console.log("Events on selected date:", eventsOnDate);
      setEventsOnDate(eventsOnDate);
    } catch (error) {
      console.error("Error handling date change:", error);
      // Handle error appropriately
    }
  };

  const handleCloseClick = () => {
    setSelectedDate(new Date());
    setEventsOnDate([]);
    console.log("eventsOnDate : " + eventsOnDate);
    setIsCalendarVisible((val) => true);
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/mediaelement/4.2.16/mediaelement-and-player.min.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Perform localStorage action
      if (localStorage.getItem("isReloaded") === "no") {
        window.location.reload();
        localStorage.setItem("isReloaded", "yes");
      }
    }
  }, []);

  useEffect(() => {
    const fromDate = new Date().toISOString().split("T")[0]; // Set current date here
    const toDate = new Date(86400000000000).toISOString().split("T")[0]; // Set toDate to the maximum possible date (far future)

    const response = axios
      .get(`api/events/filter-events`, {
        params: {
          fromDate: fromDate,
          toDate: toDate,
          pageNumber: currentPage,
          pageSize: eventsPerPage,
        },
      })
      .then((response) => {
        console.log(response.data.events);
        setUpcomingEvents((prevEvents) => response.data.events);
        setHasMore((prev) => response.data.hasMore);
        setPageOnFrontend((pageOnFrontend) => currentPage);
      })
      .catch((error) => {
        console.error("Error fetching events:", error);
      });
  }, [currentPage]);

  const formatDate = (dateString) => {
    const dateParts = dateString.split("-");
    const year = parseInt(dateParts[0]);
    const monthIndex = parseInt(dateParts[1]) - 1;
    const day = parseInt(dateParts[2]);

    // Create a Date object to get the day of the week
    const dateObj = new Date(year, monthIndex, day);
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const monthName = monthNames[monthIndex];
    const dayOfWeek = dateObj.toLocaleDateString("en-US", { weekday: "long" });

    return { month: monthName, day, dayOfWeek };
  };

  const [selectedDate, setSelectedDate] = useState(null);
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  const handleCalendarToggle = () => {
    setIsCalendarVisible(!isCalendarVisible);

    highlightDates();
  };

  const calendarRef = useRef(null);
  const eventsRef = useRef(null);

  const handleClickOutside = (event) => {
    if (calendarRef.current && !calendarRef.current.contains(event.target)) {
      // setShouldFadeOut(true);
      // setTimeout(() => {
      setIsCalendarVisible(false);

      // setShouldFadeOut(false);
      // }, 500);
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Function to highlight dates with events
  const highlightDates = () => {
    fetchEventDates();
    console.log("highlightedDates" + highlightedDates);
    return highlightedDates;
  };

  // const handleDateClick = (date) => {
  //   // Find the events for the selected date
  //   const eventsOnDate = events.filter((event) => {
  //     const eventDate = new Date(event.eventDate);
  //     return eventDate.toDateString() === date.toDateString();
  //   });

  //   // Log or do something with the events on the selected date
  //   console.log("Events on selected date:", eventsOnDate);
  //   setEventsOnDate(eventsOnDate);

  //   // You might want to store eventsOnDate in state or use it otherwise
  // };

  const calendarStyle = {
    color: "#007f7b",
    textDecoration: "none",
    fontWeight: "normal",
  };

  const handleMouseEnter = (e) => {
    e.target.style.color = "grey";
    e.target.style.fontWeight = "bold";
    e.target.style.cursor = "pointer"; // Change cursor to pointer
    e.target.style.fontSize = "3.5em"; // Increase font size
  };

  const handleMouseLeave = (e) => {
    e.target.style.color = "#007f7b";
    e.target.style.textDecoration = "none";
    e.target.style.fontWeight = "normal";
    e.target.style.cursor = "auto"; // Reset cursor to default
    e.target.style.fontSize = ""; // Reset font size to default
  };
  return (
    <div>
      <div className="body" style={{ padding: "0", position: "relative" }}>
        {(isCalendarVisible || eventsOnDate?.length > 0) && (
          <div
            className="overlay"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.5)", // Adjust opacity here
              zIndex: 2,
              pointerEvents: "auto", // This allows pointer events to be passed through the overlay
            }}
          />
        )}
        {/* <!-- Start Site Header --> */}

        {/* <!-- End Site Header -->
		<!-- Start Hero Slider --> */}

        <div
          className="hero-slider flexslider"
          data-autoplay="yes"
          data-pagination="yes"
          data-arrows="yes"
          data-style="fade"
          data-pause="yes"
        >
          <ul className="slides">
            <li
              className=" parallax"
              style={{
                // zIndex: 999,
                backgroundImage: `url('/images/home-background-2.jpg')`, // Use `url()` to set the background image

                minHeight: "fit-content",
                minWidth: "fit-content",
              }}
            ></li>
            <li
              className="parallax"
              style={{
                backgroundImage: `url('/images/home-background-1.jpeg')`,
                minHeight: "fit-content",
                minWidth: "fit-content",
              }}
            ></li>
            {/*<li
              className="parallax"
              style={{
                backgroundImage: `url('/images/home-background-2.jpg')`,
              }}
            ></li>
            <li
              className="parallax"
              style={{
                backgroundImage: `url('/images/home-background-2.jpg')`,
              }}
            ></li> */}
          </ul>
        </div>
        {/* <!-- End Hero Slider -->
		<!-- Start Notice Bar --> */}
        <div className="notice-bar">
          <div className="container">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-6 notice-bar-title">
                <div className="display-flex">
                  <span className="notice-bar-title-icon ">
                    <i
                      className="far fa-calendar-alt fa-3x"
                      onClick={handleCalendarToggle}
                      style={calendarStyle}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    ></i>
                  </span>
                  <div style={{ display: "contents" }}>
                    {isCalendarVisible && (
                      <div
                        ref={calendarRef}
                        className={
                          `calendar-div ${
                            isCalendarVisible ? "calendar-fadeIn" : ""
                          }`
                          //  ${
                          //   isCalendarVisible && shouldFadeOut
                          //     ? "calendar-fadeOut"
                          //     : ""
                          // }`
                        }
                        // className="rainbow-align-content_center rainbow-m-vertical_large rainbow-p-horizontal_small rainbow-m_auto"
                        style={{
                          position: "absolute",
                          // top: 0,
                          // left: 0,
                          width: "100%",
                          zIndex: 11,
                          backgroundColor: "white",

                          margin: "10px",
                          pointerEvents: "auto",
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                        }}
                      >
                        <Calendar
                          className="calendar-homepage"
                          value={selectedDate}
                          onChange={handleDateChange}
                          // highlightDates={highlightDates}
                          label="Events"
                          formatStyle="large"
                          // onSelect={handleDateClick}
                          tileClassName={({ date, view }) => {
                            const previousDate = new Date(date); // Create a new Date object with the current date
                            previousDate.setDate(previousDate.getDate() + 1); // Subtract one day from the current date
                            const dateString = previousDate
                              .toISOString()
                              .split("T")[0]; // Convert date object to string in 'YYYY-MM-DD' format
                            if (
                              highlightedDates?.some(
                                (highlightedDate) =>
                                  dateString === highlightedDate.split("T")[0] // Compare date strings
                              )
                            ) {
                              return "highlight-date";
                            }
                          }}
                        />
                      </div>
                    )}
                    {eventsOnDate?.length > 0 && (
                      <div
                        ref={eventsRef}
                        className={` overlay ${
                          eventsOnDate.length > 0 ? "calendar-fadeIn" : ""
                        }  ${
                          eventsOnDate.length == 0 ? "calendar-fadeOut" : ""
                        }`}
                        style={{
                          position: "absolute",
                          // top: 0,
                          // left: 0,
                          width: "100%",
                          minHeight: "300px",
                          zIndex: 15,
                          backgroundColor: "white",

                          margin: "10px",
                          pointerEvents: "auto",
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                          minHeight: "",
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#007F7B",
                            borderRadius: "4px 4px 0px 0px",
                            height: "30px",
                            textAlignLast: "right",
                            alignContent: "center",
                          }}
                        >
                          <button
                            onClick={handleCloseClick}
                            style={{
                              padding: "2px 5px",
                              background: "red",
                              margin: "2px",
                              borderRadius: "4px",
                              fontWeight: "bolder",
                              color: "white",
                            }}
                          >
                            Close
                          </button>
                        </div>
                        <div
                          style={{
                            backgroundColor: "#f0f0f0",
                            padding: "10px",
                          }}
                        >
                          <h3 style={{ color: "#007F7B", textAlign: "center" }}>
                            Events on{" "}
                            {selectedDate.toLocaleDateString("en-US", {
                              month: "short",
                              day: "2-digit",
                              year: "numeric",
                            })}{" "}
                          </h3>
                        </div>
                        <div
                          style={{
                            padding: "10px",
                            alignItems: "center",
                            display: "flex",
                            justifyContent: "center",
                            minHeight: "250px",
                          }}
                        >
                          <section
                            className="listing-cont"
                            style={{
                              width: "-webkit-fill-available",
                              paddingLeft: "10%",
                              border: "none",
                            }}
                          >
                            <ul>
                              {eventsOnDate?.map((event, index) => (
                                <li
                                  key={index}
                                  className="item event-item display-flex align-items-center"
                                  style={{ borderBottom: "4px solid #f8f7f3" }}
                                >
                                  {/* Your event display code */}

                                  <div className="event-detail">
                                    <h4>
                                      <Link
                                        href={`/single-event/?id=${event.EventId}`}
                                      >
                                        {event.EventName}
                                      </Link>
                                    </h4>
                                    <span className="event-dayntime meta-data">
                                      {formatDate(event.EventDate).dayOfWeek}
                                    </span>{" "}
                                  </div>
                                  <div className="to-event-url">
                                    <Link
                                      href={`/single-event/?id=${event.EventId}`}
                                      className="btn btn-default btn-sm"
                                    >
                                      Details
                                    </Link>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </section>
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="notice-in ">
                    <span className="title-note">Next</span>{" "}
                    <strong>Upcoming Event</strong>
                  </span>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-6 notice-bar-event-title d-none d-xl-block d-md-block d-lg-block">
                <h5>
                  <Link href="/">Sountheast Asia Meet</Link>
                  {/* <a href="single-event.html">Sountheast Asia Meet</a> */}
                </h5>
                <span className="meta-data">13th July, 2022</span>
              </div>
              <div
                id="counter"
                className="col-lg-4 col-md-6 col-sm-12 counter d-none d-xl-block d-none d-lg-block"
                data-date="July 13, 2022"
              >
                <div className="timer-col">
                  {" "}
                  <span id="days"></span>{" "}
                  <span className="timer-type">days</span>{" "}
                </div>
                <div className="timer-col">
                  {" "}
                  <span id="hours"></span>{" "}
                  <span className="timer-type">hrs</span>{" "}
                </div>
                <div className="timer-col">
                  {" "}
                  <span id="minutes"></span>{" "}
                  <span className="timer-type">mins</span>{" "}
                </div>
                <div className="timer-col">
                  {" "}
                  <span id="seconds"></span>{" "}
                  <span className="timer-type">secs</span>{" "}
                </div>
              </div>
              <div className="col-lg-2 col-md-6 col-sm-12 d-sm-none d-md-block">
                {" "}
                {/* <Link href="/upcoming-events" className="btn btn-primary btn-lg btn-block">
                  All Events
                </Link> */}
                {/* <a
                  href="events.html"
                  className="btn btn-primary btn-lg btn-block"
                >
                  All Events
                </a> */}{" "}
              </div>
            </div>
          </div>
        </div>
        {/* <!-- End Notice Bar --> */}
        <div className="main" role="main">
          <div id="content" className="content full">
            <div className="container">
              {/* <!-- Start Featured Blocks --> */}
              <div className="featured-blocks clearfix">
                <div className="row">
                  <div className="col-lg-4 col-md-4 col-sm-12 featured-block">
                    {" "}
                    <Link href="/upcoming-events" className="img-thumbnail">
                      {/* <a href="our-staff.html" className="img-thumbnail"> */}{" "}
                      <img src="/images/event1.jpg" alt="image here" />{" "}
                      <strong style={{ zIndex: "1" }}>Recitation</strong>{" "}
                      <span className="more" style={{ zIndex: "0" }}>
                        read more
                      </span>{" "}
                      {/* </a> */}
                    </Link>{" "}
                  </div>
                  <div className="col-lg-4 col-md-4 col-sm-12 featured-block">
                    {" "}
                    <Link href="/upcoming-events" className="img-thumbnail">
                      {/* <a href="about.html" className="img-thumbnail"> */}{" "}
                      <img src="/images/event2.jpg" alt="image here" />{" "}
                      <strong style={{ zIndex: "1" }}>Iftar Drive</strong>{" "}
                      <span className="more" style={{ zIndex: "0" }}>
                        read more
                      </span>{" "}
                      {/* </a> */}
                    </Link>{" "}
                  </div>
                  <div className="col-lg-4 col-md-4 col-sm-12 featured-block">
                    {" "}
                    <a href="#" className="img-thumbnail">
                      {" "}
                      <img src="/images/event3.jpg" alt="image here" />{" "}
                      <strong
                        className="event-name-tile"
                        style={{ zIndex: "1" }}
                      >
                        Pray
                      </strong>{" "}
                      <span className="more" style={{ zIndex: "0" }}>
                        read more
                      </span>{" "}
                    </a>{" "}
                  </div>
                </div>
              </div>
              {/* <!-- End Featured Blocks --> */}
              <div className="row">
                <div className="col-lg-8 col-md-6 col-sm-12">
                  {/* <!-- Events Listing --> */}
                  <div className="listing events-listing" id="events-div">
                    <header className="listing-header">
                      <h3>More Coming Events</h3>
                    </header>
                    <section className="listing-cont">
                      <ul>
                        {upcomingEvents?.map((event, index) => (
                          <li
                            key={index}
                            className="item event-item display-flex align-items-center"
                          >
                            {/* Your event display code */}
                            <div className="event-date">
                              <span className="date">
                                {formatDate(event.EventDate).day}
                              </span>{" "}
                              <span className="month">
                                {formatDate(event.EventDate).month}
                              </span>{" "}
                            </div>
                            <div className="event-detail">
                              <h4>
                                <Link
                                  href={`/single-event/?id=${event.EventId}`}
                                >
                                  {event.EventName}
                                </Link>
                              </h4>
                              <span className="event-dayntime meta-data">
                                {formatDate(event.EventDate).dayOfWeek}
                              </span>{" "}
                            </div>
                            <div className="to-event-url">
                              <Link
                                href={`/single-event/?id=${event.EventId}`}
                                className="btn btn-default btn-sm"
                              >
                                Details
                              </Link>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                    <ul className="pager text-align-right">
                      {pageOnFrontend > 1 && (
                        <li>
                          <a
                            // href="#"
                            onClick={() => paginate(currentPage - 1)}
                            style={{ color: "#0d6efd" }}
                          >
                            &larr; Prev
                          </a>
                        </li>
                      )}
                      {hasMore && (
                        <li>
                          <a
                            // href="#"
                            onClick={() => paginate(currentPage + 1)}
                            style={{ color: "#0d6efd" }}
                          >
                            Next &rarr;
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="spacer-30"></div>
                  {/* <!-- Latest News --> */}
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
                                  <i className="far fa-calendar-alt"></i> on
                                  17th Dec, 2013
                                </span>
                              </div>
                              <p>
                                The heavy rain brought flooding and landslides –
                                with reports of one young child killed in a
                                landslide – whilst strong winds damaged or
                                destroyed hundreds of shelters, leaving
                                vulnerable families defenseless against the
                                elements.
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
                                    ‘Life is meaningless’: despair in Cox’s
                                    Bazar as chronic illness blights camps
                                  </a>
                                </h2>
                                <span className="meta-data">
                                  <i className="far fa-calendar-alt"></i> on
                                  17th Dec, 2013
                                </span>
                              </div>
                              <p>
                                Rohingya people who fled genocide in Myanmar for
                                the refugee camps in Bangladesh, are finding
                                their lives devastated by diseases. Saimun now
                                spends her days incapacitated by pain, lying on
                                the floor of her bamboo shelter. Around her,
                                many of her neighbours suffer other types of
                                non-communicable and chronic illnesses –
                                cancers, diabetes and hypertension – but they
                                often go without treatment and the tools they
                                need to manage their conditions.
                              </p>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </section>
                  </div>
                </div>
                {/* <!-- Start Sidebar --> */}
                <div className="col-lg-4 col-md-6 col-sm-12"></div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- Start Featured Gallery --> */}

        {/* <!-- End Featured Gallery --> 
		<!-- start site footer --> */}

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
      </div>
    </div>
  );
}
