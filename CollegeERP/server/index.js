const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const saltRounds = 10;
const app = express();

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "collegeerp",
});

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["POST", "GET", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

const verifyAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ Error: "You have not logged in" });
  } else {
    jwt.verify(token, "jwt-secret-key", (err, decoded) => {
      if (err) return res.json({ Error: "Token error" });

      // Check the role from the decoded token
      if (decoded.role !== "admin") {
        return res.json({
          Error: "Unauthorized: Only admins can access this page",
        });
      }

      next();
    });
  }
};

const verifyFaculty = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ Error: "You have not logged in" });
  } else {
    jwt.verify(token, "jwt-secret-key", (err, decoded) => {
      if (err) return res.json({ Error: "Token error" });

      // Check the role from the decoded token
      if (decoded.role !== "faculty") {
        return res.json({
          Error: "Unauthorized: Only faculty can access this page",
        });
      }

      next();
    });
  }
};

const verifyStudent = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ Error: "You have not logged in" });
  } else {
    jwt.verify(token, "jwt-secret-key", (err, decoded) => {
      if (err) return res.json({ Error: "Token error" });

      // Check the role from the decoded token
      if (decoded.role !== "student") {
        return res.json({
          Error: "Unauthorized: Only students can access this page",
        });
      }

      next();
    });
  }
};

app.get("/verifystudent", verifyStudent, (req, res) => {
  const token = req.cookies.token;
  jwt.verify(token, "jwt-secret-key", (err, decoded) => {
    if (err) {
      return res.json({ Status: "Error", Error: "Token error" });
    }

    const studentId = decoded.id;
    const sql = "SELECT * FROM student WHERE id = ?";

    db.query(sql, [studentId], (err, result) => {
      if (err) {
        return res.json({ Status: "Error", Error: "Error in running query" });
      }

      if (result.length === 0) {
        return res.json({
          Status: "Error",
          Error: "Student not found in the database",
        });
      }

      // Exclude sensitive data (like password) from the response for security reasons
      const studentData = { ...result[0] };
      delete studentData.password;

      return res.json({ Status: "Success", Data: studentData });
    });
  });
});

app.get("/verifyadmin", verifyAdmin, (req, res) => {
  return res.json({ Status: "Success" });
});

app.get("/verifyfaculty", verifyFaculty, (req, res) => {
  const token = req.cookies.token;
  jwt.verify(token, "jwt-secret-key", (err, decoded) => {
    if (err) {
      return res.json({ Status: "Error", Error: "Token error" });
    }

    const facultyId = decoded.id;
    // Replace 'faculty' with your actual table name for faculty in the database
    const sql = "SELECT * FROM faculty WHERE id = ?";

    db.query(sql, [facultyId], (err, result) => {
      if (err) {
        return res.json({ Status: "Error", Error: "Error in running query" });
      }

      if (result.length === 0) {
        return res.json({
          Status: "Error",
          Error: "Faculty not found in the database",
        });
      }

      // Exclude sensitive data (like password) from the response for security reasons
      const facultyData = { ...result[0] };
      delete facultyData.password;

      return res.json({ Status: "Success", Data: facultyData });
    });
  });
});



db.connect(function (err) {
  if (err) {
    console.log("Couldn't Connect");
  } else {
    console.log("Connection Successful");
  }
});

app.get("/logout", (req, res) => {
  // Clear the "token" cookie by setting its value to an empty string and setting the expiry to a past date
  res.clearCookie("token");
  return res.json({ Status: "Success", Message: "Logged out successfully" });
});

app.post("/adminlog", (req, res) => {
  const sql = "SELECT * from admin Where email = ? and password = ?";
  db.query(sql, [req.body.email, req.body.password], (err, result) => {
    if (err)
      return res.json({
        Status: "Error in server",
        Error: "Error in running query",
      });
    if (result.length > 0) {
      const id = result[0].id;
      const role = "admin"; // Add the admin role
      const token = jwt.sign({ id, role }, "jwt-secret-key", {
        expiresIn: "1d",
      });
      res.cookie("token", token, { httpOnly: true });
      return res.json({ Status: "Success", Data: result });
    } else {
      return res.json({ Status: "Error", Error: "Wrong email or password" });
    }
  });
});

