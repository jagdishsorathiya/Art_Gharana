import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { CirclePlus, CircleMinus, Video } from "lucide-react";
import { Link } from "react-router-dom";
import Calendar from "../Admin/Calendar";

function StudentClasses() {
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
          <h2>Classes</h2>

          <div className="class-dropdown">
            <select>
              <option value="">Class Instructor: All</option>
              <option value="all">Others</option>
            </select>
            <select>
              <option value="">Courses:All</option>
              <option value="all">Others</option>
            </select>
          </div>
          <div className="student-classes">
            <div className="table-responsive">
              <table className="table table-borderless">
                <thead>
                  <tr>
                    <th>Date </th>
                    <th>StartTime</th>
                    <th>End Time</th>
                    <th>Teacher</th>
                    <th>join</th>
                    <th>Reschedule</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="student-date">
                        <h4>Sat, 25 Jan 2025</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:00 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:40 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>Christopher White</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button className="join-btn">join</button>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button
                          className="join-btn reschedule-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#Reschedule"
                        >
                          Reschedule
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="6">
                      <div className="teacher-notes">
                        <h5>
                          <span>Teacher Notes: </span>
                          Alankar 1 to 4 gayiye ganpathi ( stahyi to antra )and
                          little Theory about Music
                        </h5>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#classrecordings"
                        >
                          <i className="fa-solid fa-video"></i> Class Recordings
                          (0)
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#Attendance"
                        >
                          Absent
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#TopicCoverd"
                        >
                          + Topic Coverd
                        </Link>
                      </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="student-date">
                        <h4>Sat, 25 Jan 2025</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:00 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:40 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>Christopher White</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button className="join-btn">join</button>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button
                          className="join-btn reschedule-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#Reschedule"
                        >
                          Reschedule
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="6"></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#classrecordings"
                        >
                          <i className="fa-solid fa-video"></i> Class Recordings
                          (0)
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#Attendance"
                        >
                          Absent
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#TopicCoverd"
                        >
                          + Topic Coverd
                        </Link>
                      </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="student-date">
                        <h4>Sat, 25 Jan 2025</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:00 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>12:40 AM</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <h4>Christopher White</h4>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button className="join-btn">join</button>
                      </div>
                    </td>
                    <td>
                      <div className="student-date">
                        <button
                          className="join-btn reschedule-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#Reschedule"
                        >
                          Reschedule
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="6"></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#classrecordings"
                        >
                          <i className="fa-solid fa-video"></i> Class Recordings
                          (0)
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#Attendance"
                        >
                          Absent
                        </Link>
                      </div>
                    </td>
                    <td>
                      <div className="topic-coverd">
                        <Link
                          to={"#"}
                          data-bs-toggle="modal"
                          data-bs-target="#TopicCoverd"
                        >
                          + Topic Coverd
                        </Link>
                      </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  {/* <tr className="p-0 m-0">
                    <td colspan="6">
                      <div className="border-tr"></div>
                    </td>
                  </tr> */}
                </tbody>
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
                        <button type="button" className="btn btn-save-modal">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Class Recordings Modal  */}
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
                            <label htmlFor={`Group-${url.id}`}>URL</label>
                            <input type="url" name={`Group-${url.id}`} />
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
                          <p>Thursday 06 Feb 2025 , 04:45 AM - 05:25 AM</p>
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
                        <button type="button" className="btn btn-save-modal">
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
                          <label for="inputState" className="form-label">
                            Topics
                          </label>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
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
                          <select id="inputState" className="form-select w-100">
                            <option selected>Basic</option>
                            <option>...</option>
                          </select>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
                            <option selected>Chants </option>
                            <option>...</option>
                          </select>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
                            <option selected>Music Vocabulary</option>
                            <option>...</option>
                          </select>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
                            <option selected>
                              Kaala (laya) (Differnt Note Values)
                            </option>
                            <option>...</option>
                          </select>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
                            <option selected>Sarali varsai </option>
                            <option>...</option>
                          </select>
                        </div>
                        <div className="form-group group-name mb-3">
                          <select id="inputState" className="form-select w-100">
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
                        <button type="button" className="btn btn-save-modal">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Reschedule Modal  */}
                <div
                  className="modal fade"
                  id="Reschedule"
                  tabindex="-1"
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-xl modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-body pt-0">
                        <div className="py-20 schedule-main">
                          <div className="schedule-header">
                            <h4>
                              Schedule : <span>Mon </span>,
                              <span>06 Jan 2025</span>,
                              <span>04:45 AM - 05:45 AM</span>
                            </h4>
                          </div>
                          <Calendar />

                          <div className="cancel-save">
                            <Link
                              className="btn btn-cancel"
                              data-bs-dismiss="modal"
                            >
                              Cancel
                            </Link>
                            <Link className="btn btn-save" type="button">
                              Save
                            </Link>
                          </div>
                        </div>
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
  );
}

export default StudentClasses;
