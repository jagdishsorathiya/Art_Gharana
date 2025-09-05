import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import ProfileImg from "../Image/profile.png";
import {
  Store,
  ArrowDownWideNarrow,
  CirclePlus,
  CircleMinus,
} from "lucide-react";
import ParentTimeLine from "./ParentTimeLine";
import ParentChatInterface from "./ParentChatInterface";
import ProfileAccordion from "./ProfileAccordion";

function StaffProfile() {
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
                  <i className="fa-solid fa-angles-left"></i> Back to Staff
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
                  <div className="">
                    <div className="private-min">
                      <div className="profile-section p-4 mb-0"></div>
                      <div className="student-table-border staff-profile"></div>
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

export default StaffProfile;
