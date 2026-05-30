import React, { useEffect, useState } from "react";
import { Mail, Pencil, ShieldCheck, Trash2 } from "lucide-react";

const apiUrl = "http://localhost:3000/api/utilisateurs";
const roles = ["Administrateur", "Responsable", "Utilisateur"];

async function lireJson(reponse) {
  const data = await reponse.json().catch(() => ({}));

  if (!reponse.ok) {
    throw new Error(data.message || "Erreur serveur");
  }

  return data;
}

function App() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Utilisateur");
  const [message, setMessage] = useState("");
  const [utilisateurModification, setUtilisateurModification] = useState(null);
  const [nomModification, setNomModification] = useState("");
  const [emailModification, setEmailModification] = useState("");
  const [roleModification, setRoleModification] = useState("Utilisateur");
  const [messageModification, setMessageModification] = useState("");
  const [dialogue, setDialogue] = useState(false);
  const [utilisateurSuppression, setUtilisateurSuppression] = useState(null);

  useEffect(() => {
    chargerUtilisateurs();
  }, []);

  async function chargerUtilisateurs() {
    try {
      const reponse = await fetch(apiUrl);
      const data = await lireJson(reponse);
      setUtilisateurs(Array.isArray(data) ? data : []);
      setMessage("");
    } catch {
      setMessage("Erreur de connexion avec le serveur");
    }
  }

  async function enregistrerUtilisateur(event) {
    event.preventDefault();

    if (nom.trim() === "" || email.trim() === "" || role.trim() === "") {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const reponse = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nom: nom.trim(),
          email: email.trim(),
          role: role.trim()
        })
      });
      const nouvelUtilisateur = await lireJson(reponse);

      setUtilisateurs([nouvelUtilisateur, ...utilisateurs]);
      viderFormulaire();
      setMessage("");
    } catch (erreur) {
      setMessage(erreur.message || "Impossible d'ajouter l'utilisateur");
    }
  }

  function ouvrirModification(utilisateur) {
    setUtilisateurModification(utilisateur);
    setNomModification(utilisateur.nom);
    setEmailModification(utilisateur.email);
    setRoleModification(utilisateur.role);
    setMessageModification("");
    setMessage("");
  }

  function fermerModification() {
    setUtilisateurModification(null);
    setNomModification("");
    setEmailModification("");
    setRoleModification("Utilisateur");
    setMessageModification("");
  }

  async function modifierUtilisateur(event) {
    event.preventDefault();

    if (
      nomModification.trim() === "" ||
      emailModification.trim() === "" ||
      roleModification.trim() === ""
    ) {
      setMessageModification("Veuillez remplir tous les champs");
      return;
    }

    try {
      const reponse = await fetch(`${apiUrl}/${utilisateurModification.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nom: nomModification.trim(),
          email: emailModification.trim(),
          role: roleModification.trim()
        })
      });
      const utilisateurModifie = await lireJson(reponse);
      const nouvelleListe = utilisateurs.map((utilisateur) => {
        if (utilisateur.id === utilisateurModifie.id) {
          return utilisateurModifie;
        }

        return utilisateur;
      });

      setUtilisateurs(nouvelleListe);
      fermerModification();
      setMessage("");
    } catch (erreur) {
      setMessageModification(erreur.message || "Impossible de modifier l'utilisateur");
    }
  }

  function viderFormulaire() {
    setNom("");
    setEmail("");
    setRole("Utilisateur");
  }

  function demanderSuppression(utilisateur) {
    setUtilisateurSuppression(utilisateur);
    setMessage("");
  }

  function annulerSuppression() {
    setUtilisateurSuppression(null);
  }

  async function supprimerUtilisateur(id) {
    try {
      const reponse = await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
      });
      await lireJson(reponse);

      const nouvelleListe = utilisateurs.filter((utilisateur) => utilisateur.id !== id);
      setUtilisateurs(nouvelleListe);
      if (utilisateurModification !== null && utilisateurModification.id === id) {
        fermerModification();
      }
      setMessage("");
      setUtilisateurSuppression(null);
      setDialogue(true);
    } catch {
      setUtilisateurSuppression(null);
      setMessage("Impossible de supprimer l'utilisateur");
    }
  }

  return (
    <main className="page">
      <section className="entete">
        <div>
          <p className="petit-titre">CRUD React Express MySQL</p>
          <h1>Gestion des utilisateurs</h1>
          <p className="description">
            Ajouter, afficher, modifier et supprimer des comptes utilisateurs avec une API Express
            et une interface React.
          </p>
        </div>
      </section>

      <section className="contenu">
        <form className="formulaire" onSubmit={enregistrerUtilisateur}>
          <h2>Ajouter un utilisateur</h2>
          {message !== "" && <p className="message-erreur">{message}</p>}

          <label>Nom complet</label>
          <input
            type="text"
            value={nom}
            onChange={(event) => setNom(event.target.value)}
            placeholder="Exemple: Ayoub El Houani"
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ayoub@example.com"
          />

          <label>Role</label>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            {roles.map((roleItem) => (
              <option value={roleItem} key={roleItem}>
                {roleItem}
              </option>
            ))}
          </select>

          <div className="boutons-formulaire">
            <button type="submit">Ajouter</button>
          </div>
        </form>

        <div className="liste">
          <div className="titre-liste">
            <h2>Liste des utilisateurs</h2>
            <span>{utilisateurs.length} utilisateur(s)</span>
          </div>

          {utilisateurs.length === 0 && (
            <p className="etat-vide">Aucun utilisateur trouve.</p>
          )}

          {utilisateurs.map((utilisateur) => (
            <article className="utilisateur" key={utilisateur.id}>
              <div>
                <h3>{utilisateur.nom}</h3>
                <p className="info-utilisateur">
                  <Mail size={16} />
                  {utilisateur.email}
                </p>
                <span>
                  <ShieldCheck size={16} />
                  {utilisateur.role}
                </span>
              </div>
              <div className="actions-utilisateur">
                <button
                  type="button"
                  className="bouton-modifier bouton-icone"
                  aria-label="Modifier"
                  title="Modifier"
                  onClick={() => ouvrirModification(utilisateur)}
                >
                  <Pencil size={18} />
                </button>
                <button
                  type="button"
                  className="bouton-supprimer bouton-icone"
                  aria-label="Supprimer"
                  title="Supprimer"
                  onClick={() => demanderSuppression(utilisateur)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {utilisateurModification !== null && (
        <div className="fond-dialogue">
          <form className="dialogue dialogue-formulaire" onSubmit={modifierUtilisateur}>
            <h2>Modifier l'utilisateur</h2>
            {messageModification !== "" && (
              <p className="message-erreur">{messageModification}</p>
            )}

            <label>Nom complet</label>
            <input
              type="text"
              value={nomModification}
              onChange={(event) => setNomModification(event.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              value={emailModification}
              onChange={(event) => setEmailModification(event.target.value)}
            />

            <label>Role</label>
            <select
              value={roleModification}
              onChange={(event) => setRoleModification(event.target.value)}
            >
              {roles.map((roleItem) => (
                <option value={roleItem} key={roleItem}>
                  {roleItem}
                </option>
              ))}
            </select>

            <div className="boutons-dialogue">
              <button
                type="button"
                className="bouton-secondaire"
                onClick={fermerModification}
              >
                Annuler
              </button>
              <button type="submit">Enregistrer</button>
            </div>
          </form>
        </div>
      )}

      {utilisateurSuppression !== null && (
        <div className="fond-dialogue">
          <div className="dialogue">
            <h2>Confirmer la suppression</h2>
            <p>
              Voulez-vous vraiment supprimer{" "}
              <strong>{utilisateurSuppression.nom}</strong> ?
            </p>
            <div className="boutons-dialogue">
              <button
                type="button"
                className="bouton-secondaire"
                onClick={annulerSuppression}
              >
                Annuler
              </button>
              <button
                type="button"
                className="bouton-danger"
                onClick={() => supprimerUtilisateur(utilisateurSuppression.id)}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {dialogue && (
        <div className="fond-dialogue">
          <div className="dialogue">
            <h2>Suppression reussie</h2>
            <p>L'utilisateur a ete supprime avec succes.</p>
            <button type="button" onClick={() => setDialogue(false)}>
              OK
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
