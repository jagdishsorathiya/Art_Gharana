import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { CirclePlay, ArrowRight } from "lucide-react";
import userStudent from "../Image/userStudent.svg";
import { Link } from "react-router-dom";
import Testimonials from "./Testimonials";
import sidLogo from "../Image/sidLogo.png";

function StaffDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState("Today1");

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const handleUserTypeChange = (event) => {
    setSelectedUserType(event.target.value);
  };
  return (
    <div>
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`asside ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <>
          <div className="staff-dashboard-bg">
            <div className="container-fluid py-20 text-center ">
              <img src={sidLogo} className="img-fluid" alt="" />
            </div>
          </div>
          <div className="container-fluid py-30">
            <div className="row">
              <div className="col-12">
                <div className="profile-section staff-dashboard-plan">
                  <div className="base-btn">
                    <Link to={"#"} className="btn">
                      Buy plan
                    </Link>
                    <Link to={"#"} className="btn">
                      <i className="fa-solid fa-arrows-rotate"></i>Set up
                      Automatic Payment
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-12 col-xl-8 col-lg-8 col-md-12 col-sm-12">
                <div className="mt-4">
                  <h2></h2>
                </div>
                <div className="profile-section staff-dashboard-plan">
                  <div>
                    <div className="staff-da-date-flex">
                      <div>
                        <div className="staff-dashboard-date">
                          <h3>Wednesday 26th</h3>
                          <h4>February 2025</h4>
                        </div>
                        <div className="staff-dashboard-date">
                          <h5>You have 2 Classes today</h5>
                        </div>
                      </div>

                      <div className="student-type-flex">
                        <div className="student-type staff-dashboard">
                          <input
                            type="radio"
                            id="today1"
                            name="fav_language"
                            value="Today1"
                            checked={selectedUserType === "Today1"}
                            onChange={handleUserTypeChange}
                          />
                          <label htmlFor="today1">Today ‘s </label>
                        </div>
                        <div className="student-type staff-dashboard">
                          <input
                            type="radio"
                            id="upcoming"
                            name="fav_language"
                            value="Upcoming"
                            checked={selectedUserType === "Upcoming"}
                            onChange={handleUserTypeChange}
                          />
                          <label htmlFor="upcoming">upcoming</label>
                        </div>
                      </div>
                    </div>
                  </div>
                  {selectedUserType === "Today1" && (
                    <>
                      <div className="staff-main-flex">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div>
                            <button className="start-class">Start Class</button>
                          </div>
                          <div className="dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="staff-main-flex">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div>
                            <button className="start-class">Start Class</button>
                          </div>
                          <div className="dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="staff-main-flex">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div>
                            <button className="start-class">Start Class</button>
                          </div>
                          <div className="dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {selectedUserType === "Upcoming" && (
                    <>
                      <div className="staff-main-flex staff-dashboard-upcoming">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div className=" dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="staff-main-flex staff-dashboard-upcoming">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div className="dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="staff-main-flex staff-dashboard-upcoming">
                        <div className="staff-class-flex">
                          <div className="staff-dashboard-class">
                            <h4>11:00 PM</h4>
                            <h5>25 th Feb</h5>
                          </div>
                          <div className="staff-dashboard-class">
                            <h4>Course Name</h4>
                            <h5>
                              student orientiotion -weekday 2300,74th class
                            </h5>
                          </div>
                        </div>
                        <div className="staff-class-flex">
                          <div className="dropstart">
                            <a
                              className="circle-icon-btn"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                              <i class="fa-solid fa-circle"></i>
                            </a>

                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teachkits
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Teacher Notes
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Reschedule Class
                                </button>
                              </li>
                              <li>
                                <button className="dropdown-item excel-teachkits">
                                  Cancle Class
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="col-12 col-xl-4 col-lg-4 col-md-12 col-sm-12">
                <div className="credit-details">
                  <h3>Credit Details</h3>
                </div>
                <div className="credit-box">
                  <h2>Class Credits</h2>
                  <h5>
                    Current Credit Balance : <span>4</span>
                  </h5>
                  <h5>
                    Free Creditd Earned : <span>4</span>
                  </h5>
                  <h5>Last Payment Date :-</h5>
                  <h5>
                    <Link to="">See Deatils</Link>
                  </h5>
                </div>
              </div>
              <div className="col-12">
                <div className="staff-testimonials">
                  <h3>Testimonials</h3>
                  <div>
                    <Testimonials />
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="gharana-start">
                  <h2>Stars of Art Gharana</h2>
                </div>
                <div>
                  <div className="circle-play-flex">
                    <button className="btn-circle-play">
                      <CirclePlay />
                    </button>
                    <button className="btn-circle-play">
                      <CirclePlay />
                    </button>
                    <button className="btn-circle-play">
                      <CirclePlay />
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="text-trial-class">
                  <div className="text-class">
                    <p>Text US</p>
                  </div>
                  <div className="book-trial-class">
                    <Link to="#">
                      BOOK TRIAL CLASS{" "}
                      <span>
                        <ArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
    </div>
  );
}

export default StaffDashboard;
