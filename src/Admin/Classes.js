import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { CirclePlus, CircleMinus } from "lucide-react";
import { Link } from "react-router-dom";

function Classes() {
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
        <div className="container-fluid classes">
          <div className="base-btn d-flex align-items-center justify-content-between mb-4">
            <h2 className="mb-0">Classes</h2>
            <Link to={"/Admin/AddClass"} className="btn">
              + Add New
            </Link>
          </div>
          <div className="row daterange-go">
            <div className="col-lg-6">
              <div
                className="btn-grop-month"
                role="group"
                aria-label="Basic checkbox toggle button group"
              >
                <input
                  type="checkbox"
                  className="btn-check"
                  id="Today"
                  autocomplete="off"
                  checked
                />
                <label
                  className="btn /Admin/TeacherCourseOverview btn-today-font"
                  for="Today"
                >
                  Date Range
                </label>

                <input
                  type="checkbox"
                  className="btn-check"
                  id="Week"
                  autocomplete="off"
                />
                <label
                  className="btn /Admin/TeacherCourseOverview btn-today-font"
                  for="Week"
                >
                  This Month
                </label>

                <input
                  type="checkbox"
                  className="btn-check"
                  id="Month"
                  autocomplete="off"
                />
                <label
                  className="btn /Admin/TeacherCourseOverview btn-today-font"
                  for="Month"
                >
                  This Week
                </label>
                <input
                  type="checkbox"
                  className="btn-check"
                  id="Range"
                  autocomplete="off"
                />
                <label
                  className="btn /Admin/TeacherCourseOverview btn-today-font"
                  for="Range"
                >
                  Today
                </label>
              </div>
              {/* <div
                className="btn-group"
                role="group"
                aria-label="Basic checkbox toggle button group"
              >
                <input
                  ype="checkbox"
                  className="btn-check"
                  id="btncheck1"
                  autocomplete="off"
                />
                <label
                  // className="btn-classes"
                  className="btn btn-outline-primary"
                  for="btncheck1"
                >
                  Today
                </label>

                <input
                  type="checkbox"
                  className="btn-check"
                  id="btncheck2"
                  autocomplete="off"
                />
                <label
                  // className="btn-classes"
                  className="btn btn-outline-primary"
                  for="btncheck2"
                >
                  This Week
                </label>

                <input
                  type="checkbox"
                  className="btn-check"
                  id="btncheck3"
                  autocomplete="off"
                />
                <label
                  // className="btn-classes"
                  className="btn btn-outline-primary"
                  for="btncheck3"
                >
                  This Month
                </label>

                <input
                  type="checkbox"
                  className="btn-check"
                  id="btncheck4"
                  autocomplete="off"
                />
                <label
                  // className="btn-classes"
                  className="btn btn-outline-primary"
                  for="btncheck4"
                >
                  Date Range
                </label>
              </div> */}
            </div>
            <div className="col-lg-6 date-go">
              <input type="date" placeholder="Start Date" />
              <input type="date" placeholder="End Date" />
              <button>Go</button>
            </div>
          </div>
          <div className="class-dropdown">
            <select>
              <option value="">Class Instructor: All</option>
              <option value="all">Others</option>
            </select>
            <select>
              <option value="">Courses:All</option>
              <option value="all">Others</option>
            </select>
            <select>
              <option value="">Web Conference</option>
              <option value="all">Others</option>
            </select>
          </div>
          <div className="notification py-20 pt-0">
            <div className="overview-topic table-responsive">
              <table className="email-table" cellSpacing="0" cellPadding="10">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>StartTime</th>
                    <th>End Time</th>
                    <th>Student Name</th>
                    <th>Instructor</th>
                    <th>join</th>
                    <th>Reshedule</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="inner-tablediv">
                        <h2>Sat, 25 Jan 2025</h2>
                        <button
                          data-bs-toggle="modal"
                          data-bs-target="#editTeacherNotes"
                        >
                          +Teacher Notes
                        </button>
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
                      </div>
                    </td>
                    <td>
                      <div className="inner-tablediv">
                        <h2>12:00 AM</h2>
                        <button
                          data-bs-toggle="modal"
                          data-bs-target="#topicCoverd"
                        >
                          +Topic Coverd
                        </button>
                        <div
                          className="modal fade"
                          id="topicCoverd"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-dialog modal-dialog-centered  modal-lg">
                            <div className="modal-content text-start">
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
                      </div>
                    </td>
                    <td>
                      <div className="inner-tablediv">
                        <h2>12:40 AM</h2>
                        <button
                          data-bs-toggle="modal"
                          data-bs-target="#classrecordings"
                        >
                          Class Recordings
                        </button>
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
                      </div>
                    </td>
                    <td>
                      <div className="inner-tablediv">
                        <h2>William Davis</h2>
                        <button
                          data-bs-toggle="modal"
                          data-bs-target="#Attendance"
                        >
                          Attendance
                        </button>
                        <div
                          className="modal fade"
                          id="Attendance"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content text-start">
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
                      </div>
                    </td>
                    <td>
                      <div className="inner-tablediv">
                        <h2>Christopher White</h2>
                        <button>Meeting Link</button>
                      </div>
                    </td>
                    <td>
                      <button className="btn-classes-join">Join</button>
                    </td>
                    <td>
                      <select className="btn-classes-join">
                        Cancle Button
                        <option value="">Cancle</option>
                        <button>Reschedule</button>
                      </select>
                      <br />
                      <button className="join-btn reschedule-btn">
                        Reschedule
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Classes;
