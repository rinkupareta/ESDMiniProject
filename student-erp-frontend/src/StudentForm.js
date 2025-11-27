import React, { useEffect, useState } from "react";

function StudentForm() {

  const [programs, setPrograms] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [programId, setProgramId] = useState("");
  const [photo, setPhoto] = useState(null);

  // Load programs
  useEffect(() => {
    fetch("http://localhost:8080/api/students/programs", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setPrograms(data))
      .catch((err) => console.error("Error loading programs:", err));
  }, []);

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("programId", programId);
    formData.append("photo", photo);

    fetch("http://localhost:8080/api/students/save", {
      method: "POST",
      body: formData,
      credentials: "include",
    })
      .then((res) => res.text())
      .then(() => {
        alert("Student saved successfully!");
        window.location.href = "/students";
      })
      .catch((err) => console.error("Save error:", err));
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>
        <h2 style={styles.title}>Register New Student</h2>
        <p style={styles.subtitle}>Fill the details carefully</p>

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* FULL NAME */}
          <label style={styles.label}>Full Name</label>
          <input
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            required
          />

          {/* EMAIL */}
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            required
          />

          {/* PROGRAM */}
          <label style={styles.label}>Program</label>
          <select
            style={styles.input}
            value={programId}
            onChange={(e) => setProgramId(e.target.value)}
            required
          >
            <option value="">Select Program</option>
            {programs.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* PHOTO */}
          <label style={styles.label}>Upload Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
            style={styles.fileInput}
            required
          />

          {/* SUBMIT */}
          <button type="submit" style={styles.submitBtn}>
            Submit
          </button>

        </form>
      </div>

    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #6b73ff 0%, #000dff 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },

  card: {
    width: "750px",
    backgroundColor: "white",
    padding: "35px 45px",           // ⬅️ REDUCED padding to decrease height
    borderRadius: "25px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },

  title: {
    fontSize: "40px",
    fontWeight: "bold",
    textAlign: "center",
    color: "#222",
    marginBottom: "5px",            // ⬅️ reduced
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: "20px",
    marginBottom: "25px",           // ⬅️ reduced
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",                    // ⬅️ Controls spacing between all fields
  },

  label: {
    fontWeight: "700",
    fontSize: "22px",
    color: "#333",
    marginTop: "8px",               // ⬅️ reduced from 25px
  },

  input: {
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid #bbb",
    fontSize: "20px",
    outline: "none",
  },

  fileInput: {
    padding: "16px",
    fontSize: "20px",
    cursor: "pointer",
  },

  submitBtn: {
    marginTop: "20px",              // ⬅️ reduced
    padding: "18px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "16px",
    fontWeight: "bold",
    fontSize: "24px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
  },
};

// Hover effect
styles.submitBtn[":hover"] = {
  backgroundColor: "#3c8e41",
};


export default StudentForm;
