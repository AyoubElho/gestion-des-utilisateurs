import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
const port = 3000;
const rolesAutorises = ["Administrateur", "Responsable", "Utilisateur"];

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "gestion_utilisateurs_db"
});

function lireUtilisateur(body) {
  return {
    nom: String(body.nom || "").trim(),
    email: String(body.email || "").trim().toLowerCase(),
    role: String(body.role || "").trim()
  };
}

function verifierUtilisateur(utilisateur) {
  if (utilisateur.nom === "" || utilisateur.email === "" || utilisateur.role === "") {
    return "Tous les champs sont obligatoires";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(utilisateur.email)) {
    return "L'adresse email est invalide";
  }

  if (!rolesAutorises.includes(utilisateur.role)) {
    return "Le role choisi est invalide";
  }

  return "";
}

app.get("/", (req, res) => {
  res.send("API de gestion des utilisateurs");
});

app.get("/api/utilisateurs", async (req, res) => {
  const [utilisateurs] = await db.query(
    "SELECT * FROM utilisateurs ORDER BY id DESC"
  );
  res.json(utilisateurs);
});

app.get("/api/utilisateurs/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  const [utilisateurs] = await db.query(
    "SELECT * FROM utilisateurs WHERE id = ?",
    [id]
  );

  if (utilisateurs.length === 0) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  res.json(utilisateurs[0]);
});

app.post("/api/utilisateurs", async (req, res) => {
  const utilisateur = lireUtilisateur(req.body);
  const erreur = verifierUtilisateur(utilisateur);

  if (erreur !== "") {
    return res.status(400).json({ message: erreur });
  }

  try {
    const [resultat] = await db.query(
      "INSERT INTO utilisateurs (nom, email, role) VALUES (?, ?, ?)",
      [utilisateur.nom, utilisateur.email, utilisateur.role]
    );

    res.status(201).json({
      id: resultat.insertId,
      ...utilisateur
    });
  } catch (erreurInsertion) {
    if (erreurInsertion.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Cet email existe deja" });
    }

    throw erreurInsertion;
  }
});

app.put("/api/utilisateurs/:id", async (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = lireUtilisateur(req.body);
  const erreur = verifierUtilisateur(utilisateur);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  if (erreur !== "") {
    return res.status(400).json({ message: erreur });
  }

  try {
    const [resultat] = await db.query(
      "UPDATE utilisateurs SET nom = ?, email = ?, role = ? WHERE id = ?",
      [utilisateur.nom, utilisateur.email, utilisateur.role, id]
    );

    if (resultat.affectedRows === 0) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.json({
      id: id,
      ...utilisateur
    });
  } catch (erreurModification) {
    if (erreurModification.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Cet email existe deja" });
    }

    throw erreurModification;
  }
});

app.delete("/api/utilisateurs/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  const [resultat] = await db.query("DELETE FROM utilisateurs WHERE id = ?", [id]);

  if (resultat.affectedRows === 0) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  res.json({ message: "Utilisateur supprime" });
});

app.use((erreur, req, res, next) => {
  console.error(erreur);
  res.status(500).json({ message: "Erreur interne du serveur" });
});

app.listen(port, () => {
  console.log(`Serveur Express demarre sur http://localhost:${port}`);
});
