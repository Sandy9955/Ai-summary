import React, { useState } from "react";
import axios from "axios";

function EmailShare({ summary }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSend = async () => {
    try {
      const res = await axios.post("http://localhost:5000/send-email", {
        to: email,
        subject: "Meeting Summary",
        text: summary,
      });

      setStatus(res.data.message);
    } catch (error) {
      setStatus("Failed to send email.");
    }
  };

  return (
    <div>
      <h2>Share Summary via Email</h2>
      <input
        type="email"
        placeholder="Enter recipient email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSend}>Send Email</button>
      <p>{status}</p>
    </div>
  );
}

export default EmailShare;
