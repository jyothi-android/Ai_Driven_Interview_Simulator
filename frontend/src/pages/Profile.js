import React from "react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>👤 Profile Page</h2>
      {user ? (
        <div style={{ marginTop: "20px" }}>
          <img
            src={
              user.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="Profile"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
              marginBottom: "10px",
            }}
          />
          <h3>{user.name}</h3>
          <p>Email: {user.email || "Not available"}</p>
        </div>
      ) : (
        <p>No user information found. Please log in again.</p>
      )}
    </div>
  );
}

export default Profile;
