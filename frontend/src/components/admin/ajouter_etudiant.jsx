import React, { useState, useRef } from "react";
import axios from "axios";
import "./css/ajouter_etudiant.css";

export default function AjouterEtudiant() {

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    date_naissance: "",
    niveau_etude: "",
    classe: "",
    lieu_naissance: "",
    telephone: "",
    email: "",
    photo: "" // base64 de la photo
  });

  const [photoPreview, setPhotoPreview] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ouvrir la caméra
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();
      setCameraOn(true);
    } catch (err) {
      console.error(err);
      alert("Impossible d'accéder à la caméra !");
    }
  };

  // Capturer la photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !video.srcObject) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);

    const base64 = canvas.toDataURL("image/png");
    setForm({ ...form, photo: base64 });
    setPhotoPreview(base64);

    // Arrêter la caméra
    video.srcObject.getTracks().forEach(track => track.stop());
    setCameraOn(false);
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await axios.post(
        "http://127.0.0.1:8008/api/ajouter_etudiant/",
        form,
        { headers: { "Content-Type": "application/json" } }
      );
      setSuccess("Étudiant ajouté avec succès !");
      // Reset form
      setForm({
        nom: "",
        prenom: "",
        date_naissance: "",
        niveau_etude: "",
        classe: "",
        lieu_naissance: "",
        telephone: "",
        email: "",
        photo: ""
      });
      setPhotoPreview("");
      window.history.back();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="ajouter-etudiant-container">
      <h2>Ajouter un Étudiant</h2>

      <form onSubmit={handleSubmit} className="form-card">

        <label>Nom :</label>
        <input type="text" name="nom" value={form.nom} onChange={handleChange} required />

        <label>Prénom :</label>
        <input type="text" name="prenom" value={form.prenom} onChange={handleChange} required />

        <label>Date de naissance :</label>
        <input type="date" name="date_naissance" value={form.date_naissance} onChange={handleChange} required />

        <label>Niveau d'étude :</label>
        <input type="text" name="niveau_etude" value={form.niveau_etude} onChange={handleChange} required />

        <label>Classe :</label>
        <input type="text" name="classe" value={form.classe} onChange={handleChange} required />

        <label>Lieu de naissance :</label>
        <input type="text" name="lieu_naissance" value={form.lieu_naissance} onChange={handleChange} required />

        <label>Téléphone :</label>
        <input type="text" name="telephone" value={form.telephone} onChange={handleChange} required />

        <label>Email :</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        {/* CAMERA */}
        <h3>Photo d'étudiant</h3>
        {!cameraOn && (
          <button type="button" className="btn-camera" onClick={startCamera}>
            📷 Ouvrir la caméra
          </button>
        )}

        <video ref={videoRef} width="320" className="video-box" />

        {cameraOn && (
          <div className="camera-box">
            <button type="button" className="btn-scan" onClick={capturePhoto}>
              📸 Capturer la photo
            </button>
            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>
        )}

        {photoPreview && (
          <div className="preview-box">
            <h4>Photo capturée :</h4>
            <img src={photoPreview} alt="Étudiant" className="preview-img" />
          </div>
        )}

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button type="submit" className="btn-blue">Ajouter Étudiant</button>
        <button className="back-button" 
        onClick={() => window.history.back()}>Retour</button>
      </form>
    </div>
  );
}