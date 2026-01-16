import React from "react"
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Main from "./Main"
import AdminLog from "./AdminLog"
import FacultyLog from "./FacultyLog"
import StudentLog from "./StudentLog"
import Admin from "./Admin"
import FacultyManage from "./FacultyManage"
import FacultyAdd from "./FacultyAdd"
import StudentManage from "./StudentManage"
import StudentManage2 from "./StudentManage2"
import StudentAdd from "./StudentAdd"
import StudentAdd2 from "./StudentAdd2"
import FacultyEdit from "./FacultyEdit"
import StudentEdit from "./StudentEdit"
import Faculty from "./Faculty"
import FacultyProfile from "./FacultyProfile"
import Interact from "./Interact"
import Attendance from "./StudentProxy"
import Student from "./Student"
import StudentProfile from "./StudentProfile"
import AIChat from "./AIChat"
import ErrorPage from "./404"
import LoggedOut from "./LoggedOut"
import Unauthorized from "./Unauthorized"
import GrievanceForm from "./GrievanceForm"
import FetchGrievance from "./FetchGrievance"

export default function App(){
  return(
    <BrowserRouter>
    <Routes>
    <Route path="*" element={<ErrorPage/>}></Route>
    <Route path='/' element={<Main />}></Route>
    <Route path='/err' element={<Unauthorized />}></Route>
    <Route path="/LoggedOut" element={<LoggedOut/>}></Route>
    <Route path='/adminlog' element={<AdminLog />}></Route>
    <Route path='/Facultylog' element={<FacultyLog />}></Route>
    <Route path='/studentlog' element={<StudentLog />}></Route>
    {/* Admin Routes */}
    <Route path='/admin' element={<Admin />}></Route>
    <Route path='/admin/faculty' element={<FacultyManage />}></Route>
    <Route path='/admin/faculty/add' element={<FacultyAdd />}></Route>
    <Route path='/admin/faculty/edit/:id' element={<FacultyEdit />}></Route>
    <Route path='/admin/student' element={<StudentManage />}></Route>
    <Route path='/admin/student/add' element={<StudentAdd />}></Route>
    <Route path='/admin/student/edit' element={<StudentEdit />}></Route>
    {/* Faculty Routes */}
    <Route path='/faculty' element={<Faculty />}></Route>
    <Route path='/faculty/profile' element={<FacultyProfile />}></Route>
    <Route path='/faculty/student' element={<StudentManage2 />}></Route>
    <Route path='/faculty/student/add' element={<StudentAdd2 />}></Route>
    <Route path='/faculty/student/edit/:id' element={<StudentEdit />}></Route>
    <Route path='/faculty/interact' element={<Interact />}></Route>
    <Route path='/faculty/student/attendance' element={<Attendance />}></Route>
    {/* Student routes */}
    <Route path='/student' element={<Student />}></Route>
    <Route path='/student/profile' element={<StudentProfile />}></Route>
    <Route path='/student/interact' element={<Interact />}></Route>
    <Route path='/student/ai' element={<AIChat />}></Route>
    <Route path='/student/grievance/:id' element={<GrievanceForm />}></Route>
    <Route path='/grievances' element={<FetchGrievance />}></Route>
    </Routes>
    </BrowserRouter>
  )
}

