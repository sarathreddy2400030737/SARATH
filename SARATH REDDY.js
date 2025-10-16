
import React, { useState } from "react";
import "./ClickEvent.css"; // Import the CSS file

const ClickEvent = () => {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    // Option 1: Show alert
    // alert("Button clicked!");

    // Option 2: Change message
    setMessage("Button was clicked!");
  };

  return (
    <div className="click-event-container">
      <button className="click-button" onClick={handleClick}>
        Click Me
      </button>
      {message && <p className="click-message">{message}</p>}
    </div>
  );
};

export default ClickEvent;