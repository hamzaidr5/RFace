import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const setToken = (token) => {
    localStorage.setItem("token", token);
  };

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      setToken('fake-jwt-token');
      navigate('/acceuil');
      return;
    }
    setMessage("Nom d'utilisateur ou mot de passe incorrect");
  };
  
  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Connexion</h2>

        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Se connecter</button>
        
        {message && <p className="message">{message}</p>}
        <button className="back-button" onClick={() => window.history.back()}>Retour</button>
      </form>
    </div>
  );
}