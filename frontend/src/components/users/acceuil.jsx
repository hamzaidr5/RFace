import React from "react";
import "./css/acceuil.css";

export default function acceuil() {
  return (
    <div className="page-container">
      <h1 className="page-title">Gestion des Étudiants et Enseignants</h1>

      <div className="actions-grid">

        {/* ---- ÉTUDIANTS ---- */}
        <div className="action-card" onClick={() => window.location.href = "/face_recherche"}>
          <h2>Search by face</h2>
        </div>

        <div className="action-card" onClick={() => window.location.href = "/search"}>
          <h2>Search by write</h2>
        </div>

        <div className="action-card" onClick={() => window.location.href = "/camera"}>
          <h2>Camera</h2>
        </div>

      </div>
      <div className="retour-card" onClick={() => window.location.href = "/"}>
        <h2>Retour</h2>
      </div>
    </div>
  );
}