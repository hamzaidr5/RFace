import React, { useRef, useEffect, useState } from "react";

export default function CameraMirror() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const video = videoRef.current;

    // Accès à la caméra
    const constraints = { video: true };

    navigator.mediaDevices
      .getUserMedia(constraints)
      .then(stream => {
        if (video) {
          video.srcObject = stream;
        }
      })
      .catch(err => {
        console.error("Erreur caméra: ", err);
      });

    // Cleanup: arrêter la caméra quand le composant est démonté
    return () => {
      if (video && video.srcObject) {
        video.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Fonction capture photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL("image/png");
    setPhoto(dataURL);
  };

  const handleretour = () => {
    window.history.back();
  };

  return (
    <div style={{ margin: "0 auto", width: "500px" }}>
      <div
        style={{
          width: "500px",
          height: "375px",
          border: "10px solid #333",
          marginBottom: "10px",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          style={{
            width: "500px",
            height: "375px",
            backgroundColor: "#666",
            transform: "rotateY(180deg)", // miroir
          }}
        />
      </div>

      <button
        onClick={capturePhoto}
        style={{
          display: "block",
          margin: "10px auto",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        📸 Capturer la photo
      </button>

      {/* Canvas caché */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Affichage de la photo capturée */}
      {photo && (
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <h4>Photo capturée :</h4>
          <img
            src={photo}
            alt="Capture"
            style={{ width: "300px", height: "auto", border: "2px solid #333" }}
          />
        </div>
      )}
      <button type="button" className="btn-secondary" onClick = {handleretour} >↩ Retour</button>
    </div>
  );
}