CREATE DATABASE IF NOT EXISTS gestion_utilisateurs_db;

USE gestion_utilisateurs_db;

CREATE TABLE IF NOT EXISTS utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  role VARCHAR(50) NOT NULL
);

INSERT INTO utilisateurs (nom, email, role)
SELECT 'Ayoub El Houani', 'ayoub@example.com', 'Administrateur'
WHERE NOT EXISTS (
  SELECT 1 FROM utilisateurs WHERE email = 'ayoub@example.com'
);

INSERT INTO utilisateurs (nom, email, role)
SELECT 'Sara Alami', 'sara.alami@example.com', 'Responsable'
WHERE NOT EXISTS (
  SELECT 1 FROM utilisateurs WHERE email = 'sara.alami@example.com'
);

INSERT INTO utilisateurs (nom, email, role)
SELECT 'Youssef Benali', 'youssef.benali@example.com', 'Utilisateur'
WHERE NOT EXISTS (
  SELECT 1 FROM utilisateurs WHERE email = 'youssef.benali@example.com'
);
