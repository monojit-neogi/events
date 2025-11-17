"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

import axios from "axios"; // Don't forget to import axios
import Footer from "../../components/Footer";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

const page = () => {
  const [currentEvent, setCurrentEvent] = useState();
  const [limitedEvents, setLimitedEvents] = useState();
  const searchParams = useSearchParams();
  const [id, setId] = useState();

  useEffect(() => {
    setId(searchParams?.get("id"));
  }, [searchParams]);
  // const id = searchParams?.get("id");
  // console.log("id is: " + id);
  useEffect(() => {
    const fitVidsStyleDiv1 = document.querySelector(".fit-vids-style");
    if (fitVidsStyleDiv1) {
      fitVidsStyleDiv1.remove();
    }
  }, []);
  const fetchEventData = async () => {
    try {
      console.log("id in fetchEventData try block is: " + id);
      const response = await axios.get(`api/events/${id}`);
      console.log(response.data.event);
      setCurrentEvent(response.data.event);
    } catch (error) {
      console.error("Error fetching event data:", error);
    }
  };

  const getEventsApiCall = async (fromDate) => {
    const toDate = new Date(86400000000000).toISOString().split("T")[0]; // Set toDate to the maximum possible date (far future)
    try {
      const response = await axios
        .get(`api/events/filter-events`, {
          params: {
            fromDate: fromDate,
            toDate: toDate,
            pageNumber: 1,
            pageSize: 4,
          },
        })
        .then((response) => {
          console.log(response.data.events);
          const foundEvents = response.data.events;
          const otherEvents = foundEvents?.filter(
            (event) => event.EventId != id
          );
          const limitedEvents = otherEvents?.slice(0, 3);
          setLimitedEvents((prevEvents) => limitedEvents);

          //return limitedEvents;
        });
    } catch (error) {
      console.error("Error fetching events:", error);
      throw error;
    }
  };

  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0];
    getEventsApiCall(currentDate);
    console.log("id in useEffect ");
    fetchEventData();
    console.log("currentEvent is : " + currentEvent);
  }, [id]);

  // const limitedEvents = otherEvents.slice(0, 3);
  const formatDate2 = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString("en-US");
    return formattedDate;
  };
  // Function to format date
  const formatDate = (dateString) => {
    const dateParts = dateString.split("/");
    const monthIndex = parseInt(dateParts[0]) - 1;
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthAbbreviation = monthNames[monthIndex];
    const day = String(dateParts[1]).padStart(2, "0"); // Ensure two-digit format
    const year = parseInt(dateParts[2]);

    // Create a Date object to get the day of the week
    const dateObj = new Date(year, monthIndex, day);
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayOfWeekAbbreviation = daysOfWeek[dateObj.getDay()];

    return {
      month: monthAbbreviation,
      day,
      dayOfWeek: dayOfWeekAbbreviation,
      year,
    };
  };

  const linkStyle = {
    color: "#007f7b",
    textDecoration: "none",
    fontWeight: "normal",
  };

  const handleMouseEventEnter = (e) => {
    e.target.style.color = "grey";
  };
  const handleMouseEnter = (e) => {
    e.target.style.color = "grey";
    e.target.style.fontWeight = "bold";
  };

  const handleMouseLeave = (e) => {
    e.target.style.color = "#007f7b";
    e.target.style.textDecoration = "none";
    e.target.style.fontWeight = "normal";
  };
  return (
    <div className="body">
      {/* <!-- Start Nav Backed Header --> */}
      <div className="nav-backed-header parallax">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Home</Link>
                  {/* <a href="index.html">Home</a> */}
                </li>
                <li>
                  <Link href="/upcoming-events">Events</Link>
                  {/* <a href="events.html">Events</a> */}
                </li>
                <li className="active"> {currentEvent?.EventName}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- End Nav Backed Header -->
		<!-- Start Page Header --> */}
      <div className="page-header">
        <div className="container">
          <div className="row">
            <div className="col-12 display-flex justify-content-between">
              <h1>Events</h1>
              <span>
                <Link
                  href="/all-events"
                  className="btn"
                  style={{ backgroundColor: "#007F7B", color: "white" }}
                >
                  All Events
                </Link>
                {/* <a href="events.html" className="btn btn-primary">
                  All events
                </a> */}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- End Page Header -->  */}
      <div className="main" role="main">
        <div id="content" className="content full">
          <div className="container">
            <div className="row">
              <div className="col-lg-9">
                <header className="single-post-header display-flex justify-content-between">
                  <h2 className="post-title">{currentEvent?.EventName}</h2>
                  <div>
                    <nav className="btn-toolbar">
                      {" "}
                      <a
                        // href=""
                        className="btn btn-default"
                        data-placement="bottom"
                        data-toggle="tooltip"
                        data-original-title="Print"
                      >
                        <i className="fas fa-print"></i>
                      </a>{" "}
                      <a
                        // href=""
                        className="btn btn-default"
                        data-placement="bottom"
                        data-toggle="tooltip"
                        data-original-title="Contact us"
                      >
                        <i className="fas fa-envelope"></i>
                      </a>{" "}
                      <a
                        // href=""
                        className="btn btn-default"
                        data-placement="bottom"
                        data-toggle="tooltip"
                        data-original-title="Share event"
                      >
                        <i className="fas fa-location-arrow"></i>
                      </a>{" "}
                    </nav>
                  </div>
                </header>
                <article className="post-content">
                  <div className="event-description">
                    {" "}
                    {console.log(
                      "currentImageUrl is : " + currentEvent?.ImageUrl
                    )}
                    <img
                      // src="/src/images/single-event.jpg"

                      src={currentEvent?.ImageUrl}
                      onError={(e) =>
                        (e.target.src = "/images/event_alt_image.jpg")
                      }
                      // alt="image here"
                      className="img-responsive"
                      style={{ width: "100%" }}
                    />
                    <div className="spacer-20"></div>
                    <div className="row">
                      <div className="col-lg-8">
                        <div className="panel panel-default">
                          <div className="panel-heading">
                            <h3 className="panel-title">Event details</h3>
                          </div>
                          <div className="panel-body">
                            <ul className="info-table">
                              <li>
                                <i className="fas fa-calendar-alt"></i>{" "}
                                <strong>
                                  {" "}
                                  {
                                    formatDate(
                                      formatDate2(currentEvent?.EventDate)
                                    ).dayOfWeek
                                  }
                                </strong>{" "}
                                |{" "}
                                {
                                  formatDate(
                                    formatDate2(currentEvent?.EventDate)
                                  ).day
                                }{" "}
                                {
                                  formatDate(
                                    formatDate2(currentEvent?.EventDate)
                                  ).month
                                }
                                {" , "}{" "}
                                {
                                  formatDate(
                                    formatDate2(currentEvent?.EventDate)
                                  ).year
                                }
                              </li>
                              <li>
                                <h5>{currentEvent?.Description}</h5>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <ul className="list-group">
                          <li className="list-group-item display-flex justify-content-between">
                            Attendees <span className="badge">14</span>
                          </li>
                          <li className="list-group-item display-flex justify-content-between">
                            Staff members <span className="badge">4</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* <p>{currentEvent.eventDescription}</p> */}
                    {/* <audio
                      className="audio-player"
                      id="player2"
                      src="audio/Miaow-02-Hidden.mp3"
                      type="audio/mp3"
                      controls
                    ></audio> */}
                  </div>
                </article>
              </div>
              {/* <!-- Start Sidebar --> */}
              <div className="col-lg-3 sidebar">
                <div className="widget sidebar-widget">
                  <div className="sidebar-widget-title">
                    <h3>Upcoming Events</h3>
                  </div>
                  <ul>
                    {limitedEvents?.map((event, index) => (
                      <li
                        key={index}
                        className="item event-item display-flex align-items-center"
                      >
                        <div className="event-date">
                          <span className="date">
                            {formatDate(formatDate2(event.EventDate)).day}
                          </span>{" "}
                          <span className="month">
                            {formatDate(formatDate2(event.EventDate)).month}
                          </span>{" "}
                        </div>
                        <div className="event-detail">
                          <h4>
                            <Link
                              href={`/single-event?id=${event.EventId}`}
                              style={{
                                color: "#007f7b",
                                textDecoration: "none",
                                fontSize: "20px",
                              }}
                              onMouseEnter={handleMouseEventEnter}
                              onMouseLeave={handleMouseLeave}
                            >
                              {event.EventName}
                            </Link>
                          </h4>
                          <span className="event-dayntime meta-data">
                            {formatDate(formatDate2(event.EventDate)).dayOfWeek}
                          </span>{" "}
                        </div>
                      </li>
                    ))}
                    {/* <li className="item event-item display-flex">
                      <div className="event-date">
                        {" "}
                        <span className="date">28</span>{" "}
                        <span className="month">Aug</span>{" "}
                      </div>
                      <div className="event-detail">
                        <h4>
                          <a href="#">Staff members meet</a>
                        </h4>
                        <span className="event-dayntime meta-data">
                          Monday | 01:00 PM
                        </span>{" "}
                      </div>
                    </li>
                    <li className="item event-item display-flex">
                      <div className="event-date">
                        {" "}
                        <span className="date">25</span>{" "}
                        <span className="month">Sep</span>{" "}
                      </div>
                      <div className="event-detail">
                        <h4>
                          <a href="#">Evening Prayer</a>
                        </h4>
                        <span className="event-dayntime meta-data">
                          Friday | 06:00 PM
                        </span>{" "}
                      </div>
                    </li> */}
                  </ul>
                </div>
                <div className="widget sidebar-widget">
                  <div className="sidebar-widget-title">
                    <h3>Events Categories</h3>
                  </div>
                  <ul>
                    <li>
                      {/* <a href="#">Church Home</a> */}
                      <Link
                        href="/"
                        style={linkStyle}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        Home
                      </Link>
                      (9)
                    </li>
                    <li>
                      {/* <a href="#">About Us</a>  */}
                      <Link
                        href="/about"
                        style={linkStyle}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        About Us
                      </Link>
                      (24)
                    </li>
                    <li>
                      {/* <a href="#">All Events</a>  */}
                      <Link
                        href="/all-events"
                        style={linkStyle}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        All Events
                      </Link>
                      (13)
                    </li>
                  </ul>
                </div>
                {/* <!-- Recent Posts Widget --> */}
                <div className="widget-recent-posts widget">
                  <div className="sidebar-widget-title">
                    <h3>Recent Posts</h3>
                  </div>
                  <ul>
                    <li className=" display-flex">
                      {" "}
                      <a href="#" className="media-box post-image">
                        {" "}
                        <img
                          src="../../images/post3.jpg"
                          alt="image here"
                          className="img-thumbnail"
                        />{" "}
                      </a>
                      <div className="widget-blog-content">
                        <a href="#">
                          Powerful monsoon rains hit Rohingya refugee camps
                        </a>{" "}
                        <span className="meta-data">
                          <i className="fas fa-calendar-alt"></i> on 17th Dec,
                          2013
                        </span>{" "}
                      </div>
                    </li>
                    <li className=" display-flex">
                      {" "}
                      <a href="#" className="media-box post-image">
                        {" "}
                        <img
                          src="../../images/post2.jpg"
                          alt="image here"
                          className="img-thumbnail"
                        />{" "}
                      </a>
                      <div className="widget-blog-content">
                        <a href="#">
                          despair in Cox’s Bazar as chronic illness blights
                          camps
                        </a>{" "}
                        <span className="meta-data">
                          <i className="fas fa-calendar-alt"></i> on 17th Dec,
                          2013
                        </span>{" "}
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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

export default  dynamic(() => Promise.resolve(page), { ssr: false });;
