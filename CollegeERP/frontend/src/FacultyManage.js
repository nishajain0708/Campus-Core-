import React, {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CollegeManagementSystemAdminDashboard() {

        const [facultyList, setFacultyList] = useState([]);
        const nav = useNavigate();
      
        useEffect(() => {
          axios.defaults.withCredentials = true;
          axios
            .get('http://localhost:8081/verifyadmin ')
            .then((res) => {
              if (res.data.Status === 'Success') {
                fetchFacultyData();
              } else {
                nav('/err');
              }
            })
            .catch((error) => {
              console.error('Error:', error);
              nav('/err'); // Handle any error during API call
            });
        }, [nav]);
      
        const fetchFacultyData = () => {
          fetch('http://localhost:8081/faculty')
            .then((response) => response.json())
            .then((data) => {
              console.log("Fetched faculty data:", data);
              setFacultyList(data);
            })
            .catch((error) => {
              console.error('Error:', error);
            });
        };
      
        function facultyAdd() {
          nav('/admin/faculty/add');
        }
      
        function facultyEdit(id) {
          nav(`/admin/faculty/edit/${id}`);
        }
      
        function dashboard() {
          nav(`/admin`);
        }
        function student() {
          nav(`/admin/student`);
        }
        function grievances(){
          nav('/grievances')
        }
      
        function facultyDelete(id) {
          if (window.confirm('Are you sure you want to delete this faculty?')) {
            // Make the HTTP DELETE request to delete the faculty
            axios
            .delete(`http://localhost:8081/facultyDelete/${id}`)
            .then((response) => {
              console.log(response.data);
              alert(response.data.message);
              window.location.reload();
            })
            .catch((error) => {
              console.error(error);
              alert('Failed to delete faculty. Please try again later.');
            });
          }
        }
    function faculty(){
        nav(`/admin/faculty`);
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
            <h3> Dashboard</h3>
          </div>
          <div onClick={faculty} className="option1 nav-option">
            <img
              src="https://icon-library.com/images/group-icon-png/group-icon-png-9.jpg"
              className="nav-img"
              alt="articles"
              style={{filter: 'invert(100%)',}}
            />
            <h3 >Faculty</h3>
          </div>
          <div className="nav-option option3" onClick={student}>
            <img
              src="https://www.transparentpng.com/thumb/user/black-username-png-icon-free--4jlZLb.png"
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
    <button className="qbtn" onClick={facultyAdd}>
            Add
          </button>
          <div className="logosec">
            <div className="logo">Faculty Details</div>
          </div>
          <table className="faculty-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Academic Rank</th>
            <th>Department</th>
            <th>Employee ID</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {facultyList.map((faculty) => (
            <tr key={faculty.id}>
              <td>{faculty.name}</td>
              <td>{faculty.academicRank}</td>
              <td>{faculty.department}</td>
              <td>{faculty.employeeId}</td>
              <td>{faculty.email}</td>
              <td>
                <button className='edbtn' onClick={() => facultyEdit(faculty.id)}>Edit</button>
                <button className='delbtn' onClick={() => facultyDelete(faculty.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</>

  );
}
