// src/App.js
import React, { useState } from "react";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="App" style={{ background: isOpen ? "#f0f8ff" : "#d3d3d3" }}>
      <h1>Modal & Popup System</h1>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Hello Eman!</h2>
        <p>This is your colourful modal popup 🎨</p>
      </Modal>
    </div>
  );
}

export default App;
