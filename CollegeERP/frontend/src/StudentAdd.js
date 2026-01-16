import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function StudentDetailsForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [departmentCounts, setDepartmentCounts] = useState([]);
  const [name, setName] = useState('');
  const [semester, setSemester] = useState('');
  const [DOB, setDOB] = useState('');
  const [department, setDepartment] = useState('');
  const [studentId, setStudentId] = useState('');
  const [emergency, setEmergency] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Fetch department counts on component mount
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

  // Generate student ID based on the department and count
  useEffect(() => {
    if (department) {
      const generateStudentId = (dept) => {
        const currentYear = new Date().getFullYear();
        const departmentCode = dept.slice(0, 3).toUpperCase();
        const count = departmentCounts.find((item) => item.department === dept)?.count || 0;
        const paddedCount = (count + 1).toString().padStart(3, '0');
        return `${currentYear}${departmentCode}${paddedCount}`;
      };

      const studId = generateStudentId(department); // Pass department to the function
      setStudentId(studId);
      setEmail(`${studId}@wdu.edu.in`);
      setPassword(`${studId}@123`);
    }
  }, [departmentCounts, department]);

  const handleNameChange = (e) => {
    const inputName = e.target.value;
    const onlyLetters = /^[a-zA-Z\s]*$/;
  
    if (!onlyLetters.test(inputName)) {
      alert("Please enter only letters for the name.");
    } else {
      setName(inputName);
    }
  };

  const handleDOBChange = (e) => {
    const selectedDate = new Date(e.target.value);
    const currentDate = new Date();
  
    if (selectedDate > currentDate) {
      alert("Please select a valid old date.");
    } else {
      setDOB(e.target.value);
    }
  };

  const handleSemChange = (e) => {
    setSemester(e.target.value);
  };

  const handleEmergencyChange = (e) => {
    setEmergency(e.target.value);
  };

  const handleDeptChange = (e) => {
    setDepartment(e.target.value);
  };



  
  const handleSubmit = (e) => {
    e.preventDefault();

    // Make the Axios POST request to add faculty details to the database
    axios.post('http://localhost:8081/addStudent', {
      name: name,
      studentId: studentId,
      DOB: DOB,
      department: department,
      semester: semester,
      email: email,
      password: password,
      emergency: emergency,
      
    })
      .then((response) => {
        // Handle the response data if needed
        console.log(response.data);
        alert('Student Added successfully!');
        // Navigate back to the faculty list page
        navigate('/admin/student');
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

  // Event handler for going back
  const goBack = () => {
    navigate('/admin/student');
  };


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
        <h2>Add Student Details</h2>
        <table>
          <tbody>
            <tr>
              <td>Name:</td>
              <td>
                <input type="text" value={name} onChange={handleNameChange} required />
              </td>
            </tr>
            <tr>
              <td>DOB:</td>
              <td>
                <input type="date" value={DOB} onChange={handleDOBChange} required />
              </td>
            </tr>
            <tr>
              <td>Department:</td>
              <td>
                <select value={department} onChange={handleDeptChange} required>
                  <option value="">Select Department</option>
                  <option value="MSc">MSc</option>
                  <option value="MCA">MCA</option>
                  <option value="MCom">MCom</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Semester:</td>
              <td>
                <select value={semester} onChange={handleSemChange} required>
                  <option value="">Select Semester</option>
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                  <option value="3">Semester 3</option>
                  <option value="4">Semester 4</option>
                  <option value="5">Semester 5</option>
                  <option value="6">Semester 6</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Student ID:</td>
              <td>
                <input type="text" value={studentId} readOnly />
              </td>
            </tr>
            <tr>
              <td>Contact No:</td>
              <td>
                <input type="tel" value={emergency} onChange={handleEmergencyChange} required />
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

