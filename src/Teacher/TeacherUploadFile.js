import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import ProfileImg from "../Image/profile.png";
import {
  CircleChevronLeft,
  CircleChevronRight,
  ArrowDownWideNarrow,
  CirclePlus,
  CircleMinus,
  ArrowDownToLine,
  SquarePen,
  Paperclip,
  Smile,
  Send,
  Images,
  FileText,
  AudioLines,
} from "lucide-react";
import Upload_img from "../Image/Upload.svg";
import Availability from "../Admin/Availability";

function TeacherUploadFile() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const [urls, setUrls] = useState([{ id: Date.now() }]);

  const addURLField = () => {
    setUrls([...urls, { id: Date.now() }]);
  };

  const removeURLField = (id) => {
    setUrls(urls.filter((url) => url.id !== id));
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
                <Link to={"/Teacher/TeacherProfile"}>
                  <i className="fa-solid fa-angles-left"></i> Back to User
                </Link>
              </div>
              <div className="row">
                <div className="col-lg-3 col-md-4 col-12">
                  <div className="profile-section">
                    <div className="profile-edit-dp">
                      <i className="fa-solid fa-pencil text-white"></i>
                      <h3>Profile</h3>
                      <Link>
                        <i className="fa-solid fa-pencil"></i>
                      </Link>
                    </div>
                    <div className="pro-details-dp">
                      <img src={ProfileImg} alt="" />
                      <h4>Sophia Hernandez</h4>
                      <div className="active-adult">
                        <p>Active</p>
                        <p>Teacher</p>
                      </div>
                    </div>
                    <div className="mail-cale-visible">
                      <p>
                        <i className="fa-solid fa-envelope"></i>
                        mia.johnson@example.com
                      </p>
                      <p>
                        <span>15</span> Calendar
                      </p>
                    </div>
                  </div>
                  <div className="profile-section">
                    <div className="private-min">
                      <div className="title-default">
                        <h5>Defalut Settings</h5>
                        <Link to={"#"}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </Link>
                      </div>
                      <h6>Defalut Discount</h6>
                      <p>20 %</p>
                      <h6>Defalut Credit Type</h6>
                      <p>60 min Private class</p>
                    </div>
                  </div>
                  <div className="profile-section">
                    <div className="private-min">
                      <div className="title-default">
                        <h5>Notes</h5>
                        <Link to={"#"}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </Link>
                      </div>
                      <h6>Defalut Discount</h6>
                      <p>20 %</p>
                      <h6>Defalut Credit Type</h6>
                      <p>60 min Private class</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-9 col-md-8 col-12">
                  <div className="profile-page-tab">
                    <div className="profile-section">
                      <nav>
                        <div
                          className="nav nav-tabs"
                          id="nav-tab"
                          role="tablist"
                        >
                          <button
                            className="nav-link "
                            id="nav-1-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-1"
                            type="button"
                            role="tab"
                            aria-controls="nav-1"
                            aria-selected="true"
                          >
                            Student
                          </button>
                          <button
                            className="nav-link"
                            id="nav-2-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-2"
                            type="button"
                            role="tab"
                            aria-controls="nav-2"
                            aria-selected="false"
                          >
                            Payroll
                          </button>
                          <button
                            className="nav-link"
                            id="nav-3-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-3"
                            type="button"
                            role="tab"
                            aria-controls="nav-3"
                            aria-selected="false"
                          >
                            Availability
                          </button>
                          <button
                            className="nav-link"
                            id="nav-4-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-4"
                            type="button"
                            role="tab"
                            aria-controls="nav-4"
                            aria-selected="false"
                          >
                            Assigned Courses
                          </button>
                          <button
                            className="nav-link"
                            id="nav-5-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-5"
                            type="button"
                            role="tab"
                            aria-controls="nav-5"
                            aria-selected="false"
                          >
                            Classes
                          </button>
                          <button
                            className="nav-link active"
                            id="nav-11-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-11"
                            type="button"
                            role="tab"
                            aria-controls="nav-11"
                            aria-selected="false"
                          >
                            Chat &Resourses
                          </button>
                        </div>
                      </nav>
                    </div>
                    <div className="tab-content" id="nav-tabContent">
                      <div
                        className="tab-pane fade "
                        id="nav-1"
                        role="tabpanel"
                        aria-labelledby="nav-1-tab"
                      >
                        <div>
                          <div className="table-teacher table-responsive">
                            <table className="table vertical mb-0 te-profile">
                              <thead>
                                <tr>
                                  <th>Name </th>
                                  <th>No.Of Classes</th>
                                  <th>Course</th>
                                  <th>Class Type</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Xyz</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Guitar</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>60 Min Private Class</h4>
                                    </div>
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Xyz</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Guitar</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>60 Min Private Class</h4>
                                    </div>
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Xyz</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Guitar</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>60 Min Private Class</h4>
                                    </div>
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Xyz</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Guitar</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>60 Min Private Class</h4>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>

                              {/* Edit Modal  */}
                              <div
                                className="modal fade"
                                id="edittransactiontype"
                                tabindex="-1"
                                aria-labelledby="exampleModalLabel"
                                aria-hidden="true"
                              >
                                <div className="modal-dialog modal-dialog-centered">
                                  <div className="modal-content">
                                    <div className="modal-close-btn">
                                      <h5 id="exampleModalLabel">Edit</h5>
                                      <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                        aria-label="Close"
                                      ></button>
                                    </div>
                                    <div className="modal-body ">
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Type</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="Purchase"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">
                                          Student Name
                                        </label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="Xyz"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Date</label>
                                        <input type="date" name="Group" id="" />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Credit</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="8"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Balance</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="8"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Comment</label>
                                        <textarea
                                          className="form-control"
                                          id="exampleFormControlTextarea1"
                                          rows="3"
                                          placeholder="Customer Convenience"
                                        ></textarea>
                                      </div>
                                    </div>
                                    <div className="footer-modal pt-0">
                                      <button
                                        type="button"
                                        className="btn btn-cancel-modal"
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
                              </div>
                            </table>
                          </div>
                          <div className="right-left">
                            <button className="right-next">
                              <CircleChevronLeft />
                            </button>
                            <button className="next-btn next-active">1</button>
                            <button className="next-btn ">2</button>
                            <button className="next-btn ">3</button>
                            <button className="next-btn ">5</button>
                            <button className="next-btn ">5</button>
                            <button className="right-next">
                              <CircleChevronRight />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-2"
                        role="tabpanel"
                        aria-labelledby="nav-2-tab"
                      >
                        <div>
                          <div className="base-owing">
                            <h4>
                              Base Owing: 400 as of <span>25-02-2025</span>
                            </h4>
                          </div>
                          <div className="student-table-border">
                            <div className="student-table">
                              <div className="btn-select">
                                <button
                                  className="btn-add-new"
                                  type="button"
                                  data-bs-toggle="modal"
                                  data-bs-target="#exampleModal"
                                >
                                  + Add
                                </button>

                                <div
                                  className="modal fade"
                                  id="exampleModal"
                                  tabindex="-1"
                                  aria-labelledby="exampleModalLabel"
                                  aria-hidden="true"
                                >
                                  <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                      <div className="table-responsive text-center table-teacher-main">
                                        <table className="table table-bordered">
                                          <tbody>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Date</td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <input
                                                    type="date"
                                                    name=""
                                                    id=""
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Credit Group</td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <select aria-label="Default select example">
                                                    <option selected></option>
                                                    <option value="1">
                                                      One
                                                    </option>
                                                    <option value="2">
                                                      Two
                                                    </option>
                                                    <option value="3">
                                                      Three
                                                    </option>
                                                  </select>
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Class Type</td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <select aria-label="Default select example">
                                                    <option selected></option>
                                                    <option value="1">
                                                      One
                                                    </option>
                                                    <option value="2">
                                                      Two
                                                    </option>
                                                    <option value="3">
                                                      Three
                                                    </option>
                                                  </select>
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Student Name</td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <input
                                                    type="text"
                                                    name=""
                                                    id=""
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>No.of Student </td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <input
                                                    type="text"
                                                    name=""
                                                    id=""
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Income </td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <input
                                                    type="text"
                                                    name=""
                                                    id=""
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div className="teacher-table">
                                                  <h4>
                                                    <td>Type</td>
                                                  </h4>
                                                </div>
                                              </td>
                                              <td>
                                                <div className="teacher-table">
                                                  <select aria-label="Default select example">
                                                    <option selected></option>
                                                    <option value="1">
                                                      One
                                                    </option>
                                                    <option value="2">
                                                      Two
                                                    </option>
                                                    <option value="3">
                                                      Three
                                                    </option>
                                                  </select>
                                                </div>
                                              </td>
                                            </tr>
                                            <tr>
                                              <td>
                                                <div>
                                                  <button
                                                    type="button"
                                                    className="btn btn-cancel-modal"
                                                    data-bs-dismiss="modal"
                                                  >
                                                    Cancel
                                                  </button>
                                                </div>
                                              </td>
                                              <td>
                                                <div>
                                                  <button
                                                    type="button"
                                                    className="btn btn-save-modal"
                                                  >
                                                    Save
                                                  </button>
                                                </div>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    </div>
                                  </div>
                                </div>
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
                                    <ArrowDownWideNarrow size={20} /> Sort
                                    <i className="fa-solid fa-caret-down"></i>
                                  </a>

                                  <ul className="dropdown-menu">
                                    <li>
                                      <button className="dropdown-item excel-dropdown">
                                        <i className="fa-solid fa-download"></i>
                                        Download as Excel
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
                                    <i className="fa-solid fa-magnifying-glass"></i>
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
                                        <h4>By Status</h4>
                                        <input type="text" name="" id="" />
                                      </div>
                                      {/* <button className="dropdown-item excel-dropdown"></button> */}
                                    </li>

                                    <li>
                                      <div className="by-status dropdown-item mb-3">
                                        <h4>By Teacher</h4>
                                        <input type="text" name="" id="" />
                                      </div>
                                      {/* <button className="dropdown-item excel-dropdown"></button> */}
                                    </li>
                                    <li>
                                      <div className="dropdown-item dropdown-clear">
                                        <button className="by-clear">
                                          Clear
                                        </button>
                                        <button className="by-clear by-search">
                                          Search
                                        </button>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="table-teacher table-responsive">
                            <table className="table vertical mb-0">
                              <thead>
                                <tr>
                                  <th>Date </th>
                                  <th>Credit Group</th>
                                  <th>Class Type</th>
                                  <th>Student Name</th>
                                  <th>No.of Student </th>
                                  <th>Type </th>
                                  <th>Income </th>
                                  <th>Balance </th>
                                  <th>Comment </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>25 FEB 2025</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Global</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>40 Min Private Class</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>XUJ</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Class Joined</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <button className="btn-edit">
                                        <SquarePen />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>25 FEB 2025</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Global</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>40 Min Private Class</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>XUJ</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Class Joined</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <button className="btn-edit">
                                        <SquarePen />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="email-thom">
                                      <h4>25 FEB 2025</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Global</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>40 Min Private Class</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>XUJ</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>1</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>Class Joined</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <h4>400</h4>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="email-thom">
                                      <button className="btn-edit">
                                        <SquarePen />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>

                              {/* Edit Modal  */}
                              <div
                                className="modal fade"
                                id="edittransactiontype"
                                tabindex="-1"
                                aria-labelledby="exampleModalLabel"
                                aria-hidden="true"
                              >
                                <div className="modal-dialog modal-dialog-centered">
                                  <div className="modal-content">
                                    <div className="modal-close-btn">
                                      <h5 id="exampleModalLabel">Edit</h5>
                                      <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                        aria-label="Close"
                                      ></button>
                                    </div>
                                    <div className="modal-body ">
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Type</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="Purchase"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">
                                          Student Name
                                        </label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="Xyz"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Date</label>
                                        <input type="date" name="Group" id="" />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Credit</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="8"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Balance</label>
                                        <input
                                          type="text"
                                          name="Group"
                                          id=""
                                          placeholder="8"
                                        />
                                      </div>
                                      <div className="form-group group-name">
                                        <label htmlFor="Group">Comment</label>
                                        <textarea
                                          className="form-control"
                                          id="exampleFormControlTextarea1"
                                          rows="3"
                                          placeholder="Customer Convenience"
                                        ></textarea>
                                      </div>
                                    </div>
                                    <div className="footer-modal pt-0">
                                      <button
                                        type="button"
                                        className="btn btn-cancel-modal"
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
                              </div>
                            </table>
                          </div>
                          <div className="right-left">
                            <button className="right-next">
                              <CircleChevronLeft />
                            </button>
                            <button className="next-btn next-active">1</button>
                            <button className="next-btn ">2</button>
                            <button className="next-btn ">3</button>
                            <button className="next-btn ">5</button>
                            <button className="next-btn ">5</button>
                            <button className="right-next">
                              <CircleChevronRight />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-3"
                        role="tabpanel"
                        aria-labelledby="nav-3-tab"
                      >
                        <Availability />
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-4"
                        role="tabpanel"
                        aria-labelledby="nav-4-tab"
                      >
                        ...
                      </div>
                      <div
                        className="tab-pane fade "
                        id="nav-5"
                        role="tabpanel"
                        aria-labelledby="nav-5-tab"
                      >
                        <>
                          <div className="profile-section">
                            <div className="student-table p-0">
                              <div className="btn-select">
                                <button
                                  className="btn-add-new"
                                  type="button"
                                  data-bs-toggle="modal"
                                  data-bs-target="#AddClassess"
                                >
                                  + Add New{" "}
                                  <i className="fa-solid fa-caret-down"></i>
                                </button>

                                <div
                                  className="modal fade"
                                  id="AddClassess"
                                  tabindex="-1"
                                  aria-labelledby="exampleModalLabel"
                                  aria-hidden="true"
                                >
                                  <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                      <div className="modal-close-btn">
                                        <h5 id="exampleModalLabel">Add New</h5>
                                        <button
                                          type="button"
                                          className="btn-close"
                                          data-bs-dismiss="modal"
                                          aria-label="Close"
                                        ></button>
                                      </div>
                                      <div className="modal-body ">
                                        <div className="form-group group-name">
                                          <label htmlFor="Group">
                                            Group Name
                                          </label>
                                          <input
                                            type="text"
                                            name="Group"
                                            id=""
                                          />
                                        </div>
                                        <div className="form-group group-name">
                                          <label htmlFor="Active">
                                            Active Students
                                          </label>
                                          <input
                                            type="text"
                                            name="Active"
                                            id=""
                                          />
                                        </div>
                                      </div>
                                      <div className="footer-modal pt-0">
                                        <button
                                          type="button"
                                          className="btn btn-cancel-modal"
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
                                </div>
                              </div>
                              <div className="store-btn-flex">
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
                                        <h4>By Status</h4>
                                        <input type="text" name="" id="" />
                                      </div>
                                      {/* <button className="dropdown-item excel-dropdown"></button> */}
                                    </li>

                                    <li>
                                      <div className="by-status dropdown-item mb-3">
                                        <h4>By Teacher</h4>
                                        <input type="text" name="" id="" />
                                      </div>
                                      {/* <button className="dropdown-item excel-dropdown"></button> */}
                                    </li>
                                    <li>
                                      <div className="dropdown-item dropdown-clear">
                                        <button className="by-clear">
                                          Clear
                                        </button>
                                        <button className="by-clear by-search">
                                          Search
                                        </button>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="profile-section">
                            <div className="monday-cancle">
                              <div className="mon-jan">
                                <p>
                                  <span>Mon</span>, <span>06 Jan 2025</span>,{" "}
                                  <span>04:45 AM</span>-<span>05:45 AM</span>
                                  <span>
                                    (# bro9i7mvfd4nteq0f373ajrau4 (Roshan
                                    Shetty))
                                  </span>
                                </p>
                                <p>
                                  Instructor: <pan>Roshan Shetty</pan>
                                </p>
                                <div className="topic-coverd">
                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#classrecordings"
                                  >
                                    +Teacher Notes
                                  </Link>
                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#TopicCoverd"
                                  >
                                    + Topic Coverd
                                  </Link>

                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#Attendance"
                                  >
                                    Present
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="profile-section">
                            <div className="monday-cancle">
                              <div className="mon-jan">
                                <p>
                                  <span>Mon</span>, <span>06 Jan 2025</span>,{" "}
                                  <span>04:45 AM</span>-<span>05:45 AM</span>
                                  <span>
                                    (# bro9i7mvfd4nteq0f373ajrau4 (Roshan
                                    Shetty))
                                  </span>
                                </p>
                                <p>
                                  Instructor: <pan>Roshan Shetty</pan>
                                </p>
                                <div className="topic-coverd">
                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#classrecordings"
                                  >
                                    +Teacher Notes
                                  </Link>
                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#TopicCoverd"
                                  >
                                    + Topic Coverd
                                  </Link>

                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#Attendance"
                                  >
                                    Present
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Edit Modal  */}
                          <div
                            className="modal fade"
                            id="editTeacherNotes"
                            tabindex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-xl">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">Teacher Notes</h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body">
                                  <div className="form-group group-name">
                                    <textarea
                                      className="form-control w-100"
                                      id="exampleFormControlTextarea1"
                                      rows="4"
                                    >
                                      Alankar 1 to 4 gayiye ganpathi ( stahyi to
                                      antra )and little Theory about Music
                                    </textarea>
                                  </div>
                                </div>
                                <div className="footer-modal pt-0">
                                  <button
                                    type="button"
                                    className="btn btn-cancel-modal"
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
                          </div>

                          {/* class recordings Modal  */}
                          <div
                            className="modal fade"
                            id="classrecordings"
                            tabindex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Class Recordings
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body">
                                  {urls.map((url, index) => (
                                    <div
                                      key={url.id}
                                      className="form-group group-name mb-3"
                                    >
                                      <label htmlFor={`Group-${url.id}`}>
                                        URL
                                      </label>
                                      <input
                                        type="url"
                                        name={`Group-${url.id}`}
                                      />
                                      <Link
                                        to={"#"}
                                        onClick={() =>
                                          index === urls.length - 1
                                            ? addURLField()
                                            : removeURLField(url.id)
                                        }
                                      >
                                        {index === urls.length - 1 ? (
                                          <CirclePlus />
                                        ) : (
                                          <CircleMinus />
                                        )}
                                      </Link>
                                    </div>
                                  ))}

                                  <div className="schedule-dp">
                                    <p>Schedule</p>
                                    <p>
                                      Thursday 06 Feb 2025 , 04:45 AM - 05:25 AM
                                    </p>
                                  </div>
                                </div>
                                <div className="footer-modal pt-0">
                                  <button
                                    type="button"
                                    className="btn btn-cancel-modal"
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
                          </div>

                          {/* Topic Coverd Modal  */}
                          <div
                            className="modal fade"
                            id="TopicCoverd"
                            tabindex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">Topic Coverd</h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body">
                                  <div className="form-group group-name mb-2">
                                    <label
                                      for="inputState"
                                      className="form-label"
                                    >
                                      Topics
                                    </label>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Basic</option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckDefault"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckDefault"
                                    >
                                      <b>Warm up and cool Down</b>
                                    </label>
                                  </div>
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckChecked"
                                    >
                                      <b>know Your Pitch</b>
                                    </label>
                                  </div>
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckDefault"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckDefault"
                                    >
                                      <b>Swara</b>
                                    </label>
                                  </div>
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckChecked"
                                    >
                                      <b>Sthai</b>
                                    </label>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Basic</option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Chants </option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Music Vocabulary</option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>
                                        Kaala (laya) (Differnt Note Values)
                                      </option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Sarali varsai </option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                  <div className="form-group group-name mb-3">
                                    <select
                                      id="inputState"
                                      className="form-select w-100"
                                    >
                                      <option selected>Chants </option>
                                      <option>...</option>
                                    </select>
                                  </div>
                                </div>
                                <div className="footer-modal pt-0">
                                  <button
                                    type="button"
                                    className="btn btn-cancel-modal"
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
                          </div>

                          {/* Attendance Modal  */}
                          <div
                            className="modal fade"
                            id="Attendance"
                            tabindex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">Attendance</h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body">
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckDefault"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckDefault"
                                    >
                                      <b>Student Name</b>
                                    </label>
                                  </div>
                                  <div className="form-check mb-3">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked"
                                    />
                                    <label
                                      className="form-check-label"
                                      for="flexCheckChecked"
                                    >
                                      <b>Teacher Name</b>
                                    </label>
                                  </div>
                                </div>
                                <div className="footer-modal pt-0">
                                  <button
                                    type="button"
                                    className="btn btn-cancel-modal"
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
                          </div>
                        </>
                      </div>
                      <div
                        className="tab-pane fade show active"
                        id="nav-11"
                        role="tabpanel"
                        aria-labelledby="nav-11-tab"
                      >
                        <>
                          <div className="chat-interface-border chat-interface-upload">
                            <div className="chat-interface-header chat-upload-border">
                              <div className="chat-student">
                                <select name="student" id="student">
                                  <option value="volvo">Student Name </option>
                                  <option value="saab">Student Name </option>
                                  <option value="mercedes">Student Name</option>
                                </select>
                              </div>
                              <div className="chat-student">
                                <ul
                                  className="nav nav-pills "
                                  id="pills-tab"
                                  role="tablist"
                                >
                                  <li className="nav-item" role="presentation">
                                    <button
                                      className="nav-link active"
                                      id="pills-messages-tab"
                                      data-bs-toggle="pill"
                                      data-bs-target="#pills-messages"
                                      type="button"
                                      role="tab"
                                      aria-controls="pills-messages"
                                      aria-selected="true"
                                    >
                                      Messages
                                    </button>
                                  </li>
                                  <li className="nav-item" role="presentation">
                                    <button
                                      className="nav-link"
                                      id="pills-resourses-tab"
                                      data-bs-toggle="pill"
                                      data-bs-target="#pills-resourses"
                                      type="button"
                                      role="tab"
                                      aria-controls="pills-resourses"
                                      aria-selected="false"
                                    >
                                      Resourses
                                    </button>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="tab-content" id="pills-tabContent">
                              <div
                                className="tab-pane fade show active"
                                id="pills-messages"
                                role="tabpanel"
                                aria-labelledby="pills-messages-tab"
                              >
                                <div>
                                  <div className="upload-container">
                                    <div>
                                      <input
                                        type="file"
                                        name="upload-input"
                                        id="upload-input"
                                        className="upload-container__input"
                                      />
                                      <label
                                        className="upload-container__label"
                                        for="upload-input"
                                      >
                                        <img
                                          src={Upload_img}
                                          className="img-fluid"
                                          alt=""
                                        />
                                      </label>
                                    </div>
                                    <div className="upload-container_text">
                                      <h5>Upload Your File</h5>
                                      <h4>
                                        To The <span>Student</span> Group
                                      </h4>
                                    </div>
                                    <div className="row">
                                      <div className="col-4">
                                        <div className="title-name">
                                          <h4>Title</h4>
                                        </div>
                                      </div>
                                      <div className="col-8">
                                        <div className=" title-field">
                                          <input type="text" name="" id="" />
                                        </div>
                                      </div>
                                      <div className="col-4">
                                        <div className="title-name">
                                          <h4>Topic Name</h4>
                                        </div>
                                      </div>
                                      <div className="col-8">
                                        <div className=" title-field">
                                          <input type="text" name="" id="" />
                                        </div>
                                      </div>
                                    </div>

                                    <div className="chat-flex-position mt-5">
                                      <div className="chat-end chat-width">
                                        <input
                                          type="text"
                                          name=""
                                          placeholder="Write Your Message "
                                          id=""
                                        />
                                        <div className="btn-flex-chat">
                                          <button className="btn-smile">
                                            <Smile />
                                          </button>
                                          <div className="dropdown">
                                            <a
                                              className="btn-smile"
                                              href="#"
                                              role="button"
                                              data-bs-toggle="dropdown"
                                              aria-expanded="false"
                                            >
                                              <Paperclip />
                                            </a>

                                            <ul className="dropdown-menu">
                                              <li>
                                                <button className="dropdown-item excel-dropdown">
                                                  <Images /> Photo
                                                </button>
                                              </li>
                                              <li>
                                                <Link
                                                  to={
                                                    "/Teacher/TeacherUploadFile"
                                                  }
                                                  className="dropdown-item excel-dropdown"
                                                >
                                                  <FileText /> Document
                                                </Link>
                                              </li>
                                              <li>
                                                <button className="dropdown-item excel-dropdown">
                                                  <AudioLines /> Audio
                                                </button>
                                              </li>
                                            </ul>
                                          </div>
                                          <div>
                                            <button className="btn-chat-send">
                                              <Send />
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="tab-pane fade"
                                id="pills-resourses"
                                role="tabpanel"
                                aria-labelledby="pills-resourses-tab"
                              >
                                <div className="table-chekbox table-responsive text-center">
                                  <table className="table table-borderless mb-0">
                                    <thead>
                                      <tr>
                                        <th>Title</th>
                                        <th>Topic Name</th>
                                        <th>Uploaded By</th>
                                        <th> Download</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>
                                          <div className="email-thom">
                                            <h4>Piano</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom">
                                            <h4>XYZ</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom ">
                                            <h4>Mia Taylor </h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div>
                                            <button className="btn-download">
                                              <ArrowDownToLine />
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td>
                                          <div className="email-thom">
                                            <h4>Piano</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom">
                                            <h4>XYZ</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom ">
                                            <h4>Mia Taylor </h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div>
                                            <button className="btn-download">
                                              <ArrowDownToLine />
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td>
                                          <div className="email-thom">
                                            <h4>Piano</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom">
                                            <h4>XYZ</h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div className="email-thom ">
                                            <h4>Mia Taylor </h4>
                                          </div>
                                        </td>
                                        <td>
                                          <div>
                                            <button className="btn-download">
                                              <ArrowDownToLine />
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      </div>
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

export default TeacherUploadFile;
