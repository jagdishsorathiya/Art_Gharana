import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { ToggleLeft, SquarePen, Trash } from "lucide-react";

function Notificatio() {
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
          <div className="notification py-20">
            <div className="overview-topic">
              <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="pills-home-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-home"
                    type="button"
                    role="tab"
                    aria-controls="pills-home"
                    aria-selected="true"
                  >
                    Email Notification
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-profile-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-profile"
                    type="button"
                    role="tab"
                    aria-controls="pills-profile"
                    aria-selected="false"
                  >
                    Whatsapp Notification
                  </button>
                </li>
              </ul>
            </div>
            <div className="tab-content" id="pills-tabContent">
              <div
                className="tab-pane fade show active"
                id="pills-home"
                role="tabpanel"
                aria-labelledby="pills-home-tab"
              >
                <table className="email-table" cellspacing="0" cellpadding="10">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Receiver</th>
                      <th>Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Accept terms of service</td>
                      <td>Student</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll2" />
                            <label for="toggleAll2"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-one"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-one"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Accept terms of service
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="modal-body">
                                    <label htmlFor="event">Event </label>
                                    <input
                                      type="text"
                                      id="event"
                                      placeholder="Accept terms of service"
                                    />
                                    <label htmlFor="event-receiver">
                                      Receiver{" "}
                                    </label>
                                    <input
                                      type="text"
                                      id="event-receiver"
                                      placeholder="Student"
                                    />
                                    <div className="send-checkbox">
                                      <input
                                        type="checkbox"
                                        id="sendtosuport"
                                      />
                                      <label htmlFor="sendtosuport">
                                        Send to support
                                      </label>
                                    </div>
                                    <div className="reciever">
                                      <label htmlFor="accept-receiver">
                                        Receiver{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="accept-receiver"
                                        placeholder="Student"
                                      />
                                      <label htmlFor="accept-body">Body </label>
                                      <textarea
                                        name=""
                                        id="accept-body"
                                        rows="6"
                                      ></textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                    <tr>
                      <td>Assessment Evaluation</td>
                      <td>Guest, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll3" />
                            <label for="toggleAll3"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-two"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-two"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className=" modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Assessment Submission Reminder
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="modal-body">
                                    <label htmlFor="event">Event </label>
                                    <input
                                      type="text"
                                      id="event"
                                      placeholder="Accept terms of service"
                                    />
                                    <label htmlFor="event-receiver">
                                      Receiver{" "}
                                    </label>
                                    <input
                                      type="text"
                                      id="event-receiver"
                                      placeholder="Student"
                                    />
                                    <label htmlFor="event-shedule">
                                      Scheduled Before (in hours ){" "}
                                    </label>
                                    <input
                                      type="number"
                                      id="event-shedule"
                                      placeholder="30"
                                    />
                                    <div className="send-checkbox">
                                      <input
                                        type="checkbox"
                                        id="sendtosuport"
                                      />
                                      <label htmlFor="sendtosuport">
                                        Send to support
                                      </label>
                                    </div>
                                    <div className="reciever">
                                      <label htmlFor="accept-receiver">
                                        Subject{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="accept-receiver"
                                        placeholder="Assesment due for [Course_name]"
                                      />
                                      <label htmlFor="accept-body">Body </label>
                                      <textarea
                                        name=""
                                        id="accept-body"
                                        rows="6"
                                      ></textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                    <tr>
                      <td>Assessment Needs Evaluation</td>
                      <td>Teacher, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll4" />
                            <label for="toggleAll4"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-three"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-three"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Class Reminder
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="edit-class">
                                    <div className="modal-body">
                                      <label htmlFor="event">Event </label>
                                      <input
                                        type="text"
                                        id="event"
                                        placeholder="Accept terms of service"
                                      />
                                      <label htmlFor="event-receiver">
                                        Receiver{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="event-receiver"
                                        placeholder="Student"
                                      />
                                      <label htmlFor="event-shedule">
                                        Scheduled Before (in minutes ){" "}
                                      </label>
                                      <div className="trash">
                                        <input
                                          type="number"
                                          id="event-shedule"
                                          placeholder="1440"
                                        />
                                        <button className="btn-trash">
                                          <Trash size={30} />
                                        </button>
                                      </div>
                                      <div className="trash">
                                        <input
                                          type="number"
                                          id="event-shedule"
                                          placeholder="120"
                                        />
                                        <button className="btn-trash">
                                          <Trash size={30} />
                                        </button>
                                      </div>
                                      <div className="trash">
                                        <input
                                          type="number"
                                          id="event-shedule"
                                          placeholder="30"
                                        />
                                        <button className="btn-trash">
                                          <Trash size={30} />
                                        </button>
                                      </div>
                                      <div className="send-checkbox">
                                        <input
                                          type="checkbox"
                                          id="sendtosuport"
                                        />
                                        <label htmlFor="sendtosuport">
                                          Send to support
                                        </label>
                                      </div>
                                      <div className="reciever">
                                        <label htmlFor="accept-receiver">
                                          Subject{" "}
                                        </label>
                                        <input
                                          type="text"
                                          id="accept-receiver"
                                          placeholder="Assesment due for [Course_name]"
                                        />
                                        <label htmlFor="accept-body">
                                          Body{" "}
                                        </label>
                                        <textarea
                                          name=""
                                          id="accept-body"
                                          rows="6"
                                        ></textarea>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                    <tr>
                      <td>Assessment Submission</td>
                      <td>Student, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll5" />
                            <label for="toggleAll5"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-four"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-four"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Assessment Submission Reminder
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="modal-body">
                                    <label htmlFor="event">Event </label>
                                    <input
                                      type="text"
                                      id="event"
                                      placeholder="Accept terms of service"
                                    />
                                    <label htmlFor="event-receiver">
                                      Receiver{" "}
                                    </label>
                                    <input
                                      type="text"
                                      id="event-receiver"
                                      placeholder="Student"
                                    />
                                    <label htmlFor="event-shedule">
                                      Scheduled Before (in hours ){" "}
                                    </label>
                                    <input
                                      type="number"
                                      id="event-shedule"
                                      placeholder="30"
                                    />
                                    <div className="send-checkbox">
                                      <input
                                        type="checkbox"
                                        id="sendtosuport"
                                      />
                                      <label htmlFor="sendtosuport">
                                        Send to support
                                      </label>
                                    </div>
                                    <div className="reciever">
                                      <label htmlFor="accept-receiver">
                                        Subject{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="accept-receiver"
                                        placeholder="Assesment due for [Course_name]"
                                      />
                                      <label htmlFor="accept-body">Body </label>
                                      <textarea
                                        name=""
                                        id="accept-body"
                                        rows="6"
                                      ></textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                    <tr>
                      <td>Assessment Submission Reminder</td>
                      <td>Student and Teacher</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll1" />
                            <label for="toggleAll1"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-five"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Course Expiry Reminder
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="modal-body">
                                    <label htmlFor="event">Event </label>
                                    <input
                                      type="text"
                                      id="event"
                                      placeholder="Accept terms of service"
                                    />
                                    <label htmlFor="event-receiver">
                                      Receiver{" "}
                                    </label>
                                    <input
                                      type="text"
                                      id="event-receiver"
                                      placeholder="Student"
                                    />
                                    <label htmlFor="event-shedule">
                                      Scheduled Before (in hours ){" "}
                                    </label>
                                    <input
                                      type="number"
                                      id="event-shedule"
                                      placeholder="30"
                                    />
                                    <div className="send-checkbox">
                                      <input
                                        type="checkbox"
                                        id="sendtosuport"
                                      />
                                      <label htmlFor="sendtosuport">
                                        Send to support
                                      </label>
                                    </div>
                                    <div className="reciever">
                                      <label htmlFor="accept-receiver">
                                        Subject{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="accept-receiver"
                                        placeholder="Assesment due for [Course_name]"
                                      />
                                      <label htmlFor="accept-body">Body </label>
                                      <textarea
                                        name=""
                                        id="accept-body"
                                        rows="6"
                                      ></textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                className="tab-pane fade"
                id="pills-profile"
                role="tabpanel"
                aria-labelledby="pills-profile-tab"
              >
                <table className="email-table" cellspacing="0" cellpadding="10">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Receiver</th>
                      <th>Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Accept terms of service</td>
                      <td>Student</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll6" />
                            <label for="toggleAll6"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
                          </button>
                        </div>
                        <div
                          className="modal fade"
                          id="squarePen-five1"
                          tabindex="-1"
                          aria-labelledby="exampleModalLabel"
                          aria-hidden="true"
                        >
                          <div className="modal-notification">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">
                                    Edit Course Expiry Reminder
                                  </h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="notificatio-model">
                                  <div className="modal-body">
                                    <label htmlFor="event">Event </label>
                                    <input
                                      type="text"
                                      id="event"
                                      placeholder="Accept terms of service"
                                    />
                                    <label htmlFor="event-receiver">
                                      Receiver{" "}
                                    </label>
                                    <input
                                      type="text"
                                      id="event-receiver"
                                      placeholder="Student"
                                    />
                                    <label htmlFor="event-shedule">
                                      Scheduled Before (in hours ){" "}
                                    </label>
                                    <input
                                      type="number"
                                      id="event-shedule"
                                      placeholder="30"
                                    />
                                    <div className="send-checkbox">
                                      <input
                                        type="checkbox"
                                        id="sendtosuport"
                                      />
                                      <label htmlFor="sendtosuport">
                                        Send to support
                                      </label>
                                    </div>
                                    <div className="reciever">
                                      <label htmlFor="accept-receiver">
                                        Subject{" "}
                                      </label>
                                      <input
                                        type="text"
                                        id="accept-receiver"
                                        placeholder="Assesment due for [Course_name]"
                                      />
                                      <label htmlFor="accept-body">Body </label>
                                      <textarea
                                        name=""
                                        id="accept-body"
                                        rows="6"
                                      ></textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="footer-modal">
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
                    </tr>
                    <tr>
                      <td>Assessment Evaluation</td>
                      <td>Guest, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll7" />
                            <label for="toggleAll7"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Assessment Needs Evaluation</td>
                      <td>Teacher, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll8" />
                            <label for="toggleAll8"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Assessment Submission</td>
                      <td>Student, Support</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll9" />
                            <label for="toggleAll9"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Assessment Submission Reminder</td>
                      <td>Student and Teacher</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll10" />
                            <label for="toggleAll10"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Class Cancellation</td>
                      <td>Student</td>
                      <td>
                        <div className="swich-button">
                          <div className="switch">
                            <input type="checkbox" id="toggleAll11" />
                            <label for="toggleAll11"></label>
                          </div>
                          <button
                            type="button"
                            className="button-toggle"
                            data-bs-toggle="modal"
                            data-bs-target="#squarePen-five1"
                          >
                            <SquarePen />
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
    </div>
  );
}

export default Notificatio;
