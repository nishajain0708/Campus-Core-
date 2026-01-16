import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function StudentEdit() {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({
    name: '',
    DOB: '',
    department: '',
    semester: '',
    studentId: '',
    email: '',
    password: '',
    emergency: '',
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:8081/student/${id}`)
      .then((res) => {
        console.log(res);
        const studentData = res.data;
        setData(prevData => ({
          ...prevData,
          name: studentData.name,
          academicRank: studentData.academicRank,
          department: studentData.department,
          studentId: studentData.studentId,
          email: studentData.email,
          password: studentData.password,
          DOB: studentData.DOB ? convertToLocalDate(studentData.DOB) : '',
          semester: studentData.semester,
          emergency: studentData.emergency,
        }));
      })
      .catch(err => console.log(err));
  }, [id]);
  

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .put(`http://localhost:8081/studentUpdate/${id}`, data)
      .then((res) => {
        console.log(res);
        alert('Student details updated successfully!');
        navigate('/faculty/student');
      })
      .catch((err) => {
        console.log(err);
        alert('Failed to update student details. Please try again later.');
      });
  };

  function goBack() {
    navigate('/faculty/student');
  }

  const convertToLocalDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
      />

      <div className="background-image">
        <button onClick={goBack}>Back</button>
        <form className="form-container">
          <h1>Edit Student Details</h1>
          <table>
            <tbody>
              <tr>
                <td>Name:</td>
                <td>
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                  />
                </td>
              </tr>
              <tr>
                <td>Department:</td>
                <td>
                  <select
                    value={data.department}
                    onChange={(e) => setData({ ...data, department: e.target.value })}
                  >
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
                  <select
                    value={data.semester}
                    onChange={(e) => setData({ ...data, semester: e.target.value })}
                  >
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
                  <input
                    type="text"
                    value={data.studentId}
                    onChange={(e) => setData({ ...data, studentId: e.target.value })}
                    readOnly
                  />
                </td>
              </tr>
              <tr>
                <td>Email ID:</td>
                <td>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                    readOnly
                  />
                </td>
              </tr>
              <tr>
                <td>Date of Birth:</td>
                <td>
                    <input
                    type="date"
                    value={data.DOB}
                    onChange={(e) => setData({ ...data, DOB: e.target.value })}
                    />
                </td>
            </tr>
              <tr>
                <td>Password:</td>
                <td className="tbpass">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={data.password}
                    onChange={(e) => setData({ ...data, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="eye-btn absolute top-2 right-2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <button className="qbtn" onClick={handleSubmit}>
            Save Changes
          </button>
        </form>
      </div>
    </>
  );
}
