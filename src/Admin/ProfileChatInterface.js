import React from "react";
import profile from "../Image/profile.png";
import GoogleDocs from "../Image/GoogleDocs.svg";
import {
  ArrowDownToLine,
  Paperclip,
  Smile,
  Send,
  Images,
  FileText,
  AudioLines,
  ArrowDown,
} from "lucide-react";
import { Link } from "react-router-dom";

function ProfileChatInterface() {
  return (
    <>
      <div className="chat-interface-border">
        <div className="chat-interface-header">
          <div className="chat-student">
            <select name="student" id="student">
              <option value="volvo">Teacher </option>
              <option value="saab">Teacher </option>
              <option value="mercedes">Teacher </option>
            </select>
          </div>
          <div className="chat-student">
            <ul className="nav nav-pills " id="pills-tab" role="tablist">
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
            <div className="chat-interface-container">
              <div className="chat-flex">
                <div className="chat-interface">
                  <img src={profile} alt="" />
                </div>
                <div className="chat-interface">
                  <h5>
                    <span>Eva Scott,</span> <span>11:24</span>
                  </h5>
                  <p>
                    Recently i saw properties In a great location that o did not
                    pay attention to before
                  </p>
                </div>
              </div>
              <div className="chat-flex">
                <div className="chat-interface chat-img-user"></div>
                <div className="chat-interface ">
                  <h5>
                    <span>Eva Scott,</span> <span>11:24</span>
                  </h5>
                  <p>
                    Recently i saw properties In a great location that o did not
                    pay attention to before
                  </p>
                </div>
              </div>
              <div className="chat-today">
                <h6>Today</h6>
              </div>
              <div className="chat-end">
                <div className=" chat-row-recieve">
                  <div className="chat-interface chat-p-color">
                    <h5>
                      <span>Eva Scott,</span> <span>11:24</span>
                    </h5>
                    <p>
                      Recently i saw properties In a great location that o did
                      not pay attention to before
                    </p>
                  </div>
                </div>
              </div>
              <div className="chat-flex">
                <div className="chat-interface">
                  <img src={profile} alt="" />
                </div>
                <div className="chat-interface">
                  <h5>
                    <span>Eva Scott,</span> <span>11:24</span>
                  </h5>
                  <p>
                    Recently i saw properties In a great location that o did not
                    pay attention to before
                  </p>
                </div>
              </div>
              <div className="chat-flex">
                <div className="chat-interface chat-img-user"></div>
                <div className="chat-interface ">
                  <h5>
                    <span>Eva Scott,</span> <span>11:24</span>
                  </h5>
                  <p className="chat-flex-img">
                    <h5>
                      <img src={GoogleDocs} alt="" /> Example Template .xlsx
                    </h5>
                    <button className="btn">
                      <ArrowDownToLine />
                    </button>
                  </p>
                </div>
              </div>
              <div className="chat-end chat-typing">
                <div>
                  <button className="btn-down-chat">
                    <ArrowDown />
                    <h4>2</h4>
                  </button>
                </div>
              </div>

              <div className="chat-flex-position">
                <div className="chat-flex chat-typing">
                  <div className="chat-interface">
                    <img src={profile} alt="" />
                  </div>
                  <div className="chat-interface">
                    <h5>Robert is typing ........</h5>
                  </div>
                </div>
                <div className="chat-end chat-width">
                  <input
                    type="text"
                    placeholder="Write Your Message "
                    name=""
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
                            to={"/Admin/ProfileUploadFile"}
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
                      <ArrowDownToLine /> Download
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
  );
}

export default ProfileChatInterface;
