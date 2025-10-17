import React from "react";
import UserSection from "./UserSection";

export default function UserPage({ token }) {
  return (
    <div className="user-page-container">
      <h1>Your Profile</h1>
      <UserSection token={token} />
    </div>
  );
}
