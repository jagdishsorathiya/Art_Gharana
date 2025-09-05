import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
// import Footer from "./Footer";
import Piano from "../Image/cources/piano.png";
import Violin from "../Image/cources/violin.png";
import Guitar from "../Image/cources/guitar.png";
import Bharatnatyam from "../Image/cources/bharatnatyam.png";
import ProfileAccordion from "../Admin/ProfileAccordion";

function MyCourses() {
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
        <div className="container-fluid py-40 ">
          <div className="row">
            <div className="col-12">
              <div className="my-course-acordion">
                <ProfileAccordion />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyCourses;
