import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Checkbox, Container, TextField, Typography } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import { Dialog, DialogContent, DialogTitle } from "@mui/material";

export default function FetchGrievances() {
  const [grievances, setGrievances] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const itemsPerPage = 10;
  const [hoveredRow, setHoveredRow] = useState(null);
  const nav = useNavigate();
  

  const handleRowHover = (grievanceId) => {
    setHoveredRow(grievanceId);
  };

  const handleRowLeave = () => {
    setHoveredRow(null);
  };

  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios
      .get("http://localhost:8081/verifyadmin ")
      .then((res) => {
        if (res.data.Status === "Success") {
          fetchGrievances();
        } else {
          nav("/err");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        nav("/err"); // Handle any error during API call
      });
  }, [nav]);

  const fetchGrievances = async () => {
    try {
      const response = await axios.get("http://localhost:8081/fetchGrievances");
      console.log("Grievances response:", response.data);
      setGrievances(response.data);
    } catch (error) {
      console.error("Error fetching grievances:", error);
    }
  };

  const markGrievanceAsRead = async (grievanceId) => {
    try {
      await axios.put(
        `http://localhost:8081/grievances/${grievanceId}/mark-admin-read`
      );
      setGrievances((prevGrievances) =>
        prevGrievances.map((grievance) =>
          grievance.id === grievanceId
            ? { ...grievance, adminReadStatus: true }
            : grievance
        )
      );
    } catch (error) {
      console.error("Error marking grievance as read for admin:", error);
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleRowClick = (grievance) => {
    setSelectedGrievance(grievance);
    setModalOpen(true);
  };

  const filteredGrievances = grievances.filter(
    (grievance) =>
      (grievance.subject &&
        grievance.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (grievance.studentName &&
        grievance.studentName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const uniqueGrievances = [...new Map(filteredGrievances.map(item => [item.id, item])).values()];

  const sortedGrievances = filteredGrievances.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const totalItems = sortedGrievances.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };


  function faculty(){
    nav('/admin/faculty');
  }

  function dashboard(){
    nav('/admin')
  }

  function student(){
    nav('/admin/student')
  }

  function handleLogout(){
    axios.get('http://localhost:8081/logout')
    .then(() => {
      nav('/LoggedOut');
    })
    .catch(err => console.log(err));
  }

  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css"
      />
      <link rel="stylesheet" href="styles.css" />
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
              <div className="nav-option option2" onClick={dashboard}>
                <img
                  src="https://cdn0.iconfinder.com/data/icons/octicons/1024/dashboard-512.png"
                  className="nav-img"
                  alt="dashboard"
                />
                <h3> Dashboard</h3>
              </div>
              <div onClick={faculty} className="option2 nav-option">
                <img
                  src="https://icon-library.com/images/group-icon-png/group-icon-png-9.jpg"
                  className="nav-img"
                  alt="articles"
                />
                <h3>Faculty</h3>
              </div>
              <div className="nav-option option3 " onClick={student}>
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
                  style={{ filter: "invert(100%)" }}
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
          <Container>
            <Typography variant="h4" gutterBottom>
              Grievances Inbox
            </Typography>
            <TextField
              label="Search"
              variant="outlined"
              fullWidth
              value={searchQuery}
              onChange={handleSearch}
              style={{ marginBottom: 16 }}
            />
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Read</TableCell>
                    <TableCell>From</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                {uniqueGrievances.map((grievance) => (
    <TableRow
    key={grievance.id}
    onClick={() => handleRowClick(grievance)}
    onMouseEnter={() => handleRowHover(grievance.id)}
    onMouseLeave={handleRowLeave}
    style={{
      cursor: "pointer",
      backgroundColor:
        hoveredRow === grievance.id ? "#f2f2f2" : "white",
    }}
  >
                      <TableCell>
                        <Checkbox
                          checked={grievance.adminReadStatus}
                          onChange={() => markGrievanceAsRead(grievance.id)}
                        />
                      </TableCell>
                      <TableCell>{grievance.studentId}</TableCell>
                      <TableCell>{grievance.grievanceType}</TableCell>
                      <TableCell>
                        {grievance.createdAt &&
                          new Date(grievance.createdAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box mt={2} display="flex" justifyContent="center">
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
              />
            </Box>
            {selectedGrievance && (
              <GrievanceModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                grievance={selectedGrievance}
              />
            )}
          </Container>
        </div>
      </div>
    </>
  );
}

function GrievanceModal({ open, onClose, grievance }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Grievance Description</DialogTitle>
      <DialogContent>
        <p>{grievance.description}</p>
      </DialogContent>
    </Dialog>
  );
}
