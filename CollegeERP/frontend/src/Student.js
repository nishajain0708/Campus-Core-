import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Student() {
  const nav = useNavigate();
  const [studentData, setStudentData] = useState(null);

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

  function handleLogout() {
    axios.get('http://localhost:8081/logout')
      .then(() => {
        nav('/LoggedOut');
      })
      .catch(err => {
        console.log(err);
        console.log('Error during logout');
      });
  }

  function profile() {
    nav('/student/profile');
  }

  function grievance() {
    nav(`/student/grievance/${studentData.id}`);
  }

  return (
    <div className='bgcol'>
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
              <div className="nav-option option1">
                <img
                  src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
                  className="nav-img"
                  alt="dashboard"
                  style={{ filter: 'invert(100%)' }}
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
          <div className="box-container">
            <div className="box box3">
              {/* Box content */}
              <div className="text">
              <h2 className="topic-heading">{studentData ? studentData.studentId : 'Loading...'}</h2>
                <h2 className="topic">Student Department</h2>
              </div>
            </div>
            <div className="boxnf box2">
              {/* Box content */}
              <div className="text">
              <div className="non-functional-content">
                <div className="quote">
                  {/* Inspirational Quote */}
                  <blockquote>
                    "Success is not final, failure is not fatal: It is the courage to continue that counts."
                  </blockquote>
                  <p className="author">- Winston Churchill</p>
                </div>
                <div className="weather">
                  {/* Weather Update */}
                  <p>Today's Weather: Sunny, 28°C</p>
                </div>
                <div className="tip">
                  {/* Study Tip */}
                  <p>TIP: Take short breaks every hour to stay focused and refreshed.</p>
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
