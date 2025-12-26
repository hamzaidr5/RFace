import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Acceuil from './components/acceuil';
import Login from './components/admin/login';
import AjoutEtudiant from './components/admin/ajouter_etudiant';
import AjoutEnseignant from './components/admin/ajouter_enseignant';
import ModificationEtudiant from './components/admin/modification_etudiant';
import ModificationEnseignant from './components/admin/modification_enseignant';
import SuppresionEtudiant from './components/admin/suppression_etudiant';
import SuppresionEnseignant from './components/admin/suppression_enseignant';
import ListeEtudiant from './components/admin/liste_etudiant';
import ListeEnseignant from './components/admin/liste_enseignant';
import Acceuiladmin from './components/admin/acceuil';
import Search from './components/users/search';
import Face from './components/users/face_recherche';
import Acceuilclient from './components/users/acceuil';
import Camera from './components/users/camera';

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Acceuil />} />
        <Route path="/login" element={<Login />} />
        <Route path="/acceuil" element={<Acceuiladmin/>} />
        <Route path="/ajout_etudiant" element={<AjoutEtudiant />} />
        <Route path="/ajout_enseignant" element={<AjoutEnseignant />} />
        <Route path="/modification_etudiant/:etudiant_id" element={<ModificationEtudiant />} />
        <Route path="/modification_enseignant/:enseignant_id" element={<ModificationEnseignant />}/>
        <Route path="/supression_etudiant/:etudiant_id" element={<SuppresionEtudiant />} />
        <Route path="/supression_enseignant/:enseignant_id" element={<SuppresionEnseignant />} />
        <Route path="/liste_etudiant" element={<ListeEtudiant />} />
        <Route path="/liste_enseignant" element={<ListeEnseignant />} />
        <Route path="/search" element={<Search />} />
        <Route path="/face_recherche" element={<Face />} />
        <Route path="/acceuil_client" element={<Acceuilclient />} />
        <Route path="/camera" element={<Camera />} />
      </Routes>
    </Router>
  );
}

export default App;