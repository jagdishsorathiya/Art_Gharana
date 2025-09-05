import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import ProfileImg from "../Image/profile.png";
import {
  CirclePlus,
  CircleMinus,
  ArrowDownToLine,
  Smile,
  Send,
  Images,
  FileText,
  AudioLines,
  Paperclip,
  ArrowDownWideNarrow,
} from "lucide-react";
import TeacherTimeLine from "../Teacher/TeacherTimeLine";
import Upload_img from "../Image/Upload.svg";
import ProfileAccordion from "./ProfileAccordion";

function ProfileUploadFile() {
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
                <Link to={"/"}>
                  <i className="fa-solid fa-angles-left"></i> Back to User
                </Link>
              </div>
              <div className="row">
                <div className="col-lg-3 col-md-12 col-12">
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
                        <p>Adult</p>
                        <p>Admin</p>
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
                      <p>
                        <i className="fa-solid fa-eye"></i> Visible in Sign- up
                        Form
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
                <div className="col-lg-9 col-md-12 col-12">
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
                            Family Credits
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
                            Classes & Recordings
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
                            Time line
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
                            Courses
                          </button>
                          <button
                            className="nav-link active"
                            id="nav-5-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-5"
                            type="button"
                            role="tab"
                            aria-controls="nav-5"
                            aria-selected="false"
                          >
                            Message & Resourses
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
                        <div className="profile-section">
                          <div className="base-btn">
                            <h4>Base Payment Settings</h4>
                            <Link to={"#"} className="btn">
                              <i className="fa-solid fa-arrows-rotate"></i>Set
                              up Automatic Payment
                            </Link>
                          </div>
                        </div>
                        <div className="profile-section">
                          <div className="base-btn">
                            <div className="family-ac-dp">
                              <h6>Family Account</h6>
                              <h5>Discount Applied 20 %</h5>
                            </div>
                            <Link
                              to={"#"}
                              className="btn"
                              data-bs-toggle="modal"
                              data-bs-target="#FamilyAccountview"
                            >
                              View
                            </Link>
                          </div>
                        </div>

                        {/* Edit Modal  */}
                        <div
                          className="modal fade"
                          id="FamilyAccountview"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                              <div className="modal-close-btn">
                                <h5 id="exampleModalLabel">Family Details</h5>
                                <button
                                  type="button"
                                  className="btn-close"
                                  data-bs-dismiss="modal"
                                  aria-label="Close"
                                ></button>
                              </div>
                              <div className="modal-body ">
                                <div className="stud-sophia-dp">
                                  <h4>Students</h4>
                                  <h5>
                                    <Link to={"#"}>Sophia Hernandez</Link>
                                  </h5>
                                  <h4>Students</h4>
                                  <h5>
                                    <Link to={"#"}>Sophia Hernandez</Link>
                                  </h5>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-lg-6 col-12">
                            <div className="credit-summ">
                              <h2>Credit Summary</h2>
                            </div>
                            <div className="profile-section">
                              <div className="private-min">
                                <h6>Private 60 min</h6>
                                <p>
                                  Purchased: 4 | <span>Used: 1 | </span>
                                  <span>Free: 1 | </span>
                                  <span>Balance: 1 </span>
                                </p>
                                <h6>Private 60 min</h6>
                                <p>
                                  Purchased: 4 | <span>Used: 1 | </span>
                                  <span>Free: 1 | </span>
                                  <span>Balance: 1 </span>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="credit-summ">
                          <h2>Transaction History</h2>
                        </div>
                        <div className="">
                          <div className="private-min">
                            <div className="student-table-border">
                              <div className="student-table">
                                <div className="btn-select">
                                  <button
                                    className="btn-add-new"
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModal"
                                  >
                                    + Add New
                                    <i className="fa-solid fa-caret-down"></i>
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
                                        <div className="modal-close-btn">
                                          <h5 id="exampleModalLabel">
                                            Add New
                                          </h5>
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

                            <div className="profile-section mb-0">
                              <nav>
                                <div
                                  className="nav nav-tabs"
                                  id="nav-tab"
                                  role="tablist"
                                >
                                  <button
                                    className="nav-link active"
                                    id="nav-6-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#nav-6"
                                    type="button"
                                    role="tab"
                                    aria-controls="nav-6"
                                    aria-selected="true"
                                  >
                                    Private 60 min Credits
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="nav-7-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#nav-7"
                                    type="button"
                                    role="tab"
                                    aria-controls="nav-7"
                                    aria-selected="false"
                                  >
                                    Private 40 Min Credits
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="nav-8-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#nav-8"
                                    type="button"
                                    role="tab"
                                    aria-controls="nav-8"
                                    aria-selected="false"
                                  >
                                    Groups 60 Min Credits
                                  </button>
                                </div>
                              </nav>
                            </div>
                            <div className="student-table-border">
                              <div className="tab-content" id="nav-tabContent">
                                <div
                                  className="tab-pane fade show active"
                                  id="nav-6"
                                  role="tabpanel"
                                  aria-labelledby="nav-6-tab"
                                >
                                  <div className="table-chekbox table-responsive">
                                    <table className="table table-borderless vertical mb-0">
                                      <thead>
                                        <tr>
                                          <th>Type </th>
                                          <th>Student Name </th>
                                          <th>Date</th>
                                          <th>Credit</th>
                                          <th>Balance</th>
                                          <th>Comment</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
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
                                              <h5 id="exampleModalLabel">
                                                Edit
                                              </h5>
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
                                                  Type
                                                </label>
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
                                                <label htmlFor="Group">
                                                  Date
                                                </label>
                                                <input
                                                  type="date"
                                                  name="Group"
                                                  id=""
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Credit
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Balance
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Comment
                                                </label>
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
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="nav-7"
                                  role="tabpanel"
                                  aria-labelledby="nav-7-tab"
                                >
                                  <div className="table-chekbox table-responsive">
                                    <table className="table table-borderless vertical mb-0">
                                      <thead>
                                        <tr>
                                          <th>Type </th>
                                          <th>Student Name </th>
                                          <th>Date</th>
                                          <th>Credit</th>
                                          <th>Balance</th>
                                          <th>Comment</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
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
                                              <h5 id="exampleModalLabel">
                                                Edit
                                              </h5>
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
                                                  Type
                                                </label>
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
                                                <label htmlFor="Group">
                                                  Date
                                                </label>
                                                <input
                                                  type="date"
                                                  name="Group"
                                                  id=""
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Credit
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Balance
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Comment
                                                </label>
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
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="nav-8"
                                  role="tabpanel"
                                  aria-labelledby="nav-5-tab"
                                >
                                  <div className="table-chekbox table-responsive">
                                    <table className="table table-borderless vertical mb-0">
                                      <thead>
                                        <tr>
                                          <th>Type </th>
                                          <th>Student Name </th>
                                          <th>Date</th>
                                          <th>Credit</th>
                                          <th>Balance</th>
                                          <th>Comment</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Purchase</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>Xyz</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>1-Feb-25</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="email-thom">
                                              <h4>8</h4>
                                            </div>
                                          </td>
                                          <td>
                                            <div className="title-default mb-0">
                                              <Link
                                                to={"#"}
                                                type="button"
                                                data-bs-toggle="modal"
                                                data-bs-target="#edittransactiontype"
                                              >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                              </Link>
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
                                              <h5 id="exampleModalLabel">
                                                Edit
                                              </h5>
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
                                                  Type
                                                </label>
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
                                                <label htmlFor="Group">
                                                  Date
                                                </label>
                                                <input
                                                  type="date"
                                                  name="Group"
                                                  id=""
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Credit
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Balance
                                                </label>
                                                <input
                                                  type="text"
                                                  name="Group"
                                                  id=""
                                                  placeholder="8"
                                                />
                                              </div>
                                              <div className="form-group group-name">
                                                <label htmlFor="Group">
                                                  Comment
                                                </label>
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
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-2"
                        role="tabpanel"
                        aria-labelledby="nav-2-tab"
                      >
                        <div className="profile-section">
                          <div className="student-table p-0">
                            <div className="btn-select">
                              <button
                                className="btn-add-new"
                                type="button"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModal1"
                              >
                                + Add New{" "}
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <div
                                className="modal fade"
                                id="exampleModal1"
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
                                        <input type="text" name="Group" id="" />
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
                        <div className="profile-section">
                          <div className="monday-cancle">
                            <div className="mon-jan">
                              <p>
                                <span>Mon</span>, <span>06 Jan 2025</span>,
                                <span>04:45 AM</span> - <span>05:45 AM</span>
                              </p>
                              <p>
                                Instructor: <pan>Roshan Shetty</pan>
                              </p>
                              <div className="topic-coverd">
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
                                  data-bs-target="#classrecordings"
                                >
                                  <i className="fa-solid fa-video"></i> Class
                                  Recordings
                                </Link>
                                <Link
                                  to={"#"}
                                  data-bs-toggle="modal"
                                  data-bs-target="#Attendance"
                                >
                                  <i className="fa-solid fa-pencil"></i>{" "}
                                  Attendance
                                </Link>
                                <div className="form-check">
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
                                    T
                                  </label>
                                </div>
                                <div className="form-check">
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
                                    S
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="cancle-drop-dp">
                              <div className="dropdown">
                                <button
                                  className="btn btn-secondary dropdown-toggle"
                                  type="button"
                                  aria-expanded="false"
                                  data-bs-toggle="modal"
                                  data-bs-target="#exampleModal10"
                                >
                                  Cancle
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="profile-section">
                          <div className="monday-cancle">
                            <div className="mon-jan">
                              <p>
                                <span>Mon</span>, <span>06 Jan 2025</span>,
                                <span>04:45 AM</span> - <span>05:45 AM</span>
                              </p>
                              <p>
                                Instructor: <pan>Roshan Shetty</pan>
                              </p>
                              <p>
                                <b>Teacher Notes: </b>
                                <span>
                                  Alankar 1 to 4 gayiye ganpathi ( stahyi to
                                  antra )and little Theory about Music
                                </span>
                                <span>
                                  <Link
                                    to={"#"}
                                    data-bs-toggle="modal"
                                    data-bs-target="#editTeacherNotes"
                                  >
                                    <i className="fa-solid fa-pen-to-square"></i>
                                  </Link>
                                </span>
                              </p>
                              <div className="topic-coverd">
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
                                  data-bs-target="#classrecordings"
                                >
                                  <i className="fa-solid fa-video"></i> Class
                                  Recordings
                                </Link>
                                <Link
                                  to={"#"}
                                  data-bs-toggle="modal"
                                  data-bs-target="#Attendance"
                                >
                                  <i className="fa-solid fa-pencil"></i>{" "}
                                  Attendance
                                </Link>
                                <div className="form-check">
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
                                    T
                                  </label>
                                </div>
                                <div className="form-check">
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
                                    S
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="cancle-drop-dp">
                              <div className="dropdown">
                                <button
                                  className="btn btn-secondary dropdown-toggle"
                                  type="button"
                                  aria-expanded="false"
                                  data-bs-toggle="modal"
                                  data-bs-target="#exampleModal10"
                                >
                                  Cancle
                                </button>
                              </div>
                              <Link to={"#"} className="btn btn-reschedule">
                                Reschedule
                              </Link>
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
                                <h5 id="exampleModalLabel">Class Recordings</h5>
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
                        {/* Cancle Class Modal  */}
                        <div
                          className="modal fade"
                          id="exampleModal10"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-dialog modal-dialog-centered select-modal">
                            <div className="modal-content">
                              <div className="modal-close-btn cancle-class">
                                <h5>Cancle Class</h5>
                                <button
                                  type="button"
                                  className="btn-close"
                                  data-bs-dismiss="modal"
                                  aria-label="Close"
                                ></button>
                              </div>
                              <div className="modal-body ">
                                <div className="select-vacation Select-flex">
                                  <select name="cars" id="cars">
                                    <option value="volvo">
                                      Select Schedule to cancle
                                    </option>
                                    <option value="saab">
                                      Select Schedule to cancle
                                    </option>
                                    <option value="mercedes">
                                      Select Schedule to cancle
                                    </option>
                                  </select>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="class1"
                                      name="clSellectAll"
                                      value="Class1"
                                    />
                                    <label for="class1">Select All </label>
                                  </div>
                                </div>
                                <div className="form-group cancle-flex">
                                  <input
                                    type="radio"
                                    id="class"
                                    name="clcancle"
                                    value="Class"
                                  />
                                  <label for="class">Cancle Class</label>
                                </div>
                                <div className=" d-flex justify-content-center">
                                  <div className="reason-main">
                                    <div className="reason-vacation">
                                      <h4>Reason</h4>
                                    </div>
                                    <div>
                                      <div className="form-group cancle-flex">
                                        <input
                                          type="radio"
                                          id="technical"
                                          name="clcancle"
                                          value="technical"
                                        />
                                        <label for="technical">
                                          Instructor Technical Issue
                                        </label>
                                      </div>
                                      <div className="form-group cancle-flex">
                                        <input
                                          type="radio"
                                          id="learner"
                                          name="clcancle"
                                          value="learner"
                                        />
                                        <label for="learner">
                                          Learner Thechnical Issue
                                        </label>
                                      </div>
                                      <div className="form-group cancle-flex">
                                        <input
                                          type="radio"
                                          id="request"
                                          name="clcancle"
                                          value="request"
                                        />
                                        <label for="request">
                                          Learner Request
                                        </label>
                                      </div>
                                      <div className="form-group cancle-flex">
                                        <input
                                          type="radio"
                                          id="instructor"
                                          name="clcancle"
                                          value="instructor"
                                        />
                                        <label for="instructor">
                                          Instructor Request
                                        </label>
                                      </div>
                                      <div className="form-group cancle-flex">
                                        <input
                                          type="radio"
                                          id="other"
                                          name="clcancle"
                                          value="other"
                                        />
                                        <label for="other">Other</label>
                                      </div>
                                      <div className="reson-input">
                                        <input type="text" name="" id="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="checkbox"
                                      id="technical1"
                                      name="clcancle1"
                                      value="technical1"
                                    />
                                    <label for="technical1">
                                      Relase Reserved Slots
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="checkbox"
                                      id="technical2"
                                      name="clcancle2"
                                      value="technical2"
                                    />
                                    <label for="technical2">
                                      Cancle Series
                                    </label>
                                  </div>
                                </div>
                              </div>
                              <div className="footer-modal-cancle pt-0">
                                <button
                                  type="button"
                                  className="btn-can-modal"
                                  data-bs-dismiss="modal"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  className="btn-save-modal "
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-3"
                        role="tabpanel"
                        aria-labelledby="nav-3-tab"
                      >
                        <TeacherTimeLine />
                      </div>
                      <div
                        className="tab-pane fade"
                        id="nav-4"
                        role="tabpanel"
                        aria-labelledby="nav-4-tab"
                      >
                        <ProfileAccordion />
                      </div>
                      <div
                        className="tab-pane fade show active"
                        id="nav-5"
                        role="tabpanel"
                        aria-labelledby="nav-5-tab"
                      >
                        <>
                          <div className="chat-interface-border chat-interface-upload">
                            <div className="chat-interface-header chat-upload-border">
                              <div className="chat-student">
                                <select name="student" id="student">
                                  <option value="volvo">Teacher</option>
                                  <option value="saab">Teacher</option>
                                  <option value="mercedes">Teacher</option>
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
                                                  to={"/Admin/ParentUploadFile"}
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
                                        <th>
                                          <ArrowDownToLine size={17} /> Download
                                        </th>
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

export default ProfileUploadFile;
