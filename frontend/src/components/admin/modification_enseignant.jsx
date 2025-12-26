import React, { useEffect, useState, useRef } from "react";
import "./css/modification_enseignant.css";
import { useParams, useNavigate } from "react-router-dom";
import { authenticatedFetch, getToken } from "../../utils/auth";

export default function ModificationEnseignant() {
  const { enseignant_id } = useParams();
  const enseignantId = Number(enseignant_id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [date_naissance, setDateNaissance] = useState("");
  const [lieu_naissance, setLieuNaissance] = useState("");
  const [matiere, setMatiere] = useState("");
  const [telephone, setTelephone] = useState("");
  const [photo, setPhoto] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // 🔄 Charger enseignant
  useEffect(() => {
    if (!enseignantId) {
      setErr("ID enseignant invalide");
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const enseignants = await authenticatedFetch(
          "http://localhost:8008/api/lister_enseignants/",
          { method: "GET" }
        );

        const ens = enseignants.find(e => Number(e.id) === enseignantId);
        if (!ens) throw new Error("Enseignant introuvable");

        setNom(ens.nom || "");
        setPrenom(ens.prenom || "");
        setEmail(ens.email || "");
        setDateNaissance(ens.date_naissance || "");
        setLieuNaissance(ens.lieu_naissance || "");
        setMatiere(ens.matiere || "");
        setTelephone(ens.telephone || "");
        setPhoto(ens.photo || null);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [enseignantId]);

  // 🎥 Activer webcam
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(() => console.warn("Webcam refusée"));
  }, []);

  // 📸 Capturer photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhoto(canvas.toDataURL("image/png")); // base64
  };

  // ✏️ Modifier
  const handleModifier = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        nom,
        prenom,
        email,
        date_naissance,
        lieu_naissance,
        matiere,
        telephone,
        photo, // base64
      };

      const token = getToken();
      const res = await fetch(
        `http://localhost:8008/api/modifier_enseignant/${enseignantId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText);
      }

      const data = await res.json();
      alert("✅ " + data.message);
      navigate("/liste_enseignant");
    } catch (err) {
      console.error(err);
      setErr("❌ Erreur modification : " + err.message);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (err) return <p style={{ color: "red" }}>{err}</p>;

  return (
    <div className="ajouter-article-container">
      <h2>Modifier Enseignant</h2>
      <form onSubmit={handleModifier}>
        <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" />
        <input value={prenom} onChange={e => setPrenom(e.target.value)} placeholder="Prénom" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input type="date" value={date_naissance} onChange={e => setDateNaissance(e.target.value)} />
        <input value={lieu_naissance} onChange={e => setLieuNaissance(e.target.value)} placeholder="Lieu naissance" />
        <input value={matiere} onChange={e => setMatiere(e.target.value)} placeholder="Matière" />
        <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Téléphone" />

        <video ref={videoRef} autoPlay width="300" />
        <button type="button" onClick={capturePhoto}>📸 Capturer</button>
        <canvas ref={canvasRef} style={{ display: "none" }} />

        {photo && <img src={photo} alt="capture" width="200" style={{ marginTop: 10 }} />}

        <div style={{ marginTop: 10 }}>
          <button type="submit">Modifier</button>
          <button type="button" onClick={() => navigate("/liste_enseignant")} style={{ marginLeft: 10 }}>
            Annuler
          </button>
        </div>
      </form>

      {err && <p style={{ color: "red", marginTop: 10 }}>{err}</p>}
    </div>
  );
}