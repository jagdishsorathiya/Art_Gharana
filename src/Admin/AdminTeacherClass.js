import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CirclePlus, CircleMinus } from "lucide-react";

function AdminTeacherClass() {
  const [urls, setUrls] = useState([{ id: Date.now() }]);

  const addURLField = () => {
    setUrls([...urls, { id: Date.now() }]);
  };

  const removeURLField = (id) => {
    setUrls(urls.filter((url) => url.id !== id));
  };
  return (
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
              + Add New <i className="fa-solid fa-caret-down"></i>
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
                      <label htmlFor="Group">Group Name</label>
                      <input type="text" name="Group" id="" />
                    </div>
                    <div className="form-group group-name">
                      <label htmlFor="Active">Active Students</label>
                      <input type="text" name="Active" id="" />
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
                <i className="fa-solid fa-magnifying-glass"></i> Search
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
                    <button className="by-clear">Clear</button>
                    <button className="by-clear by-search">Search</button>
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
              <span>Mon</span>, <span>06 Jan 2025</span>, <span>04:45 AM</span>-
              <span>05:45 AM</span>
              <span>(# bro9i7mvfd4nteq0f373ajrau4 (Roshan Shetty))</span>
            </p>
            <p>
              Instructor: <pan>Roshan Shetty</pan>
            </p>
            <div className="topic-coverd">
              <Link
                to={"#"}
                data-bs-toggle="modal"
                data-bs-target="#editTeacherNotes"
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
                data-bs-target="#classrecordings"
              >
                <i className="fa-solid fa-video"></i> Class Recordings
              </Link>
              <Link
                to={"#"}
                data-bs-toggle="modal"
                data-bs-target="#Attendance"
              >
                <i className="fa-solid fa-pencil"></i> Attendance
              </Link>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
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
                <label className="form-check-label" for="flexCheckChecked">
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
                id="dropdownMenuButton2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Cancle
              </button>
              <ul
                className="dropdown-menu dropdown-menu-dark"
                aria-labelledby="dropdownMenuButton2"
              >
                <li>
                  <a className="dropdown-item active" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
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
              <span>Mon</span>, <span>06 Jan 2025</span>, <span>04:45 AM</span>-
              <span>05:45 AM</span>
              <span>(# bro9i7mvfd4nteq0f373ajrau4 (Roshan Shetty))</span>
            </p>
            <p>
              Instructor: <pan>Roshan Shetty</pan>
            </p>
            <div className="topic-coverd">
              <Link
                to={"#"}
                data-bs-toggle="modal"
                data-bs-target="#editTeacherNotes"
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
                data-bs-target="#classrecordings"
              >
                <i className="fa-solid fa-video"></i> Class Recordings
              </Link>
              <Link
                to={"#"}
                data-bs-toggle="modal"
                data-bs-target="#Attendance"
              >
                <i className="fa-solid fa-pencil"></i> Attendance
              </Link>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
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
                <label className="form-check-label" for="flexCheckChecked">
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
                id="dropdownMenuButton2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Cancle
              </button>
              <ul
                className="dropdown-menu dropdown-menu-dark"
                aria-labelledby="dropdownMenuButton2"
              >
                <li>
                  <a className="dropdown-item active" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Cancle
                  </a>
                </li>
              </ul>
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
                  Alankar 1 to 4 gayiye ganpathi ( stahyi to antra )and little
                  Theory about Music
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
              <button type="button" className="btn btn-save-modal">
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
                <div key={url.id} className="form-group group-name mb-3">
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
                <label className="form-check-label" for="flexCheckDefault">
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
                <label className="form-check-label" for="flexCheckChecked">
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
                <label className="form-check-label" for="flexCheckDefault">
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
                <label className="form-check-label" for="flexCheckChecked">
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
                  <option selected>Kaala (laya) (Differnt Note Values)</option>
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
                <label className="form-check-label" for="flexCheckDefault">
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
                <label className="form-check-label" for="flexCheckChecked">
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
    </>
  );
}

export default AdminTeacherClass;
