import React from "react";
import { Search } from "lucide-react";

function ParentTimeLine() {
  return (
    <>
      <div className="row">
        <div className="col-10">
          <div className="teacher-timeline">
            <div className="teacher-timeline-search">
              <Search />
            </div>
            <input type="text" placeholder="Search on title..." name="" id="" />
          </div>
        </div>
        <div className="col-2">
          <div className="store-btn-flex parent-time-flex">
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
      <div className="teacher-timeline-date">
        <input type="date" name="" id="" />
        <input type="date" name="" id="" />
      </div>
      <div className="teacher-timeline-event">
        <select name="event" id="event">
          <option value="volvo">Event : All</option>
          <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option>
        </select>
      </div>
      <div className="teacher-timeline-main parent-timeline-main">
        <div className="teacher-timeline-card">
          <h4>Smriti Pathak For Course Kathak By Smriti Pathak</h4>
          <h5>
            <span>2025-02-02 21:19:20</span>     
            <span>smriti0630@gmail.com</span>
          </h5>
        </div>
        <div>
          <button className="create-batch">Create Batch</button>
        </div>
      </div>
      <div className="teacher-timeline-main parent-timeline-main">
        <div className="teacher-timeline-card">
          <h4>
            Smriti Pathak is assigned to instructor Shubhangee Singh by Smriti
            Pathak
          </h4>
          <h5>
            <span>2025-02-02 21:19:20</span>     
            <span>smriti0630@gmail.com</span>
          </h5>
        </div>
        <div>
          <button className="create-batch sing-up-btn ">Sign up</button>
        </div>
      </div>
      <div className="teacher-timeline-main parent-timeline-main">
        <div className="teacher-timeline-card">
          <h4>Smriti Pathak has accepted Terms Of Service</h4>
          <h5>
            <span>2025-02-02 21:19:20</span>     
            <span>smriti0630@gmail.com</span>
          </h5>
        </div>
        <div>
          <button className="create-batch sing-up-btn ">Login</button>
        </div>
      </div>
    </>
  );
}

export default ParentTimeLine;
