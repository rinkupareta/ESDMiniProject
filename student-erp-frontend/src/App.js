import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";   // ⬅ ADD THIS

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/add-student" element={<StudentForm />} />
        <Route path="/students" element={<StudentList />} />  {/* ⬅ ADD THIS */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
