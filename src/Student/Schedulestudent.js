import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { ToggleLeft, SquarePen, Trash } from "lucide-react";
import { Link } from "react-router-dom";
import Calendar from "../Admin/Calendar";

function Schedulestudent() {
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
          <div className="py-20 schedule-main">
            <div className="schedule-header">
              <h4>
                Schedule : <span>Mon </span>, <span>06 Jan 2025</span>,
                <span>04:45 AM - 05:45 AM</span>
              </h4>
            </div>
            <Calendar />

            <div className="cancel-save">
              <Link className="btn btn-cancel">Cancel</Link>
              <Link className="btn btn-save">Save</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Schedulestudent;
