"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "../../components/Footer";
import axios from "axios";

const page = () => {
  const [eventsToShow, setEventsToShow] = useState([]);

  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const fitVidsStyleDiv1 = document.querySelector(".fit-vids-style");
    if (fitVidsStyleDiv1) {
      fitVidsStyleDiv1.remove();
    }
  }, []);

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

  // Code for Pagination

  const [currentPage, setCurrentPage] = useState(1);
  const [pageOnFrontend, setPageOnFrontend] = useState(1);
  const [eventsPerPage] = useState(8);
  const currentDateObject = new Date();
  const currentDate = currentDateObject.toISOString().split("T")[0];
  const from = new Date(0).toISOString().split("T")[0]; // Set fromDate to the minimum possible date (Unix epoch)
  const to = new Date(86400000000000).toISOString().split("T")[0]; // Set toDate to the maximum possible date (far future)

  var listTitle = "All Events";
  const [dateFilter, setDateFilter] = useState({
    type: "all", // Initialize with default filter type
    from: currentDate,
    to: currentDate,
  });

  const getEventsApiCall = async (fromDate, toDate) => {
    try {
      const response = await axios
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
          // return response.data.events;
          setEventsToShow(response.data.events);
          setHasMore(response.data.hasMore);
          setPageOnFrontend((pageOnFrontend) => currentPage);
        });
    } catch (error) {
      console.error("Error fetching events:", error);
      throw error;
    }
  };

  // Function to filter events based on selected date range
  const filterEvents = (filterType) => {
    console.log("filtering events on basis of : " + filterType);
    switch (filterType) {
      case "lastMonth":
        const lastMonth = new Date();
        lastMonth.setMonth(currentDateObject.getMonth() - 1);
        const lastMonthDate = lastMonth.toISOString().split("T")[0];
        listTitle = "Events held in Last Month";
        getEventsApiCall(lastMonthDate, currentDate);
        break;

      case "last6Months":
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(currentDateObject.getMonth() - 6);
        const sixMonthsAgoDate = sixMonthsAgo.toISOString().split("T")[0];
        listTitle = "Events held in Last 6 Months";
        getEventsApiCall(sixMonthsAgoDate, currentDate);
        break;

      case "lastYear":
        const lastYear = new Date();
        lastYear.setFullYear(currentDateObject.getFullYear() - 1);
        const lastYearDate = lastYear.toISOString().split("T")[0];
        listTitle = "Events held in Last Year";
        getEventsApiCall(lastYearDate, currentDate);
        break;

      case "custom":
        listTitle = "Events in selected date range";
        const fromDate = new Date(dateFilter.from).toISOString().split("T")[0];
        const toDate = new Date(dateFilter.to).toISOString().split("T")[0];
        getEventsApiCall(fromDate, toDate);
        break;

      default:
        listTitle = "All Events";

        getEventsApiCall(from, to);
        break;
    }
  };

  // Function to handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setDateFilter((prevState) => ({ ...prevState, [name]: value }));
    console.log("dateFilter.type is : " + dateFilter.type);
    setCurrentPage(1); // Reset pagination when filter changes
  };

  // Use useEffect to trigger filterEvents when dateFilter.type changes
  useEffect(() => {
    filterEvents(dateFilter.type);
  }, [dateFilter, currentPage]);

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const linkStyle = {
    color: "#007f7b",
    textDecoration: "none",
    fontWeight: "normal",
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
    <>
      <div className="body">
        {/* <!-- Start Site Header --> */}

        {/* <!-- End Site Header -->  / */}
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
                  <li className="active">All Events</li>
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
              <div className="col-md-12">
                <h1>All Events</h1>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- End Page Header --> */}
        <div className="main" role="main">
          <div id="content" className="content full">
            <div className="container">
              <div className="row">
                <div className="col-lg-9">
                  {/* <!-- Events Listing --> */}
                  <div className="listing events-listing">
                    <header className="listing-header">
                      <div
                        className="row"
                        style={{ justifyContent: "space-between" }}
                      >
                        <div className="col-sm-8">
                          <h3>{listTitle}</h3>
                        </div>

                        {/* Filter options */}
                        <select
                          value={dateFilter.type}
                          name="type"
                          onChange={handleFilterChange}
                          className="col-sm-3 dropdown-filter"
                          style={{
                            marginBottom: "0.5rem",
                            marginRight: "1.0rem",
                            textAlign: "center",
                            border: "none",
                            borderRadius: "20px",
                            cursor: "pointer",
                            // backgroundColor: "#007F7B",
                            color: "white",
                          }}
                        >
                          <option
                            value="all"
                            className="filter-option"
                            style={{
                              backgroundColor:
                                dateFilter.type === "all"
                                  ? "#007F7B"
                                  : "#F8F7F3",
                              color:
                                dateFilter.type === "all" ? "white" : "black",
                              cursor: "pointer",
                            }}
                          >
                            All
                          </option>
                          <option
                            value="lastMonth"
                            style={{
                              backgroundColor:
                                dateFilter.type === "lastMonth"
                                  ? "#007F7B"
                                  : "#F8F7F3",
                              color:
                                dateFilter.type === "lastMonth"
                                  ? "white"
                                  : "black",
                              cursor: "pointer",
                            }}
                          >
                            Last Month
                          </option>
                          <option
                            value="last6Months"
                            style={{
                              backgroundColor:
                                dateFilter.type === "last6Months"
                                  ? "#007F7B"
                                  : "#F8F7F3",

                              color:
                                dateFilter.type === "last6Months"
                                  ? "white"
                                  : "black",
                              cursor: "pointer",
                            }}
                          >
                            Last 6 Months
                          </option>
                          <option
                            value="lastYear"
                            style={{
                              backgroundColor:
                                dateFilter.type === "lastYear"
                                  ? "#007F7B"
                                  : "#F8F7F3",
                              color:
                                dateFilter.type === "lastYear"
                                  ? "white"
                                  : "black",
                              cursor: "pointer",
                            }}
                          >
                            Last Year
                          </option>
                          <option
                            value="custom"
                            style={{
                              backgroundColor:
                                dateFilter.type === "custom"
                                  ? "#007F7B"
                                  : "#F8F7F3",
                              color:
                                dateFilter.type === "custom"
                                  ? "white"
                                  : "black",
                              cursor: "pointer",
                            }}
                          >
                            Custom
                          </option>
                        </select>
                      </div>
                    </header>
                    <div style={{ marginTop: "10px" }}>
                      {/* Custom date range inputs */}
                      {dateFilter.type === "custom" && (
                        <div
                          className="form-group"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            marginTop: "10px",
                          }}
                        >
                          <label style={{ marginRight: "10px" }}>From:</label>
                          <input
                            type="date"
                            name="from"
                            className="form-control input-sm"
                            value={dateFilter.from}
                            onChange={handleFilterChange}
                            style={{
                              marginRight: "10px",
                              marginBottom: "0px",
                              maxWidth: "150px",
                            }}
                          />
                          <label style={{ marginRight: "10px" }}>To:</label>
                          <input
                            type="date"
                            name="to"
                            className="form-control input-md"
                            value={dateFilter.to}
                            onChange={handleFilterChange}
                            min={dateFilter.from} // Set the min attribute based on the selected "From" date
                            style={{
                              marginRight: "10px",
                              marginBottom: "0px",
                              maxWidth: "150px",
                            }}
                          />
                        </div>
                      )}

                      <section
                        className="listing-cont"
                        style={{ borderTop: "0px" }}
                      >
                        <ul>
                          {eventsToShow.map((event, index) => (
                            <li
                              key={index}
                              className="item event-item display-flex align-items-center"
                            >
                              {/* Your event item JSX here */}
                              <div className="event-date">
                                <span className="date">
                                  {formatDate(formatDate2(event.EventDate)).day}
                                </span>{" "}
                                <span className="month">
                                  {
                                    formatDate(formatDate2(event.EventDate))
                                      .month
                                  }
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
                                  {
                                    formatDate(formatDate2(event.EventDate))
                                      .dayOfWeek
                                  }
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
                              href="#"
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
                              href="#"
                              onClick={() => paginate(currentPage + 1)}
                              style={{ color: "#0d6efd" }}
                            >
                              Next &rarr;
                            </a>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
                {/* <!-- Start Sidebar --> */}
                <div className="col-3 sidebar">
                  <div className="widget-upcoming-events widget">
                    {/* <!-- Featured Event Widget --> */}
                    <div className="widget featured_event_widget">
                      <div className="sidebar-widget-title">
                        <h3>Featured Event</h3>
                      </div>
                      <img
                        src="/images/single-event.jpg"
                        alt="image here"
                        className="featured-event-image"
                      />
                      <div className="featured-event-container">
                        <label className="label label-danger">Upcoming</label>{" "}
                        <div className="featured-event-time">
                          <span className="date">24</span>
                          <span className="month">Aug, 14</span>
                        </div>
                        <h4 className="featured-event-title">
                          <Link
                            href="/upcoming-events"
                            style={linkStyle}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                          >
                            Annual Gathering
                          </Link>

                          {/* <a href="#">A nice event title</a> */}
                        </h4>
                        <p>
                          A Burmese Muslim Networking Conference will be hosted
                          at the Masjid Noor ul-Islam.
                        </p>
                      </div>
                    </div>
                    {/* <!-- Upcoming Events Widget --> */}
                    <div className="widget sidebar-widget">
                      <div className="sidebar-widget-title">
                        <h3>Other Categories</h3>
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
                  </div>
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
    </>
  );
};

export default page;
