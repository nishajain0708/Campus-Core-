import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function Student() {
  const nav = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState({
    studentId: "",
  });
  const [studentData, setStudentData] = useState(null);

  const fetchStudentData = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/student/${id}`);
      setData((prevData) => ({
        ...prevData,
        studentId: response.data.studentId,
      }));
      setStudentData(response.data);
    } catch (error) {
      console.error("Error fetching student data:", error);
      setStudentData(null);
      nav("/err");
    }
  };

  useEffect(() => {
    axios.defaults.withCredentials = true;
    fetchStudentData();
  }, );

  function handleLogout() {
    axios
      .get("http://localhost:8081/logout")
      .then(() => {
        nav("/LoggedOut");
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function profile() {
    nav("/student/profile");
  }

  function student() {
    nav("/student");
  }

  const [grievanceType, setGrievanceType] = useState("");
  const [description, setDescription] = useState("");

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(data.studentId);
      const grievanceData = {
        studentId: data.studentId,
        grievanceType,
        description,
      };
      axios.post("http://localhost:8081/reportGrievance", grievanceData);
      alert("Grievance reported successfully!");
      console.log(data.studentId);
      setGrievanceType("");
      setDescription("");
    } catch (error) {
      alert("Failed to report grievance. Please try again.");
    }
  };

  return (
<>

<div className="grieve">
      <header>
        <div className="logosec">
          <div className="logo">Campus Core</div>
        </div>
        <div className="message">
          <div className="circle" />
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183322/8.png"
            className="icn"
            alt=""
          />
          <div className="dp">
            <img
              src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180014/profile-removebg-preview.png"
              className="dpicn"
              alt="dp"
            />
          </div>
        </div>
      </header>
      <div className="main-container">
        <div className="navcontainer">
          <nav className="nav">
            <div className="nav-upper-options">
              {/* Navigation options */}
              <div className="nav-option option2" onClick={student}>
                <img
                  src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
                  className="nav-img"
                  alt="dashboard"
                />
                <h3> Dashboard</h3>
              </div>
              <div className="nav-option option2" onClick={profile}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/285/285693.png"
                  className="nav-img"
                  alt="dashboard"
                />
                <h3> Profile</h3>
              </div>
              <div className="nav-option option1">
                <img
                  src="https://icons.veryicon.com/png/o/healthcate-medical/medical-system/complaint-2.png"
                  className="nav-img"
                  alt="institution"
                  style={{ filter: 'invert(100%)' }}
                />
                <h3>Grievance</h3>
              </div>
              <div className="nav-option logout" onClick={handleLogout}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/63/63769.png"
                  className="nav-img"
                  alt="logout"
                />
                <h3>Logout</h3>
              </div>
            </div>
          </nav>
        </div>
        <div className="main">
        <div className="complaint-box">
  <h2>Report Grievance</h2>
  <p>Student ID: {studentData?.studentId}</p>
  <form className="complaint-form" onSubmit={handleReportSubmit}>
  <div className="form-group">
  <label htmlFor="grievanceType">Grievance Type:</label>
  <select
    id="grievanceType"
    value={grievanceType}
    onChange={(e) => setGrievanceType(e.target.value)}
    required
  >
    <option value="">Select a Grievance Type</option>
    <option value="Academic Issues">Academic Issues</option>
    <option value="Faculty-related Concerns">Faculty-related Concerns</option>
    <option value="Infrastructure and Facilities">Infrastructure and Facilities</option>
    <option value="Financial Matters">Financial Matters</option>
    <option value="Harassment and Discrimination">Harassment and Discrimination</option>
    <option value="Health and Well-being">Health and Well-being</option>
    <option value="Extracurricular Activities">Extracurricular Activities</option>
    <option value="Administrative Matters">Administrative Matters</option>
    <option value="Technology and IT Services">Technology and IT Services</option>
    <option value="Transportation and Commuting">Transportation and Commuting</option>
  </select>
</div>

    <div className="form-group">
      <label htmlFor="description">Description:</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required style={{ resize: 'none' }}
      />
    </div>
    <button type="submit">Submit</button>
  </form>
</div>

        </div>
      </div>
    </div>
</>
  );
}
