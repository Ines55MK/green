# GreenFair Advisor Dashboard

Application web locale pour visualiser automatiquement les analyses GreenFair par pays.

## Lancement

Le dashboard peut fonctionner de deux manieres.

### Option 1 : ouvrir le fichier HTML

Ouvrir directement :

```text
C:\Users\ASUS\Documents\Codex\2026-05-11\files-mentioned-by-the-user-greenfair\greenfair-dashboard\public\index.html
```

Dans ce mode, la recommandation locale automatique fonctionne. Gemini API demande le serveur de l'option 2.

### Option 2 : lancer le serveur local

```powershell
cd C:\Users\ASUS\Documents\Codex\2026-05-11\files-mentioned-by-the-user-greenfair\greenfair-dashboard
npm start
```

Puis ouvrir :

```text
http://localhost:4173
```

## Gemini API

La recommandation IA fonctionne toujours :

- sans clé API : recommandation locale automatique ;
- avec clé API : appel serveur vers Gemini API.

Pour activer Gemini API sous PowerShell :

```powershell
$env:GEMINI_API_KEY="votre_cle_api"
npm start
```

Le modèle peut aussi être changé :

```powershell
$env:GEMINI_MODEL="gemini-2.5-flash"
```

## Contenu

- Dashboard par pays.
- Horizon de projection dynamique de 2024 a 2050.
- Scores moyens par pilier.
- Projection personnalisable, par exemple 2030 ou 2040.
- Regression lineaire et coefficients.
- Clustering K-Means.
- Recommandations IA ou fallback local.

## Donnees dynamiques

En mode serveur, le frontend charge les donnees depuis :

```text
GET /api/dashboard-data
GET /api/countries
GET /api/recommendation?country=Tunisia
GET /api/analysis?country=Tunisia&year=2040
```

Pour mettre a jour les resultats sans modifier l'interface, remplacer le fichier :

```text
data/greenfair_data.json
```

La projection au-dela de 2030 utilise une extrapolation lineaire dynamique calibree sur la projection 2030. Plus l'horizon est lointain, plus il faut l'interpreter comme un scenario exploratoire.
