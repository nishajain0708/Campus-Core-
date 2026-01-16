import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function FacultyDetailsForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [academicRank, setAcademicRank] = useState('');
  const [department, setDept] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totalRows, setTotalRows] = useState(0);
  const nav = useNavigate();

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyadmin ')
      .then((res) => {
        if (res.data.Status === 'Success') {
          fetchTotalRows();
        } else {
          nav('/err');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('/err'); // Handle any error during API call
      });
  }, [nav]);

  useEffect(() => {
    // Generate Employee ID, Email ID, and Password when the totalRows and department change
    if (totalRows >= 0 && department) {
      const generateEmployeeId = () => {
        const currentYear = new Date().getFullYear();
        const paddedCount = (totalRows + 1).toString().padStart(3, '0');
        return `${currentYear}FAC${paddedCount}`;
      };

      const empId = generateEmployeeId();
      setEmployeeId(empId);
      setEmail(`${empId}@wdu.edu.in`);
      setPassword(`${empId}@123`);
    }
  }, [totalRows, department]);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleAcademicRankChange = (e) => {
    setAcademicRank(e.target.value);
  };

  const handleDeptChange = (e) => {
    setDept(e.target.value);
  };

  const fetchTotalRows = () => {
    // Make the Axios GET request to fetch the total number of rows in the database
    axios.get('http://localhost:8081/facultyTableRow')
      .then((response) => {
        setTotalRows(response.data.totalRows);
        console.log(response.data.totalRows);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Make the Axios POST request to add faculty details to the database
    axios.post('http://localhost:8081/addFaculty', {
      name: name,
      academicRank: academicRank,
      department: department,
      employeeId: employeeId,
      email: email,
      password: password,
    })
      .then((response) => {
        // Handle the response data if needed
        console.log(response.data);
        alert('Faculty Added successfully!');
        // Navigate back to the faculty list page
        nav('/admin/faculty');
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };
  
  function goBack(){
    nav('/admin/faculty');
  }
  

  return (
    <>
    <meta charSet="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
    />
    <div className='background-image'>
      <form className="form-container"  onSubmit={handleSubmit}>
      <input type='button' onClick={goBack} value="Back"/>
        <h2>Add Faculty Details</h2>
        <table>
          <tbody>
            <tr>
              <td>Name:</td>
              <td>
                <input type="text" value={name} onChange={handleNameChange} required />
              </td>
            </tr>
            <tr>
              <td>Academic Rank:</td>
              <td>
                <select value={academicRank} onChange={handleAcademicRankChange} required>
                  <option value="">Select Rank</option>
                  <option value="Lecturer">Lecturer</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Professor">Professor</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Department:</td>
              <td>
                <select value={department} onChange={handleDeptChange} required>
                  <option value="">Select Department</option>
                  <option value="Msc">MSc</option>
                  <option value="MCA">MCA</option>
                  <option value="Mcon">MCom</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Employee ID:</td>
              <td>
                <input type="text" value={employeeId} readOnly />
              </td>
            </tr>
            <tr>
              <td>Email ID:</td>
              <td>
                <input type="email" value={email} readOnly />
              </td>
            </tr>
            <tr>
              <td>Password:</td>
              <td className='tbpass'>
                <input type={showPassword ? "text" : "password"} value={password} readOnly />
                <button type="button" className="eye-btn absolute top-2 right-2" onClick={() => setShowPassword(!showPassword)}>
                  <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <button className='qbtn'>Create</button>
      </form>
    </div>
    </>
  );
};

