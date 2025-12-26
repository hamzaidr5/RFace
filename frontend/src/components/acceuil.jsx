import React from "react";
import { useNavigate } from "react-router-dom";
import "./acceuil.css";

function Acceuil() {
  const navigate = useNavigate();

  return (
    <div className="choix-container">
      <h1>Choisissez votre espace</h1>

      <div className="btn-group">
        <button
          className="btn admin-btn"
          onClick={() => navigate("/login")}
        >
          Espace Admin
        </button>

        <button
          className="btn client-btn"
          onClick={() => navigate("/acceuil_client")}
        >
          Espace Client
        </button>
      </div>
    </div>
  );
}

export default Acceuil;