// src/components/Modal.js
import React from "react";
import "./Modal.css";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isOpen ? "active" : ""}`}>
      <div className="modal-content">
        {children}
        <button className="close-btn" onClick={onClose}>X</button>
      </div>
    </div>
  );
};

export default Modal;
