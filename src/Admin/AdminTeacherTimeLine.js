import React from "react";
import { Search } from "lucide-react";

function AdminTeacherTimeLine() {
  return (
    <>
      <div className="teacher-timeline">
        <div className="teacher-timeline-search">
          <Search />
        </div>
        <input type="text" placeholder="Search on title..." name="" id="" />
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
      <div className="teacher-timeline-main">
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
      <div className="teacher-timeline-main">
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
      <div className="teacher-timeline-main">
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

export default AdminTeacherTimeLine;