app.post("/addStudent", (req, res) => {
  const {
    name,
    studentId,
    DOB,
    department,
    semester,
    email,
    password,
    emergency,
  } = req.body;
  const hashedPassword = bcrypt.hashSync(password, saltRounds);
  const sql = `INSERT INTO student (name, studentId, DOB, department, semester, email, password, emergency) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [
      name,
      studentId,
      DOB,
      department,
      semester,
      email,
      hashedPassword,
      emergency,
    ],
    (err, result) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Failed to add student details" });
      }

      return res
        .status(201)
        .json({ message: "Student details added successfully" });
    }
  );
});

app.get("/facultyTableRow", (req, res) => {
  const sql = "SELECT COUNT(*) AS totalRows FROM faculty";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res
        .status(500)
        .json({ error: "Failed to fetch faculty table rows" });
    }

    return res.json({ totalRows: result[0].totalRows });
  });
});

app.post("/addFaculty", (req, res) => {
  const { name, academicRank, department, employeeId, email, password } =
    req.body;
  const hashedPassword = bcrypt.hashSync(password, saltRounds);
  const sql = `INSERT INTO faculty (name, academicRank, department, employeeId, email, password) 
                    VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [name, academicRank, department, employeeId, email, hashedPassword],
    (err, result) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Failed to add faculty" });
      }

      return res.status(201).json({ message: "Faculty added successfully" });
    }
  );
});

app.get("/faculty", (req, res) => {
  const sql = "SELECT * FROM faculty";
  db.query(sql, (err, result) => {
    if (err)
      return res.json({
        status: "Error in server",
        error: "Error in running query",
      });
    return res.json(result);
  });
});

app.get("/faculty/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * from faculty where id = ?";
  db.query(sql, [id], (err, result) => {
    if (err)
      return res.json({
        status: "Error in server",
        error: "Error in running query",
      });
    return res.json({ Status: "Success", Result: result });
  });
});

app.put("/facultyUpdate/:id", (req, res) => {
  const Id = req.params.id;
  const { name, academicRank, department, employeeId, email, password } =
    req.body;
  const hashedPassword = bcrypt.hashSync(password, saltRounds);
  const updateQuery = `
          UPDATE faculty
          SET name = ?, academicRank = ?, department = ?, employeeId = ?, email = ?, password = ?
          WHERE id = ?;
        `;
  const values = [
    name,
    academicRank,
    department,
    employeeId,
    email,
    hashedPassword,
    Id,
  ];

  db.query(updateQuery, values, (err, result) => {
    if (err) {
      console.error("Error updating faculty details:", err);
      res.status(500).json({ error: "Failed to update faculty details" });
    } else {
      console.log("Faculty details updated successfully");
      console.log("Update Query:", updateQuery);
      console.log("Parameters:", [
        name,
        academicRank,
        department,
        employeeId,
        email,
        password,
        Id,
      ]);
      res.json({ message: "Faculty details updated successfully" });
    }
  });
});

app.delete("/facultyDelete/:id", (req, res) => {
  const facultyId = req.params.id;
  const deleteQuery = `
          DELETE FROM faculty WHERE id = ?;
        `;

  db.query(deleteQuery, [facultyId], (err, result) => {
    if (err) {
      console.error("Error deleting faculty:", err);
      res.status(500).json({ error: "Failed to delete faculty" });
    } else {
      console.log("Faculty deleted successfully");
      res.json({ message: "Faculty deleted successfully" });
    }
  });
});

