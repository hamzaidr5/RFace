import React, { useState, useEffect } from "react";
import "./css/liste_enseignant.css";

function Liste_Enseignants() {
  const [enseignants, setEnseignants] = useState([]);

  // URL de ton backend Django
  const API_BASE_URL = "http://127.0.0.1:8008";

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/lister_enseignants`)
      .then((res) => res.json())
      .then((data) => setEnseignants(data))
      .catch((err) => console.error("Erreur chargement enseignants :", err));
  }, []);

  // Fonction qui détecte le type de photo
  const getPhotoSource = (photoValue) => {
    if (!photoValue || photoValue === "Aucune") return null;

    // 1. Base64 complet
    if (photoValue.startsWith("data:image")) {
      return photoValue;
    }

    // 2. Base64 sans préfixe
    if (typeof photoValue === "string" && photoValue.length > 100) {
      return `data:image/jpeg;base64,${photoValue}`;
    }

    // 3. Chemin relatif (media/…)
    return `${API_BASE_URL}/${photoValue.trim()}`;
  };

  return (
    <div className="list-container">
      <h2>Liste des Enseignants</h2>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Photo</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Matière</th>
            <th>Email</th>
            <th>Date de naissance</th>
            <th>Lieu de naissance</th>
            <th>Téléphone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {enseignants.map((e) => {
            const photoSrc = getPhotoSource(e.photo);

            return (
              <tr key={e.id}>
                <td>{e.id}</td>

                <td>
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`${e.nom} ${e.prenom}`}
                      className="student-photo"
                    />
                  ) : (
                    <span className="no-photo-placeholder">❌</span>
                  )}
                </td>

                <td>{e.nom}</td>
                <td>{e.prenom}</td>
                <td>{e.matiere}</td>
                <td>{e.email}</td>
                <td>{e.date_naissance}</td>
                <td>{e.lieu_naissance}</td>
                <td>{e.telephone}</td>
                <td>
                  <div className="action-card" onClick={() => window.location.href = "/modification_enseignant/"+e.id}>
                    <h2>Modifier</h2>
                  </div>
                  <div className="action-card" onClick={() => window.location.href = "/supression_enseignant/"+e.id}>
                    <h2>Supprimer</h2>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <button
        className="back-button"
        onClick={() => window.history.back()}
      >
        Retour
      </button>
    </div>
  );
}

export default Liste_Enseignants;