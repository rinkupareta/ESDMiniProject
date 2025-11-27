import React, { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    fetch("http://localhost:8080/api/students", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };

  const handleLogout = () => {
    window.location.href = "http://localhost:8080/logout";
  };

  const goToAddStudent = () => {
    window.location.href = "/add-student";
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.headerRow}>
          <h2 style={styles.title}>Student Records</h2>

          <div style={styles.buttonRow}>
            <button style={styles.logoutButton} onClick={handleLogout}>
              Logout
            </button>

            <button style={styles.addButton} onClick={goToAddStudent}>
              + Add Student
            </button>
          </div>
        </div>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchBox}
        />

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Roll No</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Program</th>
              <th style={styles.th}>Photo</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s.id} style={styles.tr}>
                <td style={styles.td}>{s.rollNumber}</td>
                <td style={styles.td}>{s.name}</td>
                <td style={styles.td}>{s.email}</td>
                <td style={styles.td}>{s.program?.name}</td>
                <td style={styles.td}>
                  <img
                    src={`http://localhost:8080/uploads/${s.photoPath}`}
                    alt="student"
                    style={styles.photo}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6b73ff, #000dff)",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "90%",
    maxWidth: "1100px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    animation: "fadeIn 0.8s ease",
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  title: {
    fontSize: "28px",
    margin: 0,
    fontWeight: "bold",
    color: "#2c3e50",
  },

  buttonRow: {
    display: "flex",
    gap: "12px",
  },

  logoutButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },

  addButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },

  searchBox: {
    width: "40%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px",
    fontSize: "15px",
  },

  table: {
    width: "90%",
    margin: "0 auto",
    borderCollapse: "separate",
    borderSpacing: "0 12px",
  },

  th: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "12px",
    textAlign: "left",
    fontSize: "16px",
  },

  tr: {
    backgroundColor: "#f8f9fa",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    borderRadius: "8px",
  },

  td: {
    padding: "12px",
    fontSize: "15px",
    color: "#333",
  },

  photo: {
    width: "70px",
    height: "70px",
    borderRadius: "8px",
    objectFit: "cover",
  },
};

export default StudentList;