app.post("/facultylog", (req, res) => {
  const sql = "SELECT * FROM faculty WHERE email = ?";
  db.query(sql, [req.body.email], async (err, result) => {
    if (err)
      return res.json({
        Status: "Error in server",
        Error: "Error in running query",
      });

    if (result.length > 0) {
      const facultyData = result[0];
      const isPasswordValid = await bcrypt.compare(
        req.body.password,
        facultyData.password
      );

      if (isPasswordValid) {
        const facultyId = facultyData.id;
        const role = "faculty"; // Add the faculty role
        const token = jwt.sign({ id: facultyId, role }, "jwt-secret-key", {
          expiresIn: "1d",
        });
        res.cookie("token", token, { httpOnly: true });

        // Exclude the password from the response data for security reasons
        const responseData = { ...facultyData };
        delete responseData.password;
        return res.json({ Status: "Success", Data: responseData });
      } else {
        return res.json({ Status: "Error", Error: "Wrong email or password" });
      }
    } else {
      return res.json({ Status: "Error", Error: "Wrong email or password" });
    }
  });
});

app.post("/studentlog", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM student WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err)
      return res.json({
        Status: "Error in server",
        Error: "Error in running query",
      });

    if (result.length > 0) {
      const studentData = result[0];
      const isPasswordValid = await bcrypt.compare(
        password,
        studentData.password
      );

      if (isPasswordValid) {
        const studentId = studentData.id;
        const role = "student"; // Add the student role
        const token = jwt.sign({ id: studentId, role }, "jwt-secret-key", {
          expiresIn: "1d",
        });
        res.cookie("token", token, { httpOnly: true });

        // Exclude the password from the response data for security reasons
        const responseData = { ...studentData };
        delete responseData.password;
        return res.json({ Status: "Success", Data: responseData });
      } else {
        return res.json({ Status: "Error", Error: "Wrong email or password" });
      }
    } else {
      return res.json({ Status: "Error", Error: "Wrong email or password" });
    }
  });
});

app.get("/student", (req, res) => {
  const sql = "SELECT * FROM student";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Error in running query" });
    }
    return res.json(result);
  });
});

app.get("/student/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM student WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Error in running query" });
    }

    if (result.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.json(result[0]);
  });
});


app.put("/studentUpdate/:id", (req, res) => {
  const studentId = req.params.id;
  const {
    name,
    studentId: newStudentId,
    DOB,
    department,
    semester,
    email,
    password,
    emergency,
  } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Perform the update query in the database
  const updateQuery = `
          UPDATE student
          SET name = ?, studentId = ?, DOB = ?, department = ?, semester = ?, email = ?, password = ?, emergency = ?
          WHERE id = ?;
        `;
  const values = [
    name,
    newStudentId,
    DOB,
    department,
    semester,
    email,
    hashedPassword,
    emergency,
    studentId,
  ];

  db.query(updateQuery, values, (err, result) => {
    if (err) {
      console.error("Error updating student details:", err);
      return res
        .status(500)
        .json({ error: "Failed to update student details" });
    }

    return res.json({ message: "Student details updated successfully" });
  });
});

app.delete("/student/:id", (req, res) => {
  const studentId = req.params.id;

  // Perform the delete query in the database
  const deleteQuery = `DELETE FROM student WHERE id = ?;`;

  db.query(deleteQuery, [studentId], (err, result) => {
    if (err) {
      console.error("Error deleting student:", err);
      return res.status(500).json({ error: "Failed to delete student" });
    }

    return res.json({ message: "Student deleted successfully" });
  });
});

app.post("/reportGrievance", verifyStudent, (req, res) => {
  const { studentId, grievanceType, description } = req.body;
  const sql = `INSERT INTO grievances (studentId, grievanceType, description) VALUES (?, ?, ?)`;

  db.query(sql, [studentId, grievanceType, description], (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Failed to report grievance" });
    }

    return res.status(201).json({ message: "Grievance reported successfully" });
  });
});

