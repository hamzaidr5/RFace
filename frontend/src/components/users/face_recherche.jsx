import React, { useRef, useState } from "react";
import "./css/face_recherche.css";

function ScannerVisage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [resultat, setResultat] = useState(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);
    return canvas.toDataURL("image/jpeg");
  };

  const scanFace = async () => {
    const base64Image = capturePhoto();

    const response = await fetch("http://127.0.0.1:8008/api//", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: base64Image }),
    });

    const data = await response.json();
    setResultat(data);
  };

  return (
    <div>
      <h2>Scanner un visage</h2>

      <video ref={videoRef} autoPlay className="video"></video>
      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

      <button onClick={startCamera}>📷 Ouvrir Caméra</button>
      <button onClick={scanFace}>🔍 Scanner Visage</button>

      {resultat && (
        <div className="info-container">
          {resultat.status === "success" ? (
            <div>
              <h3>Résultat : {resultat.type === "etudiant" ? "Étudiant" : "Enseignant"}</h3>

              <img src={resultat.data.photo} className="photo" alt="" />

              <p><strong>Nom :</strong> {resultat.data.nom}</p>
              <p><strong>Prénom :</strong> {resultat.data.prenom}</p>
              <p><strong>Email :</strong> {resultat.data.email}</p>
              <p><strong>Téléphone :</strong> {resultat.data.telephone}</p>

              {resultat.type === "etudiant" && (
                <>
                  <p><strong>Classe :</strong> {resultat.data.classe}</p>
                  <p><strong>Niveau :</strong> {resultat.data.niveau_etude}</p>
                </>
              )}

              {resultat.type === "enseignant" && (
                <>
                  <p><strong>Matière :</strong> {resultat.data.matiere}</p>
                </>
              )}
            </div>
          ) : (
            <p style={{ color: "red" }}>Aucune correspondance trouvée</p>
          )}
        </div>
      )}
    </div>
  );
}

export default ScannerVisage;