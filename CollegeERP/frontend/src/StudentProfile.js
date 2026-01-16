import React, { useState, useEffect } from 'react';
import { useNavigate} from 'react-router-dom';
import axios from 'axios';

export default function StudentProfile() {
  const [studentData, setStudentData] = useState({});
  const nav = useNavigate();

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifystudent')
      .then((res) => {
        if (res.data.Status === 'Success') {
          setStudentData(res.data.Data);
        } else {
          console.log('Failed to fetch student data');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        console.log('Error during API call');
      });
  }, []);

  function student() {
    nav('/student');
  }

  function handleLogout() {
    axios.get('http://localhost:8081/logout')
      .then(() => {
        nav('/LoggedOut');
      })
      .catch(err => console.log(err));
  }

  function grievance() {
    nav(`/student/grievance/${studentData.id}`);
  }

  
  return (
<>
<meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
      />
      <link rel="stylesheet" href="styles.css" />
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
          <div className="nav-option option2" onClick={student}>
            <img
              src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
              className="nav-img"
              alt="dashboard"
            />
            <h3> Dashboard</h3>
          </div>
          <div className="nav-option option1" >
            <img
              src="https://cdn-icons-png.flaticon.com/512/285/285693.png"
              className="nav-img"
              alt="dashboard"
              style={{filter: 'invert(100%)',}}
            />
            <h3> Profile</h3>
          </div>
          <div className="nav-option option4" onClick={grievance}>
            <img
              src="https://icons.veryicon.com/png/o/healthcate-medical/medical-system/complaint-2.png"
              className="nav-img"
              alt="institution"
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
    <div className="boxprof">
      <div className="text">
        <h2>Name: {studentData.name}</h2>
        <h2>Department: {studentData.department}</h2>
        <h2>Semester: {studentData.semester}</h2>
        <h2>Student ID: {studentData.studentId}</h2>
        <h2>Email: {studentData.email}</h2>
        <h2>Contact: {studentData.emergency}</h2>
      </div>
    </div>
    </div>
  </div>
</>
  );
}

