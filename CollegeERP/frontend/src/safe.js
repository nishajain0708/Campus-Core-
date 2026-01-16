import React, { useEffect, useState } from "react";
import "./styles.css";

export default function Login() {
  const API_URL = "http://localhost:5000/api/auth";
  const [isLoginFormVisible, setLoginFormVisible] = useState(false);
  const [activeUserTab, setActiveUserTab] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(3); // Initialize prevSlide to 3 (last index)
  const [nextSlide, setNextSlide] = useState(1); // Initialize nextSlide to 1 (next index)
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function showLoginForm() {
    setLoginFormVisible(true);
  }

  function closeLoginForm() {
    setLoginFormVisible(false);
  }


  function handleUserTabClick(index) {
    setActiveUserTab(index);
  }

  // function handleLogin() {
  //   const requestBody = {
  //     username,
  //     password,
  //   };

  //   let apiRoute;

  //   switch (activeUserTab) {
  //     case 0:
  //       apiRoute = "/college";
  //       break;
  //     case 1:
  //       apiRoute = "/department";
  //       break;
  //     case 2:
  //       apiRoute = "/teacher";
  //       break;
  //     case 3:
  //       apiRoute = "/student";
  //       break;
  //     default:
  //       apiRoute = "";
  //       break;
  //   }

  //   axios
  //     .post(`${API_URL}${apiRoute}`, requestBody)
  //     .then((response) => {
  //       // Authentication successful
  //       if (response.data.success) {
  //         // Redirect to a specific page based on the activeUserTab
  //         switch (activeUserTab) {
  //           case 0:
  //             window.location.href = "/college-user";
  //             break;
  //           case 1:
  //             window.location.href = "/department-user";
  //             break;
  //           case 2:
  //             window.location.href = "/teacher-user";
  //             break;
  //           case 3:
  //             window.location.href = "/student-user";
  //             break;
  //           default:
  //             break;
  //         }
  //       } else {
  //         setErrorMessage("Wrong credentials! Please try again.");
  //       }
  //     })
  //     .catch((error) => {
  //       console.error(error);
  //       setErrorMessage("An error occurred during authentication.");
  //     });
  // }

  function handlePrevSlide() {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + 4) % 4);
    setPrevSlide((prevSlide) => (prevSlide - 1 + 4) % 4);
    setNextSlide((prevSlide) => (prevSlide + 1) % 4);
  }

  function handleNextSlide() {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % 4);
    setPrevSlide((prevSlide) => (prevSlide - 1 + 4) % 4);
    setNextSlide((prevSlide) => (prevSlide + 1) % 4);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % 4);
    }, 2000); // Change the delay to 3000 milliseconds (3 seconds)

    return () => clearInterval(interval);
  }, []);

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

      {/* Dashboard */}
      <div className="top-0 z-10 flex mb-4 black justify-content">
        <button className="dashboard-btn mr-2">About</button>
        <button className="dashboard-btn mr-2">Programmes</button>
        <button className="dashboard-btn mr-2">Apply for Admissions</button>
        <button className="dashboard-btn" id="loginButton" onClick={() => showLoginForm()}>
          Login
        </button>
      </div>

      <div>
        {/* College Info section */}
        <section className="sec1">
          <p className="abc">Campus</p>
          <p className="univ">Core</p>
          <div className="image-container1">
            <img
              src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fblack8MHxzZWFyY2h8Mnx8Y29sbGVnZSUyMGNhbXB1c3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80"
              className="image1"
            />
          </div>
          <p style={{ color: "#4E148C" }}>1</p>
        </section>
          <section className="sec2">
            <div className="sec2text">
            <p>
            Welcome to our </p><p> next-gen Core,</p><p> transforming </p><p> educational </p><p> experiences.
            </p>
            </div>
            <div className="image-container2">
              <img src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" className="image2" />
            </div>

          </section>
          <section className="sec3">
            <div className="sec3text">
            <p>
            Empowering faculty and engaging the students with our all-in-one, feature-rich platform. </p>
            </div>
            <div className="slideshow-container">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                className={`slideshow-image ${currentSlide === 0 ? "active" : ""}`}
              />
              <img
                src="https://plus.unsplash.com/premium_photo-1682284548131-58cb47f6ab2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                className={`slideshow-image ${currentSlide === 1 ? "active" : ""}`}
              />
              <img
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=869&q=80"
                className={`slideshow-image ${currentSlide === 2 ? "active" : ""}`}
              />
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                className={`slideshow-image ${currentSlide === 3 ? "active" : ""}`}
              />
              </div>
              <div className="slideshow-navigation justify-content">
                <button onClick={handlePrevSlide}>
                  &lt;
                </button>
                <button onClick={handleNextSlide}>
                  &gt;
                </button>
              </div>
                <h1 className="loc">Our Location &rarr;</h1>
              <div className="image-container3">
               <img src="https://media.wired.com/photos/59269cd37034dc5f91bec0f1/191:100/w_1280,c_limit/GoogleMapTA.jpg" className="image1 border" />
              </div>
            </section>
            <section className="sec4">
              <table>
                <tr>
                  <td>
                    <button className="my-button">Explore</button>
                  </td>
                  <td>
                    <button className="my-button">Help</button>
                  </td>
                  <td>
                    <button className="my-button">Community</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button className="my-button">Gallery</button>
                  </td>
                  <td>
                    <button className="my-button">FAQ</button>
                  </td>
                  <td>
                    <button className="my-button">Alumni</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button className="my-button">Events</button>
                  </td>
                  <td>
                    <button className="my-button">Support</button>
                  </td>
                  <td>
                    <button className="my-button">Updates</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button className="my-button">Courses</button>
                  </td>
                  <td>
                    <button className="my-button">Contact</button>
                  </td>
                  <td>
                    <button className="my-button">Newsletter</button>
                  </td>
                </tr>
              </table>
            </section>

        {/* Login Form */}
        {isLoginFormVisible && (
          <div
            id="loginForm"
            className={`${
              isLoginFormVisible ? "" : "hidden"
            } fixed top-0 left-0 flex justify-center items-center w-screen h-screen backdrop-blur backdrop-filter backdrop-opacity-100`}
          >
            <div className="logintab rounded-lg p-8 relative">
              <label>
                <h2 className="text-2xl font-bold mb-4 text-center loghd">LOGIN AS</h2>
              </label>
              <div className="user-tabs mb-4">
                <button
                  className={`user-tab ${activeUserTab === 0 ? "active" : ""}`}
                  onClick={() => handleUserTabClick(0)}
                >
                  College
                </button>
                <button
                  className={`user-tab ${activeUserTab === 1 ? "active" : ""}`}
                  onClick={() => handleUserTabClick(1)}
                >
                  Teacher
                </button>
                <button
                  className={`user-tab ${activeUserTab === 2 ? "active" : ""}`}
                  onClick={() => handleUserTabClick(2)}
                >
                  Student
                </button>
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="username" className="mb-2">
                  <p className="uname">Username</p>
                </label>
                <input
                  type="sds"
                  id="username"
                  className="p-2 rounded-lg border border-gray-300"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  id="togglePassword"
                  className="eye-btn absolute top-2 right-2 text-white-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
                </button>
              </div>
              {errorMessage && <p className="text-red-500 mb-4">{errorMessage}</p>}
              <div className="flex justify-center">
                <button className="btn" id="logButton" >
                  Log In
                </button>
              </div>
              <button
                className="close-btn absolute top-0 right-2 text-white-500"
                onClick={closeLoginForm}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
      <footer className="foot flex">
        © 2023 Campus Core. All rights reserved.
        <div class="social-icons">
          <a href="https://www.instagram.com/" target="_blank">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="https://twitter.com/" target="_blank">
            <i class="fab fa-twitter"></i>
          </a>
          <a href="https://www.facebook.com/" target="_blank">
            <i class="fab fa-facebook"></i>
          </a>
          <a href="https://www.linkedin.com/" target="_blank">
            <i class="fab fa-linkedin"></i>
          </a>
        </div>
      </footer>
    </>
    
  );
}

