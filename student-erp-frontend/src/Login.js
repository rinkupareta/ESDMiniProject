import React from "react";

function Login() {
  const loginWithGoogle = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div style={styles.page}>

      {/* MAIN HEADING LIKE YOUR SAMPLE IMAGE */}
      <div style={styles.topText}>
        <h1 style={styles.mainTitle}>Welcome to Student ERP</h1>
        
      </div>

      {/* CENTER WHITE BOX */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Please Login to Continue</h2>

        <button style={styles.googleButton} onClick={loginWithGoogle}>
          <img
            src="https://img.icons8.com/color/48/google-logo.png"
            alt="google"
            style={styles.icon}
          />
          Login with Google
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background:  "linear-gradient(135deg, #6b73ff 0%, #000dff 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    padding: "40px",
  },

  // TOP TEXT SECTION LIKE YOUR IMAGE
  topText: {
    textAlign: "center",
    marginBottom: "50px",
  },

  mainTitle: {
    fontSize: "58px",
    fontWeight: "900",
    color: "white",
    textShadow: "0 4px 15px rgba(0,0,0,0.3)",
    marginBottom: "10px",
  },

  mainSubtitle: {
    fontSize: "24px",
    color: "white",
    opacity: "0.9",
    marginBottom: "20px",
  },

  // WHITE CENTER BOX
  card: {
    width: "520px",
    padding: "40px 30px",
    backgroundColor: "white",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0px 18px 40px rgba(0,0,0,0.35)",
  },

  cardTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "25px",
  },

  // RED GOOGLE LOGIN BUTTON
  googleButton: {
    width: "85%",
    padding: "16px",
    backgroundColor: "#4285F4",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    margin: "0 auto",
    boxShadow: "0px 10px 20px rgba(0,0,0,0.3)",
    transition: "0.25s ease",
  },

  icon: {
    width: "30px",
    height: "30px",
  },
};

styles.googleButton[":hover"] = {
  backgroundColor: "#3367D6",
  boxShadow: "0px 12px 22px rgba(0,0,0,0.3)",
};

export default Login;
