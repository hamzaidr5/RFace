import React, { useState, useEffect } from "react";
import "./css/liste_etudiant.css";

function Liste_Etudiants() {
  const [etudiants, setEtudiants] = useState([]);
  
  // URL de base de votre serveur Django/API pour construire le chemin complet de l'image
  const API_BASE_URL = "http://127.0.0.1:8008"; 

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/lister_etudiants`)
      .then(res => res.json())
      .then(data => setEtudiants(data));
  }, []);

  // Fonction pour obtenir la source de la photo
  const getPhotoSource = (photoValue) => {
      if (!photoValue || photoValue === 'Aucune') return null;

      // 1. Si la chaîne commence par 'data:image', c'est du Base64 complet
      if (photoValue.startsWith('data:image')) {
          return photoValue;
      }

      // 2. Si c'est une chaîne très longue (plus de 100 caractères), on suppose Base64 sans préfixe
      if (photoValue.length > 100) {
          return `data:image/jpeg;base64,${photoValue}`;
      }
      
      // 3. Sinon, on suppose que c'est un chemin de fichier relatif
      // (ex: 'media/photos/bellamilih_hamza.jpg')
      return `${API_BASE_URL}/${photoValue.trim()}`;
  };


  return (
    <div className="list-container">
      <h2>Liste des Étudiants</h2>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Photo</th> {/* <-- La colonne Photo est maintenant gérée */}
            <th>Nom</th>
            <th>Prénom</th>
            <th>Niveau</th>
            <th>Classe</th>
            <th>Email</th>
            <th>Date_naissance</th>
            <th>Lieu_naissance</th>
            <th>Téléphone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {etudiants.map(e => {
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
                <td>{e.niveau_etude}</td>
                <td>{e.classe}</td>
                <td>{e.email}</td>
                <td>{e.date_naissance}</td>
                <td>{e.lieu_naissance}</td>
                <td>{e.telephone}</td>
                <td>
                  <div className="action-card" onClick={() => window.location.href = "/modification_etudiant"}>
                    <h2>Modifier</h2>
                  </div>

                  <div className="action-card" onClick={() => window.location.href = "/supression_etudiant"}>
                    <h2>Supprimer</h2>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button className="back-button" 
        onClick={() => window.history.back()}>Retour</button>
    </div>
  );
}

export default Liste_Etudiants;