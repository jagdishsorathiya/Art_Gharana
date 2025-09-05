import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import { ArrowDownWideNarrow, Store } from "lucide-react";
import CourseOne from "../Image/CourseOne.svg";
import CourseTwo from "../Image/CourseTwo.svg";
import CourseThree from "../Image/CourseThree.svg";
import CourseFour from "../Image/CourseFour.svg";
import CourseFive from "../Image/CourseFive.svg";

function ManageCourse() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div>
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`asside ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 py-20">
              <div className="back-to-user">
                <Link to={"/"}>
                  <i className="fa-solid fa-angles-left"></i> Manage Course
                </Link>
              </div>
            </div>

            <div className="col-12">
              <div className="student-tab">
                <div className="student-table-border">
                  <div className="student-table">
                    <div className="btn-select">
                      <Link
                        to={"/Admin/CreateCourse"}
                        className="btn-add-new"
                        type="button"
                      >
                        + Add New<i className="fa-solid fa-caret-down"></i>
                      </Link>
                      {/* <div
                        className="modal fade"
                        id="exampleModal"
                        tabindex="-1"
                        aria-labelledby="exampleModalLabel"
                        aria-hidden="true"
                      >
                        <div className="modal-dialog modal-dialog-centered">
                          <div className="modal-content">
                            <div className="modal-close-btn">
                              <h5 id="exampleModalLabel">Add Availability</h5>
                              <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                              ></button>
                            </div>
                            <div className="modal-body ">
                              <div className="row">
                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                  <div className="form-group check-box-instructor">
                                    <input
                                      type="checkbox"
                                      id="Days"
                                      name="Days"
                                      value="Car"
                                    />
                                    <label for="Days">Days</label>
                                  </div>
                                  <div className="margin-in-bt">
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Sunday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Monday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Tuesday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Wesnesday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Thursday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Friday</label>
                                    </div>
                                    <div className="day-sun">
                                      <input
                                        type="checkbox"
                                        id="vehicle2"
                                        name="vehicle2"
                                        value="Car"
                                      />
                                      <label for="vehicle1">Saturday</label>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                                  <div className="start-time">
                                    <label for="start">Start Time</label>
                                    <br />
                                    <input
                                      type="text"
                                      id="start"
                                      name="start"
                                    />
                                  </div>
                                  <div className="start-time">
                                    <label for="start">Start Time</label>
                                    <br />
                                    <input
                                      type="text"
                                      id="start"
                                      name="start"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="footer-modal pt-0">
                              <button
                                type="button"
                                className="btn bth-cancel  btn-save-availability"
                                data-bs-dismiss="modal"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-save-modal"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                    <div className="store-btn-flex">
                      <div className="dropdown">
                        <a
                          className="store-btn"
                          href="#"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <Store size={20} /> Columns
                          <i className="fa-solid fa-caret-down"></i>
                        </a>

                        <ul className="dropdown-menu">
                          <li>
                            <button className="dropdown-item excel-dropdown">
                              <i className="fa-solid fa-download"></i> Download
                              as Excel
                            </button>
                          </li>
                        </ul>
                      </div>

                      <div className="dropdown">
                        <a
                          className="store-btn"
                          href="#"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <ArrowDownWideNarrow size={20} /> Sort
                          <i className="fa-solid fa-caret-down"></i>
                        </a>

                        <ul className="dropdown-menu">
                          <li>
                            <button className="dropdown-item excel-dropdown">
                              <i className="fa-solid fa-download"></i> Download
                              as Excel
                            </button>
                          </li>
                        </ul>
                      </div>

                      <div className="dropdown">
                        <button
                          className="store-btn "
                          href="#"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="fa-solid fa-magnifying-glass"></i>{" "}
                          Search
                          <i className="fa-solid fa-caret-down"></i>
                        </button>

                        <ul className="dropdown-menu">
                          <li>
                            <div className="dropdown-item dropdown-input">
                              <div className="search-icon">
                                <i className="fa-solid fa-magnifying-glass"></i>
                              </div>
                              <input
                                type="text"
                                name=""
                                placeholder="Search....."
                                id=""
                              />
                            </div>
                          </li>
                          <li>
                            <div className="by-status dropdown-item">
                              <h4>Categories</h4>
                              <select name="cars" id="cars">
                                <option value="volvo"></option>
                                <option value="saab">Saab</option>
                                <option value="mercedes">Mercedes</option>
                                <option value="audi">Audi</option>
                              </select>
                            </div>
                          </li>
                          <li>
                            <div className="by-status dropdown-item">
                              <h4>Type</h4>
                              <select name="cars" id="cars">
                                <option value="volvo"></option>
                                <option value="saab">Saab</option>
                                <option value="mercedes">Mercedes</option>
                                <option value="audi">Audi</option>
                              </select>
                            </div>
                          </li>
                          <li>
                            <div className="by-status dropdown-item">
                              <h4>Status</h4>
                              <select name="cars" id="cars">
                                <option value="volvo"></option>
                                <option value="saab">Saab</option>
                                <option value="mercedes">Mercedes</option>
                                <option value="audi">Audi</option>
                              </select>
                            </div>
                          </li>
                          <li>
                            <div className="dropdown-item dropdown-clear mt-3">
                              <button className="by-clear">Clear</button>
                              <button className="by-clear by-search">
                                Search
                              </button>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="course-border"></div>
                  <div className="course-table-fl row">
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseOne} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseTwo} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="course-border"></div>
                  <div className="course-table-fl row">
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseThree} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseFour} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="course-border"></div>
                  <div className="course-table-fl row">
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseFive} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="course-flex col-lg-6">
                      <div className="course-img">
                        <img src={CourseOne} className="img-fluid" alt="" />
                      </div>
                      <div className="course-detail">
                        <div className="course-table">
                          <h4>TABLA-BEGINNERS COURSE</h4>
                          <h5>ACTIVE</h5>
                        </div>
                        <div className="dropdown">
                          <button
                            className="btn-round"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                            <div className="drowp-round"></div>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="course-border"></div>
                  <div className="per-footer corse-footer ">
                    <div className="per-pages">
                      <h3>Items per Pages 25</h3>
                    </div>
                    <div className="page-number">
                      <h3>1</h3>
                    </div>
                    <div className="goto-page">
                      <h3>Go to Page</h3>
                      <select name="cars" id="cars">
                        <option value="volvo"></option>
                        <option value="saab">1</option>
                        <option value="mercedes">2</option>
                        <option value="audi">3</option>
                      </select>
                      <h3>of 1 Page</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageCourse;
