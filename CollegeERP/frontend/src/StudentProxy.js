import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentManage() {
  const [studentList, setStudentList] = useState([]);
  const nav = useNavigate();
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get("http://localhost:8081/verifyfaculty")
      .then((res) => {
        if (res.data.Status === "Success") {
          const facultyId = res.data.Data.id;

          axios
            .get(`http://localhost:8081/student/department/${facultyId}`)
            .then((response) => {
              setStudentList(response.data);
            })
            .catch((error) => {
              console.error("Error fetching students:", error);
            });
        } else {
          nav("/err");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        nav("/err");
      });
  }, [nav]);

  const markAttendance = (studentId, attendanceStatus) => {
    axios
      .post("http://localhost:8081/markAttendance", {
        studentId,
        attendance_date: new Date().toISOString().split("T")[0],
        attendance_status: attendanceStatus,
      })
      .then(() => {
        fetchStudentData();
        alert(`Attendance marked as ${attendanceStatus} for student.`);
        window.location.reload()
      })
      .catch((error) => {
        console.error("Error marking attendance:", error);
        alert("Failed to mark attendance. Please try again later.");
      });
  };

  useEffect(() => {
    fetch('http://localhost:8081/attendance')
      .then((response) => response.json())
      .then((data) => setAttendanceData(data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);


  const fetchStudentData = () => {
    axios
      .get("http://localhost:8081/verifyfaculty")
      .then((res) => {
        if (res.data.Status === "Success") {
          const facultyId = res.data.Data.id; // Assuming the faculty ID is part of the response

          // Now fetch students with the same department as the faculty
          axios
            .get(`http://localhost:8081/student/department/${facultyId}`)
            .then((response) => {
              setStudentList(response.data);
            })
            .catch((error) => {
              console.error("Error fetching students:", error);
            });
        } else {
          nav("/err");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        nav("/err");
      });
  };

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get("http://localhost:8081/verifyfaculty")
      .then((res) => {
        if (res.data.Status === "Success") {
          // Call fetchStudentData function when needed
          fetchStudentData();
        } else {
          nav("/err");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        nav("/err"); // Handle any error during API call
      });
  },);


  function dashboard() {
    nav(`/faculty`);
  }

  function profile() {
    nav("/faculty/profile");
  }

  function student() {
    nav("/faculty/student ")
  }

  function handleLogout() {
    axios
      .get("http://localhost:8081/logout")
      .then((res) => {
        nav("/LoggedOut");
      })
      .catch((err) => console.log(err));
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
              <div className="nav-option option2" onClick={student}>
                <img
                  src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
                  className=" nav-img"
                  alt=""
                />
                <h3>Student</h3>
              </div>
              <div className="nav-option option1">
                <img
                  src="https://icons.veryicon.com/png/o/healthcate-medical/medical-system/complaint-2.png"
                  className="nav-img"
                  alt="institution"
                  style={{filter: 'invert(100%)',}}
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
          <div className="logosec">
            <div className="logo">Student Details</div>
          </div>
          <table className="faculty-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Student ID</th>
          <th>Present</th>
          <th>Absent</th>
          <th>Late</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
  {studentList.map((student) => {
    const studentAttendance = attendanceData.find(
      (attendance) => attendance.studentId === student.studentId
    );

    return (
      <tr key={student.studentId}>
        <td>{student.name}</td>
        <td>{student.studentId}</td>
        <td>{studentAttendance ? studentAttendance.present_count : 0}</td>
        <td>{studentAttendance ? studentAttendance.absent_count : 0}</td>
        <td>{studentAttendance ? studentAttendance.late_count : 0}</td>
        <td>
          <button
            className="edbtn"
            onClick={() => markAttendance(student.studentId, "Present")}
          >
            Present
          </button>
          <button
            className="edbtn"
            onClick={() => markAttendance(student.studentId, "Absent")}
          >
            Absent
          </button>
          <button
            className="edbtn"
            onClick={() => markAttendance(student.studentId, "Late")}
          >
            Late
          </button>
        </td>
      </tr>
    );
  })}
</tbody>
    </table>
    <p>{attendanceData.studentId }</p>
        </div>
      </div>
    </>
  );
};
