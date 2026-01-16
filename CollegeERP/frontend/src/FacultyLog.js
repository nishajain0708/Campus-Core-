import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function Facultylog() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [values, setValues] = useState({
    email: '', password:'' 
  });
  const nav = useNavigate();
  
  axios.defaults.withCredentials= true;

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get('http://localhost:8081/verifyfaculty')
      .then((res) => {
        if (res.data.Status === 'Success') {
          nav('/faculty')
        } else {
          nav('#');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        nav('#'); // Handle any error during API call
      });
  }, [nav]);

  const handleLogin = (event) => {
    event.preventDefault();
    axios
      .post('http://localhost:8081/facultylog', values)
      .then((res) => {
        console.log(res);
        if (res.data.Status === 'Success') {
          nav('/faculty');
        } else {
          setErrorMessage("*" + res.data.Error);
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        // Handle the error here or display a user-friendly error message
        setErrorMessage('An error occurred during login. Please try again later.');
      });
  };



  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link
        href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.7/dist/tailwind.min.css"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
      />
      <link rel="stylesheet" href="styles.css" />
      <div className="flex justify-center items-center h-screen userlog">
        <div>
          <p className="abc1">Campus</p>
          <p className="univ1">Core</p>
        </div>
        <div className="login-container">
        <div className="userlogtab logintab rounded-lg p-8 relative">
          <h2 className="text-3xl font-bold mb-4 text-center loghd">
            FACULTY LOGIN
          </h2>
          {errorMessage && <p className="text-danger mb-4">{errorMessage}</p>}
          <div className="flex flex-col mb-4">
            <label htmlFor="email" className="mb-2">
              <p className="email">Email ID</p>
            </label>
            <input
              type="email"
              id="email"
              className="p-2 rounded-lg border border-gray-300"
              name='email'
              onChange={e => setValues({...values, email: e.target.value})}
            />
          </div>
          <div className="flex flex-col mb-4 relative">
            <label htmlFor="password" className="mb-2">
              <p className="pword">Password</p>
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="p-2 rounded-lg border border-gray-300 pr-10"
              name = 'password'
              onChange={(e) => setValues({...values, password: e.target.value})}
            />
            <button
              id="togglePassword"
              className="eye-btn absolute top-2 right-2"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
            </button>
          </div>
          
          <div className="flex justify-center">
            <button className="btn btn-primary" id="userbtn" onClick={handleLogin}>
              Log In
            </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
