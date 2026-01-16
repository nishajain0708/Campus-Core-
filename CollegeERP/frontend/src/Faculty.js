import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Faculty() {
  const [facultyDept, setFacultyDept] = useState('');
  const nav = useNavigate();
  const [departmentCounts, setDepartmentCounts] = useState([]);
  const count = departmentCounts.find((item) => item.department === facultyDept)?.count
  

  useEffect(() => {
    fetchDepartmentCounts();
  }, []);

  // Fetch department counts using axios
  const fetchDepartmentCounts = async () => {
    try {
      const response = await axios.get(' http://localhost:8081/get_department_counts'); // Used axios.get instead of fetch
      setDepartmentCounts(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Handle error if needed
    }
  };

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyfaculty')
      .then((res) => {
        if (res.data.Status === 'Success') {
          axios
            .get('http://localhost:8081/faculty/' + res.data.Data.id) 
            .then((response) => {
              if (response.data.Status === 'Success') {
                const facultyData = response.data.Result[0];
                setFacultyDept(facultyData.department);
              } else {
                setFacultyDept('Unknown');
              }
            })
            .catch((error) => {
              console.error('Error:', error);
              // Handle any error during API call to fetch faculty data
              setFacultyDept('Unknown');
            });
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err'); // Handle any error during API call
      });
  }, [nav]);



  function handleLogout() {
    axios.get('http://localhost:8081/logout')
    .then(res => {
      nav('/LoggedOut')
    }).catch( err => console.log(err))
  }

  function student(){
    nav('/faculty/student')
  }

  function profile(){
    nav('/faculty/profile')
  }

  function proxy(){
    nav('/faculty/student/attendance')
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
          <div className="nav-option option2" onClick={profile}>
          <img
              src="https://cdn-icons-png.flaticon.com/512/285/285693.png"
              className="nav-img"
              alt="dashboard"
            />
            <h3> Profile</h3>
          </div>
          <div className="nav-option option3" onClick={student}>
            <img
              src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
              className=" nav-img"
              alt=""
            />

            <h3>Student</h3>
          </div>
          <div className="nav-option option4" onClick={proxy}>
            <img
              src="https://icons.veryicon.com/png/o/healthcate-medical/medical-system/complaint-2.png"
              className="nav-img"
              alt="institution"
            />
            <h3>Attendance</h3>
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
      <div className="box box3">
            <div className="text">
              <h2 className="topic-heading">{facultyDept}</h2>
              <h2 className="topic">Faculty Department</h2>
            </div>
          </div>
        <div className="box box2">
          <div className="text">
            <h2 className="topic-heading">{count}{facultyDept}</h2>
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