app.get("/fetchGrievances", (req, res) => {
  const sql = `
    SELECT grievances.*, student.name AS studentName
    FROM grievances
    JOIN student ON grievances.studentId = student.studentId
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Error in running query" });
    }

    return res.json(result);
  });
});

app.put("/grievances/:grievanceId/mark-admin-read", (req, res) => {
  const grievanceId = req.params.grievanceId;
  const sql = "UPDATE grievances SET adminReadStatus = 1 WHERE id = ?";
  db.query(sql, [grievanceId], (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res
        .status(500)
        .json({ error: "Error updating read status for admin" });
    }
    return res.json({ message: "Read status updated for admin" });
  });
});

app.get("/grievances/:studentId", (req, res) => {
  const studentId = req.params.studentId;
  const sql = "SELECT * FROM grievances WHERE studentId = ?";
  db.query(sql, [studentId], (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Error in running query" });
    }
    return res.json(result);
  });
});

app.get('/student/department/:facultyId', (req, res) => {
  const facultyId = req.params.facultyId;
  const sql = `
    SELECT s.* 
    FROM student s
    JOIN faculty f ON s.department = f.department
    WHERE f.id = ?;
  `;

  db.query(sql, [facultyId], (err, result) => {
    if (err) {
      console.error('Error:', err);
      return res.status(500).json({ error: 'Error in running query' });
    }
    return res.json(result);
  });
});

app.get('/get_department_counts', (req, res) => {
  const query = "SELECT department, COUNT(*) AS count FROM student GROUP BY department";
  
  db.query(query, [], (err, rows) => {
    if (err) {
      console.error('Database query error:', err.message);
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      res.json(rows);
    }
  });
});

app.post('/markAttendance', (req, res) => {
  const { studentId, attendance_date, attendance_status } = req.body;

  const query = `
    INSERT INTO student_attendance (studentId, attendance_date, attendance_status)
    VALUES (?, ?, ?)
  `;

  db.query(query, [studentId, attendance_date, attendance_status], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to mark attendance.' });
    }

    return res.status(200).json({ message: 'Attendance marked successfully.' });
  });
});

app.get('/attendancePresentCount', (req, res) => {
  connection.query(`
    SELECT studentId, COUNT(*) AS present_count
    FROM student_attendance
    WHERE attendance_status = 'Present'
    GROUP BY studentId
  `, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to fetch present counts.' });
    }

    return res.status(200).json(results);
  });
});


app.get('/faculty/students', verifyFaculty, (req, res) => {
  const token = req.cookies.token;
  jwt.verify(token, 'jwt-secret-key', (err, decoded) => {
    if (err) {
      return res.json({ Status: 'Error', Error: 'Token error' });
    }

    const facultyId = decoded.id;
    const sql = `
      SELECT s.name, s.studentId, s.department
      FROM student s
      JOIN faculty f ON s.department = f.department
      WHERE f.id = ?;
    `;

    db.query(sql, [facultyId], (err, result) => {
      if (err) {
        console.error('Error:', err);
        return res.status(500).json({ error: 'Error in running query' });
      }

      return res.status(200).json(result);
    });
  });
});

// Endpoint to mark attendance for students
app.post('/faculty/markAttendance', verifyFaculty, (req, res) => {
  const { studentIds, attendanceStatus } = req.body;

  if (!studentIds || !attendanceStatus) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  const attendance_date = new Date().toISOString().split('T')[0];

  const query = `
    INSERT INTO student_attendance (studentId, attendance_date, attendance_status)
    VALUES (?, ?, ?)
  `;

  const values = studentIds.map(studentId => [studentId, attendance_date, attendanceStatus]);

  db.query(query, [values], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to mark attendance.' });
    }

    return res.status(200).json({ message: 'Attendance marked successfully.' });
  });
});

app.get("/studentTableRow", (req, res) => {
  const sql = "SELECT COUNT(*) AS totalRows FROM student";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res
        .status(500)
        .json({ error: "Failed to fetch student table rows" });
    }

    return res.json({ totalRows: result[0].totalRows });
  });
});

app.get('/attendance', (req, res) => {
  const query = `
    SELECT
        studentId,
        SUM(CASE WHEN attendance_status = 'Present' THEN 1 ELSE 0 END) AS present_count,
        SUM(CASE WHEN attendance_status = 'Absent' THEN 1 ELSE 0 END) AS absent_count,
        SUM(CASE WHEN attendance_status = 'Late' THEN 1 ELSE 0 END) AS late_count
    FROM
        student_attendance
    GROUP BY
        studentId;
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      res.status(500).json({ error: 'An error occurred' });
      return;
    }
    res.json(results);
  });
});

app.listen(8081, () => {
  console.log("Running");
});
