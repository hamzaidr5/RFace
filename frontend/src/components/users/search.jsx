import React, { useState } from "react";
import axios from "axios";
import "./css/search.css";

export default function Search() {
  const [searchType, setSearchType] = useState("etudiant");
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchId) {
      setError("Veuillez entrer un ID");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const endpoint = searchType === "etudiant"
        ? `http://127.0.0.1:8008/api/chercher_etudiant/${searchId}/`
        : `http://127.0.0.1:8008/api/chercher_enseignant/${searchId}/`;

      const res = await axios.get(endpoint);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Personne non trouvée");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleRetour = () => window.history.back();

  return (
    <div className="search-container">
      <h2>Rechercher une Personne</h2>

      <div className="search-buttons">
        <button
          className={`btn ${searchType === "etudiant" ? "btn-active" : "btn-inactive"}`}
          onClick={() => {
            setSearchType("etudiant");
            setResult(null);
            setError("");
          }}
        >
          👨‍🎓 Étudiant
        </button>
        <button
          className={`btn ${searchType === "enseignant" ? "btn-active" : "btn-inactive"}`}
          onClick={() => {
            setSearchType("enseignant");
            setResult(null);
            setError("");
          }}
        >
          👨‍🏫 Enseignant
        </button>
      </div>

      <div className="search-input-group">
        <input
          type="number"
          placeholder="Entrez l'ID..."
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button onClick={handleSearch} className="btn-search" disabled={loading}>
          {loading ? "Recherche..." : "🔍 Rechercher"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {result && (
        <div className="result-card">
          <h3>Résultats</h3>
          <table className="result-table">
            <tbody>
              <tr>
                <td><strong>ID</strong></td>
                <td>{result.id}</td>
              </tr>
              <tr>
                <td><strong>Nom</strong></td>
                <td>{result.nom}</td>
              </tr>
              <tr>
                <td><strong>Prénom</strong></td>
                <td>{result.prenom}</td>
              </tr>
              <tr>
                <td><strong>Date de naissance</strong></td>
                <td>{result.date_naissance}</td>
              </tr>
              <tr>
                <td><strong>Lieu de naissance</strong></td>
                <td>{result.lieu_naissance}</td>
              </tr>
              <tr>
                <td><strong>Téléphone</strong></td>
                <td>{result.telephone}</td>
              </tr>
              <tr>
                <td><strong>Email</strong></td>
                <td>{result.email}</td>
              </tr>
              {searchType === "etudiant" && (
                <>
                  <tr>
                    <td><strong>Niveau d'étude</strong></td>
                    <td>{result.niveau_etude}</td>
                  </tr>
                  <tr>
                    <td><strong>Classe</strong></td>
                    <td>{result.classe}</td>
                  </tr>
                </>
              )}
              {searchType === "enseignant" && (
                <tr>
                  <td><strong>Matière</strong></td>
                  <td>{result.matiere}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <button type="button" className="btn-secondary" onClick={handleRetour}>↩ Retour</button>
    </div>
  );
}
