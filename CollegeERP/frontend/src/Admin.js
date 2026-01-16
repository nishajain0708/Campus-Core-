import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const [totalRows, setTotalRows] = useState(0);
  const [studRows, setStudRows] = useState(0);
  const nav = useNavigate();

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyadmin ')
      .then((res) => {
        if (res.data.Status === 'Success') {
          fetchTotalRows();
          fetchStudRows();
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err'); // Handle any error during API call
      });
  }, [nav]);

  const fetchTotalRows = () => {
    axios
      .get('http://localhost:8081/facultyTableRow')
      .then((response) => {
        setTotalRows(response.data.totalRows);
        console.log(response.data.totalRows);
      })
      .catch((error) => {
        console.error('Error:', error);
        // Handle any error during API call
      });
  };

  const fetchStudRows = () => {
    axios
      .get('http://localhost:8081/studentTableRow')
      .then((response) => {
        setStudRows(response.data.totalRows);
        console.log(response.data.totalRows);
      })
      .catch((error) => {
        console.error('Error:', error);
        // Handle any error during API call
      });
  };


  function faculty() {
    nav(`/admin/faculty`);
  }

  function student() {
    nav(`/admin/student`);
  }

  function grievances() {
    nav(`/grievances`);
  }

  function handleLogout() {
    axios.get('http://localhost:8081/logout')
    .then(res => {
      nav('/LoggedOut')
    }).catch( err => console.log(err))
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
          <div className="nav-option option1">
            <img
              src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
              className="nav-img"
              alt="dashboard"
              style={{filter: 'invert(100%)',}}
            />
            <h3> Dashboard</h3>
          </div>
          <div onClick={faculty} className="option2 nav-option">
            <img
              src="https://icon-library.com/images/group-icon-png/group-icon-png-9.jpg"
              className="nav-img"
              alt="articles"
            />
            <h3 >Faculty</h3>
          </div>
          <div className="nav-option option3" onClick={student}>
            <img
              src="https://cdn-icons-png.flaticon.com/128/4121/4121044.png"
              className=" nav-img"
              alt=""
            />
            <h3>Student</h3>
          </div>
          <div className="nav-option option4" onClick={grievances}>
            <img
              src="https://icons.veryicon.com/png/o/healthcate-medical/medical-system/complaint-2.png"
              className="nav-img"
              alt="institution"
            />
            <h3>Grievances</h3>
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
      <div className="box-container">
        <div className="box box1">
          <div className="text">
            <h2 className="topic-heading">{totalRows}</h2>
            <h2 className="topic">Teachers</h2>
          </div>
          <img
            src="https://icon-library.com/images/group-icon-png/group-icon-png-9.jpg"
            alt="teachercount"
          />
        </div>
        <div className="box box2">
          <div className="text">
            <h2 className="topic-heading">{studRows}</h2>
            <h2 className="topic">Students</h2>
          </div>
          <img
            src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
            alt="studentcount"
          />
        </div>
      </div>
    </div>
  </div>
</>

  );
}

