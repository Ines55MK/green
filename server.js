const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 4173);
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_PATH = path.join(__dirname, "data", "greenfair_data.json");

function loadDashboardData() {
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

function findCountry(countryName) {
  const data = loadDashboardData();
  const country =
    data.countries.find((row) => row.name.toLowerCase() === String(countryName).toLowerCase()) ||
    data.countries.find((row) => row.name === "Tunisia") ||
    data.countries[0];
  return { data, country };
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml; charset=utf-8"
  }[ext] || "application/octet-stream";
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function sendNoCacheJson(res, status, payload) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function scoreLevel(score) {
  if (score >= 70) return "Leader durable";
  if (score >= 55) return "Potentiel solide";
  if (score >= 40) return "Transition fragile";
  return "Priorite critique";
}

function weakestPillar(prediction) {
  const pillars = {
    Environnement: prediction.env,
    Social: prediction.social,
    Economique: prediction.eco
  };
  return Object.entries(pillars).sort((a, b) => a[1] - b[1])[0][0];
}

function projectCountry(country, targetYear = 2030) {
  const year = clamp(Number(targetYear) || 2030, 2024, 2050);
  const original = JSON.parse(JSON.stringify(country));
  const referenceYear = original.prediction.referenceYear;
  const calibrationYear = original.prediction.year;
  const span = Math.max(1, calibrationYear - referenceYear);
  const steps = year - referenceYear;

  const envSlope = (original.prediction.env - original.profile.env) / span;
  const socialSlope = (original.prediction.social - original.profile.social) / span;
  const ecoSlope = (original.prediction.eco - original.profile.eco) / span;

  const env = clamp(original.profile.env + envSlope * steps);
  const social = clamp(original.profile.social + socialSlope * steps);
  const eco = clamp(original.profile.eco + ecoSlope * steps);
  const scoreSlope = (original.prediction.score - original.prediction.referenceScore) / span;
  const score = clamp(original.prediction.referenceScore + scoreSlope * steps);

  original.prediction = {
    ...original.prediction,
    year,
    score,
    variation: score - original.prediction.referenceScore,
    env,
    social,
    eco,
    level: scoreLevel(score)
  };
  original.prediction.priority = weakestPillar(original.prediction);
  original.projectionMethod = "Extrapolation lineaire dynamique calibree sur la projection 2030";
  original.projectionConfidence = year <= 2030 ? "standard" : year <= 2040 ? "scenario long terme" : "scenario exploratoire";
  return original;
}

function localRecommendation(data) {
  const actionsByPriority = {
    Environnement: [
      "Accelerer les energies renouvelables et reduire la dependance aux energies fossiles.",
      "Renforcer les politiques de qualite de l'air, CO2, protection des espaces naturels et gestion de l'eau.",
      "Lier les investissements verts a l'emploi pour eviter une transition uniquement environnementale."
    ],
    Economique: [
      "Stabiliser l'inflation et orienter l'investissement vers des secteurs productifs et durables.",
      "Developper les exportations a valeur ajoutee et les filieres vertes.",
      "Cibler les incitations publiques vers les projets qui combinent croissance, emploi et impact environnemental."
    ],
    Social: [
      "Renforcer les politiques d'education, de sante et d'employabilite.",
      "Cibler les regions ou les indicateurs sociaux restent les plus faibles.",
      "Mesurer l'impact social des politiques environnementales afin de garder une transition inclusive."
    ]
  };

  const prediction = data.prediction;
  const actions = actionsByPriority[prediction.priority] || actionsByPriority.Environnement;
  const direction = prediction.variation >= 0 ? "progression" : "recul";

  return [
    `Diagnostic ${data.name} : score prevu en ${prediction.year} = ${prediction.score.toFixed(2)}/100, avec une ${direction} de ${prediction.variation >= 0 ? "+" : ""}${prediction.variation.toFixed(2)} points par rapport a ${prediction.referenceYear}.`,
    `Niveau prevu : ${prediction.level}. Le pays reste donc dans une zone qui demande une action strategique continue.`,
    `Pilier prioritaire : ${prediction.priority}.`,
    `Priorite 1 : ${actions[0]}`,
    `Priorite 2 : ${actions[1]}`,
    `Priorite 3 : ${actions[2]}`
  ].join("\n");
}

function buildGeminiPrompt(data) {
  return `Tu es un conseiller strategique specialise en developpement durable, economie et politiques publiques.

Voici les resultats GreenFair Advisor pour le pays selectionne :
${JSON.stringify(data, null, 2)}

Redige une recommandation strategique en francais.
Structure attendue :
1. Diagnostic court.
2. Interpretation du score 2030.
3. Trois priorites d'action concretes.
4. Risques a surveiller.
5. Indicateurs a suivre chaque annee.

Contraintes :
- Sois clair, actionnable et adapte au pays.
- Parle de projection ou scenario, pas de certitude.
- Garde une longueur raisonnable pour un dashboard client.`;
}

async function getRecommendation(country) {
  const { country: data } = findCountry(country.name || country);
  const projectedData = typeof country === "object" ? projectCountry(data, country.year) : data;
  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    return {
      source: "fallback",
      title: "Recommandation locale",
      text: localRecommendation(projectedData)
    };
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": key
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: "Tu es un expert en strategie de transition durable et analyse de donnees."
            }
          ]
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: buildGeminiPrompt(projectedData)
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 1200
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API HTTP ${response.status}: ${errorText.slice(0, 180)}`);
    }

    const json = await response.json();
    const text = (json.candidates || [])
      .flatMap((candidate) => candidate.content?.parts || [])
      .map((part) => part.text || "")
      .filter(Boolean)
      .join("\n")
      .trim();

    if (!text) {
      throw new Error("Gemini API returned no text content");
    }

    return {
      source: "gemini",
      title: `Gemini API (${model})`,
      text
    };
  } catch (error) {
    return {
      source: "fallback",
      title: "Recommandation locale apres erreur Gemini API",
      error: error.message,
      text: localRecommendation(projectedData)
    };
  }
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = decodeURIComponent(url.pathname);
  if (filePath === "/") filePath = "/index.html";

  const resolved = path.normalize(path.join(PUBLIC_DIR, filePath));
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(resolved, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": contentType(resolved) });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/recommendation") {
    const country = url.searchParams.get("country") || "Tunisia";
    const year = Number(url.searchParams.get("year") || 2030);
    const recommendation = await getRecommendation({ name: country, year });
    sendNoCacheJson(res, 200, recommendation);
    return;
  }

  if (url.pathname === "/api/analysis") {
    const countryName = url.searchParams.get("country") || "Tunisia";
    const year = Number(url.searchParams.get("year") || 2030);
    const { data, country } = findCountry(countryName);
    sendNoCacheJson(res, 200, {
      country: projectCountry(country, year),
      clustering: data.clustering,
      regression: data.regression,
      servedAt: new Date().toISOString()
    });
    return;
  }

  if (url.pathname === "/api/dashboard-data") {
    const data = loadDashboardData();
    sendNoCacheJson(res, 200, {
      ...data,
      servedAt: new Date().toISOString()
    });
    return;
  }

  if (url.pathname === "/api/countries") {
    const data = loadDashboardData();
    sendJson(res, 200, data.countries.map((country) => country.name));
    return;
  }

  if (url.pathname === "/health") {
    sendNoCacheJson(res, 200, {
      status: "ok",
      service: "greenfair-dashboard",
      timestamp: new Date().toISOString()
    });
    return;
  }

  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`GreenFair Advisor dashboard: http://localhost:${PORT}`);
});
