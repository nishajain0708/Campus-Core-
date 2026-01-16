/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";



export default function StudentManage() {
  const [studentList, setStudentList] = useState([]);
  const nav = useNavigate();

  const fetchStudentData = () => {
    axios
      .get('http://localhost:8081/verifyfaculty')
      .then((res) => {
        if (res.data.Status === 'Success') {
          const facultyId = res.data.Data.id; // Assuming the faculty ID is part of the response
  
          // Now fetch students with the same department as the faculty
          axios.get(`http://localhost:8081/student/department/${facultyId}`)
            .then((response) => {
              setStudentList(response.data);
            })
            .catch((error) => {
              console.error('Error fetching students:', error);
            });
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err');
      });
  };
  

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyfaculty')
      .then((res) => {
        if (res.data.Status === 'Success') {
          // Call fetchStudentData function when needed
          fetchStudentData();
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err'); // Handle any error during API call
      });
  }, [nav]);



  

  function studentAdd() {
    nav('/faculty/student/add');
  }

  function studentEdit(id) {
    nav(`/faculty/student/edit/${id}`);
  }

  function dashboard() {
    nav(`/faculty`);
  }
  
  function attendance() {
    nav('attendance')
  }
  function studentDelete(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      // Make the HTTP DELETE request to delete the student
      fetch(`http://localhost:8081/student/${id}`, {
        method: 'DELETE',
      })
        .then((response) => response.json())
        .then((data) => {
          // After successful deletion, fetch the updated student list
          fetchStudentData();
          alert('Student deleted successfully!');
        })
        .catch((error) => {
          console.error('Error:', error);
          alert('Failed to delete student. Please try again later.');
        });
    }
  }
  function profile(){
    nav('/faculty/profile');
  }

  function handleLogout() {
    axios.get('http://localhost:8081/logout')
    .then(res => {
      nav('/LoggedOut')
    }).catch( err => console.log(err))
  }

  return (
        <>
          <header>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link
              rel="stylesheet"
              href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
            />
            <link rel="stylesheet" href="styles.css" />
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
                  <div className="nav-option option2" onClick={dashboard}>
                    <img
                      src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
                      className="nav-img"
                      alt="dashboard"
                    />
                    <h3>Dashboard</h3>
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
                      src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
                      className=" nav-img"
                      alt=""
                      style={{filter: 'invert(100%)',}}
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
              <button className="qbtn" onClick={studentAdd}>
                Add
              </button>
              <div className="logosec">
                <div className="logo">Student Details</div>
              </div>
              <table className="faculty-table">
                <thead>
                  <tr >
                    <th>Name</th>
                    <th>Student ID</th>
                    <th>DOB</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Email</th>
                    <th>Contact</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {studentList.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.studentId}</td>
                      <td>{new Date(student.DOB).toLocaleDateString()}</td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.email}</td>
                      <td>{student.emergency}</td>
                      <td>
                        <button className="edbtn" onClick={() => studentEdit(student.id)}>
                          Edit
                        </button>
                        <button className="delbtn" onClick={() => studentDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      );
    };