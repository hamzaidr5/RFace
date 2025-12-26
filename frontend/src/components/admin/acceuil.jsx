import React from "react";
import "./css/acceuil.css";

export default function acceuil() {
  return (
    <div className="page-container">
      <h1 className="page-title">Gestion des Étudiants et Enseignants</h1>

      <div className="actions-grid">

        {/* ---- ÉTUDIANTS ---- */}
        <div className="action-card" onClick={() => window.location.href = "/liste_etudiant"}>
          <h2>Lister Étudiants</h2>
        </div>

        <div className="action-card" onClick={() => window.location.href = "/ajout_etudiant"}>
          <h2>Ajouter Étudiant</h2>
        </div>

        {/* ---- ENSEIGNANTS ---- */}
        <div className="action-card" onClick={() => window.location.href = "/liste_enseignant"}>
          <h2>Lister Enseignants</h2>
        </div>

        <div className="action-card" onClick={() => window.location.href = "/ajout_enseignant"}>
          <h2>Ajouter Enseignant</h2>
        </div>

      </div>
      <div className="retour-card" onClick={() => window.location.href = "/"}>
        <h2>Retour</h2>
      </div>
    </div>
  );
}