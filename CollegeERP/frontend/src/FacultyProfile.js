import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Faculty() {
  const [facultyData, setFacultyData] = useState('');
  const nav = useNavigate();
  let res1;

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyfaculty')
      .then((res) => {
        if (res.data.Status === 'Success') {
            // eslint-disable-next-line react-hooks/exhaustive-deps
            res1=res;
            getData();
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err'); // Handle any error during API call
      });
  }, [nav]);


  function getData(){
  axios
  .get('http://localhost:8081/faculty/' + res1.data.Data.id) // Assuming the API endpoint to fetch faculty by ID is 'http://localhost:8081/faculty/:id'
  .then((response) => {
    if (response.data.Status === 'Success') {
        console.log(response)
      setFacultyData(response.data.Result[0]);
    } else {
        console.log("res:"+response)
    }
  })
  .catch((error) => {
    console.error('Error:', error);
    // Handle any error during API call to fetch faculty data
    setFacultyData('Unknown');
  });};

  function handleLogout() {
    axios.get('http://localhost:8081/logout')
    .then(res => {
      nav('/LoggedOut')
    }).catch( err => console.log(err))
  }

  function student(){
    nav('/faculty/student')
  }
  function faculty(){
    nav('/faculty')
  }

  function attendance(){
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
          <div className="nav-option option2" onClick={faculty}>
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
          <div className="nav-option option3" onClick={student}>
            <img
              src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
              className=" nav-img"
              alt=""
            />            
            <h3>Student</h3>
          </div>


          <div className="nav-option option4" onClick={attendance}>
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
    <div className="boxprof">
      <div className="text">
        <h2>Name: {facultyData.name}</h2>
        <h2>Academic Rank: {facultyData.academicRank}</h2>
        <h2>Department: {facultyData.department}</h2>
        <h2>Employee ID: {facultyData.employeeId}</h2>
        <h2>Email: {facultyData.email}</h2>
      </div>
    </div>
    </div>
  </div>
</>
  );
}

