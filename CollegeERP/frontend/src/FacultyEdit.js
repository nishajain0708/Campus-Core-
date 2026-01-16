import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function FacultyEdit() {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({
    name: '',
    academicRank: '',
    department: '',
    employeeId: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:8081/faculty/${id}`)
      .then((res) => {
        console.log(res);
        const facultyData = res.data.Result[0];
        setData(prevData => ({
          ...prevData,
          name: facultyData.name,
          academicRank: facultyData.academicRank,
          department: facultyData.department,
          employeeId: facultyData.employeeId,
          email: facultyData.email,
          password: facultyData.password,
        }));
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Send the updated faculty details to the backend API
    axios.put(`http://localhost:8081/facultyUpdate/${id}`, data)
      .then((res) => {
        console.log(res);
        alert('Faculty details updated successfully!');
        // Navigate back to the faculty list page
        navigate('/admin/faculty');
      })
      .catch(err => {
        console.log(err);
        alert('Failed to update faculty details. Please try again later.');
      });
  };
    
  function goBack() {
    navigate('/admin/faculty');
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
      
      <button onClick={goBack}>Back</button>
        <form className="form-container">
          <h1>Edit Faculty Details</h1>
          <table>
          <tr>
            <td>Name:</td>
            <td>
              <input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} />
            </td>
          </tr>
          <tr>
            <td>Academic Rank:</td>
            <td>
              <select value={data.academicRank} onChange={e => setData({...data, academicRank: e.target.value})}>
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
              <select value={data.department} onChange={e => setData({...data, department: e.target.value})}>
                <option value="">Select Department</option>
                <option value="MSc">MSc</option>
                <option value="MCA">MCA</option>
                <option value="MCom">MCom</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Employee ID:</td>
            <td>
              <input type="text" value={data.employeeId} onChange={e => setData({...data, employeeId: e.target.value})} readOnly/>
            </td>
          </tr>
          <tr>
            <td>Email ID:</td>
            <td>
              <input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} readOnly/>
            </td>
          </tr>
          <tr>
            <td>Password:</td>
            <td className='tbpass'>
              <input type={showPassword ? "text" : "password"} value={data.password} onChange={e => setData({...data, password: e.target.value})}/>
              <button type="button" className="eye-btn absolute top-2 right-2" onClick={() => setShowPassword(!showPassword)}>
                <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
              </button>
            </td>
          </tr>
          </table>
          <button className="qbtn" onClick={handleSubmit}>Save Changes</button>
        </form>
    </div>
    </>
  );
};