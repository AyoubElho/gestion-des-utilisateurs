import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const appUrl = "http://127.0.0.1:5173/";
const apiUrl = "http://localhost:3000/api/utilisateurs";
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

await mkdir("rapport/images", { recursive: true });

async function prendreCapture(page, path) {
  await page.waitForTimeout(600);
  await page.screenshot({
    path: path,
    fullPage: true,
    animations: "disabled"
  });
}

let tempId = null;
const browser = await chromium.launch({
  executablePath: edgePath,
  headless: true
});

try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 900 }
  });

  await page.goto(appUrl, { waitUntil: "networkidle" });
  await page.waitForSelector(".utilisateur");
  await prendreCapture(page, "rapport/images/01-accueil.png");

  await page.getByRole("button", { name: "Modifier" }).first().click();
  await page.waitForSelector("text=Modifier l'utilisateur");
  await prendreCapture(page, "rapport/images/02-modification.png");

  await page.locator(".dialogue-formulaire").getByRole("button", { name: "Annuler" }).click();

  const reponse = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nom: "Utilisateur Capture",
      email: `capture-${Date.now()}@example.com`,
      role: "Utilisateur"
    })
  });

  const utilisateur = await reponse.json();
  tempId = utilisateur.id;

  await page.reload({ waitUntil: "networkidle" });
  await page
    .locator(".utilisateur")
    .filter({ hasText: "Utilisateur Capture" })
    .getByRole("button", { name: "Supprimer" })
    .click();
  await prendreCapture(page, "rapport/images/03-confirmation-suppression.png");

  await page.locator(".dialogue .bouton-danger").click();
  await page.waitForSelector("text=Suppression reussie");
  await prendreCapture(page, "rapport/images/04-suppression-reussie.png");
} finally {
  if (tempId !== null) {
    await fetch(`${apiUrl}/${tempId}`, { method: "DELETE" }).catch(() => {});
  }

  await browser.close();
}
