import "./tushar.css";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Scrolltotop from "./Scrolltotop";

// {/* Zone Admin  */}
import ZoneAdminDashboard from "./Admin/Dashboard";
import AddNewStudent from "./Admin/AddNewStudent";
import AddNewTeacher from "./Admin/AddNewTeacher";
import Profile from "./Admin/Profile";
import InstructorAvailability from "./Admin/InstructorAvailability";
import ManageCourse from "./Admin/ManageCourse";
import CreateCourse from "./Admin/CreateCourse";
import AllCourse from "./Admin/AllCourse";
import CourseOverview from "./Admin/CourseOverview";
import NewStaff from "./Admin/NewStaff";
import TeacherProfiles from "./Admin/TeacherProfiles";
import Notificatio from "./Admin/Notificatio";

import AddGroup from "./Admin/AddGroup";
import Classes from "./Admin/Classes";
import UploadFile from "./Admin/UploadFile";
import ParentProfile from "./Admin/ParentProfile";
import ParentUploadFile from "./Admin/ParentUploadFile";
import AddClass from "./Admin/AddClass";
import ProfileUploadFile from "./Admin/ProfileUploadFile";
import StaffProfile from "./Admin/StaffProfile";
import MyCourses from "./Teacher/MyCourses";
import Schedulestudent from "./Student/Schedulestudent";
import TeacherCourse from "./Teacher/TeacherCourse";
import TeacherCourseOverview from "./Teacher/TeacherCourseOverview";
import TeacherClasses from "./Teacher/TeacherClasses";
import TeacherInstructor from "./Teacher/TeacherInstructor";
import TeacherStudent from "./Teacher/TeacherStudent";
import ProfileTeacher from "./Teacher/ProfileTeacher";
import TeacherUploadFile from "./Teacher/TeacherUploadFile";
import StudentCourse from "./Student/StudentCourse";
import StudentProfile from "./Student/StudentProfile";
import StudentCourseOverview from "./Student/StudentCourseOverview";
import StudentClasses from "./Student/StudentClasses";
import StudentUploadFile from "./Student/StudentUploadFile";
import DemoBook from "./Student/DemoBook";
import AdminSchedule from "./Admin/AdminSchedule";
import StaffDashboard from "./Admin/StaffDashboard";
import StudentDashboard from "./Student/StudentDashboard";
import TeacherDashboard from "./Teacher/TeacherDashboard";

function App() {
  return (
    <div className="App">
      <Router>
        <Scrolltotop />
        <Routes>
          {/* Zone Admin  */}
          <Route path="/" element={<ZoneAdminDashboard />} />
          <Route path="/Admin/AddNewStudent" element={<AddNewStudent />} />
          <Route path="/Admin/AddNewTeacher" element={<AddNewTeacher />} />
          <Route path="/Admin/Profile" element={<Profile />} />
          <Route
            path="/Admin/InstructorAvailability"
            element={<InstructorAvailability />}
          />
          <Route path="/Admin/ManageCourse" element={<ManageCourse />} />
          <Route path="/Admin/CreateCourse" element={<CreateCourse />} />
          <Route path="/Admin/AllCourse" element={<AllCourse />} />
          <Route path="/Admin/CourseOverview" element={<CourseOverview />} />
          <Route path="/Admin/NewStaff" element={<NewStaff />} />
          <Route path="/Admin/Notification" element={<Notificatio />} />

          <Route path="/Admin/AddGroup" element={<AddGroup />} />
          <Route path="/Admin/Classes" element={<Classes />} />
          <Route path="/Admin/UploadFile" element={<UploadFile />} />
          <Route path="/Admin/ParentProfile" element={<ParentProfile />} />
          <Route
            path="/Admin/ParentUploadFile"
            element={<ParentUploadFile />}
          />
          <Route path="/Admin/AddClass" element={<AddClass />} />
          <Route
            path="/Admin/ProfileUploadFile"
            element={<ProfileUploadFile />}
          />
          <Route path="/Admin/StaffProfile" element={<StaffProfile />} />

          <Route
            path="/Teacher/TeacherUploadFile"
            element={<TeacherUploadFile />}
          />
          <Route path="/Admin/AdminSchedule" element={<AdminSchedule />} />
          <Route path="/Admin/StaffDashboard" element={<StaffDashboard />} />

          {/* Student Section  */}
          <Route path="/Student/StudentCourse" element={<StudentCourse />} />
          <Route path="/Student/StudentProfile" element={<StudentProfile />} />
          <Route
            path="/Student/StudentCourseOverview"
            element={<StudentCourseOverview />}
          />
          <Route path="/Student/StudentClasses" element={<StudentClasses />} />
          <Route
            path="/Student/StudentUploadFile"
            element={<StudentUploadFile />}
          />

          <Route
            path="/Student/Schedulestudent"
            element={<Schedulestudent />}
          />
          <Route path="/Student/DemoBook" element={<DemoBook />} />
          <Route
            path="/Student/StudentDashboard"
            element={<StudentDashboard />}
          />
          {/* Teacher Section  */}
          <Route path="/Teacher/MyCourses" element={<MyCourses />} />
          <Route path="/Teacher/TeacherCourse" element={<TeacherCourse />} />
          <Route
            path="/Teacher/TeacherCourseOverview"
            element={<TeacherCourseOverview />}
          />
          <Route path="/Teacher/TeacherClasses" element={<TeacherClasses />} />
          <Route
            path="/Teacher/TeacherInstructor"
            element={<TeacherInstructor />}
          />
          <Route path="/Teacher/TeacherStudent" element={<TeacherStudent />} />
          <Route path="/Admin/TeacherProfiles" element={<TeacherProfiles />} />
          <Route path="/Teacher/TeacherProfile" element={<ProfileTeacher />} />
          <Route
            path="/Teacher/TeacherDashboard"
            element={<TeacherDashboard />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
