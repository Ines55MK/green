let countries = [
  {
    "name": "Bangladesh",
    "profile": {
      "env": 45.567,
      "social": 50.914,
      "eco": 40.144,
      "score": 46.083
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 48.2,
      "year": 2030,
      "score": 47.9,
      "variation": -0.3,
      "env": 45.567,
      "social": 50.914,
      "eco": 40.144,
      "level": "Transition fragile",
      "priority": "Economique"
    },
    "cluster": 0
  },
  {
    "name": "Brazil",
    "profile": {
      "env": 70.475,
      "social": 80.501,
      "eco": 44.467,
      "score": 67.482
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 72.27,
      "year": 2030,
      "score": 71.98,
      "variation": -0.29,
      "env": 70.475,
      "social": 80.501,
      "eco": 44.467,
      "level": "Leader durable",
      "priority": "Economique"
    },
    "cluster": 1
  },
  {
    "name": "Egypt, Arab Rep.",
    "profile": {
      "env": 19.811,
      "social": 59.854,
      "eco": 35.988,
      "score": 37.87
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 38.29,
      "year": 2030,
      "score": 38.59,
      "variation": 0.29,
      "env": 19.811,
      "social": 59.854,
      "eco": 35.988,
      "level": "Priorite critique",
      "priority": "Environnement"
    },
    "cluster": 0
  },
  {
    "name": "Ethiopia",
    "profile": {
      "env": 71.424,
      "social": 46.927,
      "eco": 32.632,
      "score": 53.152
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 55.64,
      "year": 2030,
      "score": 55.35,
      "variation": -0.29,
      "env": 71.424,
      "social": 46.927,
      "eco": 32.632,
      "level": "Potentiel solide",
      "priority": "Economique"
    },
    "cluster": 0
  },
  {
    "name": "India",
    "profile": {
      "env": 38.972,
      "social": 54.381,
      "eco": 45.969,
      "score": 46.114
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 47.52,
      "year": 2030,
      "score": 48.09,
      "variation": 0.57,
      "env": 38.972,
      "social": 54.381,
      "eco": 45.969,
      "level": "Transition fragile",
      "priority": "Environnement"
    },
    "cluster": 0
  },
  {
    "name": "Kenya",
    "profile": {
      "env": 62.644,
      "social": 56.785,
      "eco": 34.081,
      "score": 53.453
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 56.48,
      "year": 2030,
      "score": 55.36,
      "variation": -1.12,
      "env": 62.644,
      "social": 56.785,
      "eco": 34.081,
      "level": "Potentiel solide",
      "priority": "Economique"
    },
    "cluster": 0
  },
  {
    "name": "Morocco",
    "profile": {
      "env": 41.106,
      "social": 58.351,
      "eco": 53.226,
      "score": 50.172
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 54.71,
      "year": 2030,
      "score": 54.98,
      "variation": 0.28,
      "env": 41.106,
      "social": 58.351,
      "eco": 53.226,
      "level": "Transition fragile",
      "priority": "Environnement"
    },
    "cluster": 0
  },
  {
    "name": "Senegal",
    "profile": {
      "env": 55.876,
      "social": 48.745,
      "eco": 44.348,
      "score": 50.498
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 53.15,
      "year": 2030,
      "score": 52.65,
      "variation": -0.5,
      "env": 55.876,
      "social": 48.745,
      "eco": 44.348,
      "level": "Transition fragile",
      "priority": "Economique"
    },
    "cluster": 0
  },
  {
    "name": "Tunisia",
    "profile": {
      "env": 32.095,
      "social": 64.676,
      "eco": 52.61,
      "score": 48.627
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 51.12,
      "year": 2030,
      "score": 51.27,
      "variation": 0.15,
      "env": 32.095,
      "social": 64.676,
      "eco": 52.61,
      "level": "Transition fragile",
      "priority": "Environnement"
    },
    "cluster": 0
  },
  {
    "name": "Viet Nam",
    "profile": {
      "env": 53.973,
      "social": 79.662,
      "eco": 61.958,
      "score": 64.96
    },
    "prediction": {
      "referenceYear": 2025,
      "referenceScore": 64.3,
      "year": 2030,
      "score": 63.64,
      "variation": -0.66,
      "env": 53.973,
      "social": 79.662,
      "eco": 61.958,
      "level": "Potentiel solide",
      "priority": "Environnement"
    },
    "cluster": 1
  }
];

const regressionCoefficients = [
  { label: "Environnement", value: 40 },
  { label: "Social", value: 35 },
  { label: "Economie", value: 25 }
];

const clusterProfiles = {
  0: { label: "Transition fragile", score: 48.25, env: 45.94, social: 55.08, eco: 42.37 },
  1: { label: "Performance forte", score: 66.22, env: 62.22, social: 80.08, eco: 53.21 }
};

let dynamicMode = false;
let recommendationTimer = null;
let recommendationRequestId = 0;
const recommendationCache = new Map();

async function loadDynamicData() {
  if (window.location.protocol === "file:") {
    return;
  }

  try {
    const response = await fetch("/api/dashboard-data", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data.countries) && data.countries.length > 0) {
      countries = data.countries;
      dynamicMode = true;
    }
  } catch (error) {
    dynamicMode = false;
  }
}

const elements = {
  countrySelect: document.getElementById("countrySelect"),
  targetYearInput: document.getElementById("targetYearInput"),
  countryTitle: document.getElementById("countryTitle"),
  levelPill: document.getElementById("levelPill"),
  currentScore: document.getElementById("currentScore"),
  projectionLabel: document.getElementById("projectionLabel"),
  predictedScore: document.getElementById("predictedScore"),
  variationText: document.getElementById("variationText"),
  priorityText: document.getElementById("priorityText"),
  clusterText: document.getElementById("clusterText"),
  clusterDesc: document.getElementById("clusterDesc"),
  pillarChart: document.getElementById("pillarChart"),
  scoreGauge: document.getElementById("scoreGauge"),
  trajectoryTitle: document.getElementById("trajectoryTitle"),
  trajectoryChart: document.getElementById("trajectoryChart"),
  coeffChart: document.getElementById("coeffChart"),
  clusterChart: document.getElementById("clusterChart"),
  positionTitle: document.getElementById("positionTitle"),
  recommendationText: document.getElementById("recommendationText"),
  recommendationSource: document.getElementById("recommendationSource"),
  refreshRecommendation: document.getElementById("refreshRecommendation"),
  printButton: document.getElementById("printButton")
};

function fmt(value, digits = 2) {
  return Number(value).toFixed(digits);
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Number(value)));
}

function variationText(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${fmt(value)} points`;
}

function levelClass(level) {
  if (level.includes("critique")) return "critical";
  if (level.includes("Potentiel")) return "solid";
  if (level.includes("Leader")) return "leader";
  return "";
}

function selectedCountry() {
  return countries.find((country) => country.name === elements.countrySelect.value) || countries.find((country) => country.name === "Tunisia");
}

function selectedYear() {
  return Math.max(2024, Math.min(2050, Number(elements.targetYearInput.value || 2030)));
}

function scoreLevel(score) {
  if (score >= 70) return "Leader durable";
  if (score >= 55) return "Potentiel solide";
  if (score >= 40) return "Transition fragile";
  return "Priorite critique";
}

function weakestPillar(prediction) {
  const pillars = [
    ["Environnement", prediction.env],
    ["Social", prediction.social],
    ["Economique", prediction.eco]
  ];
  return pillars.sort((a, b) => a[1] - b[1])[0][0];
}

function projectCountryClient(country, targetYear) {
  const projected = JSON.parse(JSON.stringify(country));
  const year = Math.max(2024, Math.min(2050, Number(targetYear || selectedYear())));
  const referenceYear = projected.prediction.referenceYear;
  const calibrationYear = projected.prediction.year;
  const span = Math.max(1, calibrationYear - referenceYear);
  const steps = year - referenceYear;

  const envSlope = (projected.prediction.env - projected.profile.env) / span;
  const socialSlope = (projected.prediction.social - projected.profile.social) / span;
  const ecoSlope = (projected.prediction.eco - projected.profile.eco) / span;

  projected.prediction = {
    ...projected.prediction,
    year,
    env: clamp(projected.profile.env + envSlope * steps),
    social: clamp(projected.profile.social + socialSlope * steps),
    eco: clamp(projected.profile.eco + ecoSlope * steps)
  };
  const scoreSlope = (country.prediction.score - country.prediction.referenceScore) / span;
  projected.prediction.score = clamp(country.prediction.referenceScore + scoreSlope * steps);
  projected.prediction.variation = projected.prediction.score - projected.prediction.referenceScore;
  projected.prediction.level = scoreLevel(projected.prediction.score);
  projected.prediction.priority = weakestPillar(projected.prediction);
  projected.projectionMethod = "Extrapolation lineaire dynamique calibree sur la projection 2030";
  return projected;
}

function setupCountrySelect() {
  elements.countrySelect.innerHTML = countries
    .map((country) => `<option value="${country.name}">${country.name}</option>`)
    .join("");
  elements.countrySelect.value = "Tunisia";
}

function drawPillarChart(country) {
  const rows = [
    { label: "Environnement", current: country.profile.env, future: country.prediction.env },
    { label: "Social", current: country.profile.social, future: country.prediction.social },
    { label: "Economie", current: country.profile.eco, future: country.prediction.eco }
  ];

  elements.pillarChart.innerHTML = rows.map((row) => `
    <div class="bar-row">
      <div class="bar-label">${row.label}</div>
      <div class="bar-track" aria-label="${row.label}">
        <div class="bar-current" style="width:${Math.max(0, Math.min(row.current, 100))}%"></div>
        <div class="bar-future" style="width:${Math.max(0, Math.min(row.future, 100))}%"></div>
      </div>
      <div class="bar-value">${fmt(row.current)} -> ${fmt(row.future)}</div>
    </div>
  `).join("");
}

function drawGauge(country) {
  const score = Math.max(0, Math.min(country.prediction.score, 100));
  elements.scoreGauge.innerHTML = `
    <div class="gauge-ring" style="--score-angle:${score * 3.6}deg">
      <div class="gauge-inner">
        <div>
          <strong>${fmt(score)}</strong>
          <span>Score prevu ${country.prediction.year}</span>
        </div>
      </div>
    </div>
  `;
}

function drawTrajectoryChart(country) {
  const width = 900;
  const height = 300;
  const padding = 42;
  const year = country.prediction.year;
  const referenceYear = country.prediction.referenceYear;
  const startYear = Math.max(1998, referenceYear - 10);
  const points = [
    { year: startYear, score: country.profile.score, label: "Profil moyen" },
    { year: referenceYear, score: country.prediction.referenceScore, label: "Reference" },
    { year, score: country.prediction.score, label: "Projection" }
  ];

  const minYear = Math.min(...points.map((point) => point.year));
  const maxYear = Math.max(...points.map((point) => point.year));
  const minScore = Math.max(0, Math.min(...points.map((point) => point.score)) - 8);
  const maxScore = Math.min(100, Math.max(...points.map((point) => point.score)) + 8);

  const x = (value) => padding + ((value - minYear) / Math.max(1, maxYear - minYear)) * (width - padding * 2);
  const y = (value) => height - padding - ((value - minScore) / Math.max(1, maxScore - minScore)) * (height - padding * 2);
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${x(point.year).toFixed(2)} ${y(point.score).toFixed(2)}`).join(" ");

  const circles = points.map((point) => `
    <circle cx="${x(point.year)}" cy="${y(point.score)}" r="6" fill="#2f8f5b" stroke="#ffffff" stroke-width="2"></circle>
    <text x="${x(point.year) + 10}" y="${y(point.score) - 8}" fill="#1d2a22" font-size="12">${point.label}</text>
    <text x="${x(point.year) + 10}" y="${y(point.score) + 8}" fill="#627067" font-size="12">${point.year} | ${fmt(point.score)}</text>
  `).join("");

  elements.trajectoryChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Trajectoire du score GreenFair">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff"></rect>
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#cad7ca"></line>
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#cad7ca"></line>
      <path d="${path}" fill="none" stroke="#2f8f5b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${circles}
      <text x="${width / 2 - 70}" y="${height - 8}" fill="#627067" font-size="12">Annee</text>
      <text x="8" y="22" fill="#627067" font-size="12">Score</text>
    </svg>
  `;
}

function drawCoefficientChart() {
  const max = 40;
  elements.coeffChart.innerHTML = regressionCoefficients.map((item) => `
    <div class="bar-row">
      <div class="bar-label">${item.label}</div>
      <div class="bar-track">
        <div class="bar-current" style="width:${(item.value / max) * 100}%; background:rgba(59,120,168,.22)"></div>
        <div class="bar-future" style="width:${(item.value / max) * 100}%; background:#3b78a8"></div>
      </div>
      <div class="bar-value">${item.value}%</div>
    </div>
  `).join("");
}

function drawClusterMap(activeCountry) {
  const width = 560;
  const height = 270;
  const padding = 34;
  const scores = countries.map((country) => country.profile.score);
  const social = countries.map((country) => country.profile.social);
  const minScore = Math.min(...scores) - 3;
  const maxScore = Math.max(...scores) + 3;
  const minSocial = Math.min(...social) - 3;
  const maxSocial = Math.max(...social) + 3;

  const x = (value) => padding + ((value - minScore) / (maxScore - minScore)) * (width - padding * 2);
  const y = (value) => height - padding - ((value - minSocial) / (maxSocial - minSocial)) * (height - padding * 2);

  const dots = countries.map((country) => {
    const active = country.name === activeCountry.name;
    const fill = country.cluster === 1 ? "#2f8f5b" : "#c68223";
    return `
      <circle cx="${x(country.profile.score)}" cy="${y(country.profile.social)}" r="${active ? 8 : 5}" fill="${fill}" stroke="${active ? "#10251b" : "#fff"}" stroke-width="${active ? 3 : 1.5}"></circle>
      <text class="dot-label" x="${x(country.profile.score) + 8}" y="${y(country.profile.social) + 4}">${country.name}</text>
    `;
  }).join("");

  elements.clusterChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Carte des clusters">
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#cad7ca"></line>
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#cad7ca"></line>
      <text x="${width / 2 - 40}" y="${height - 6}" fill="#627067" font-size="12">Score moyen</text>
      <text x="4" y="20" fill="#627067" font-size="12">Social</text>
      ${dots}
    </svg>
  `;
}

function localRecommendationClient(country) {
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

  const actions = actionsByPriority[country.prediction.priority] || actionsByPriority.Environnement;
  const direction = country.prediction.variation >= 0 ? "progression" : "recul";

  return [
    `Diagnostic ${country.name} : score prevu en ${country.prediction.year} = ${fmt(country.prediction.score)}/100, avec une ${direction} de ${variationText(country.prediction.variation)} par rapport a ${country.prediction.referenceYear}.`,
    `Niveau prevu : ${country.prediction.level}. Le pays reste donc dans une zone qui demande une action strategique continue.`,
    `Pilier prioritaire : ${country.prediction.priority}.`,
    `Priorite 1 : ${actions[0]}`,
    `Priorite 2 : ${actions[1]}`,
    `Priorite 3 : ${actions[2]}`
  ].join("\n");
}

async function loadRecommendation(country, options = {}) {
  const cacheKey = `${country.name}|${country.prediction.year}|${fmt(country.prediction.score)}`;
  const requestId = ++recommendationRequestId;

  if (!options.force && recommendationCache.has(cacheKey)) {
    const cached = recommendationCache.get(cacheKey);
    elements.recommendationText.textContent = cached.text;
    elements.recommendationSource.textContent = cached.source;
    return;
  }

  elements.recommendationText.textContent = "Generation automatique de la recommandation...";
  elements.recommendationSource.textContent = "Connexion au module IA automatique.";

  try {
    if (window.location.protocol === "file:") {
      throw new Error("Static file mode");
    }
    const response = await fetch(`/api/recommendation?country=${encodeURIComponent(country.name)}&year=${country.prediction.year}`, {
      cache: "no-store"
    });
    const payload = await response.json();

    if (requestId !== recommendationRequestId) {
      return;
    }

    const text = payload.source === "gemini"
      ? (payload.text || "Aucune recommandation disponible.")
      : localRecommendationClient(country);
    const label = payload.source === "gemini" ? "Gemini API" : "Recommandation locale automatique";
    const mode = dynamicMode ? "API dynamique" : "mode local";
    const source = payload.error ? `${label} - ${payload.error}` : `${label} - ${mode}`;

    elements.recommendationText.textContent = text;
    elements.recommendationSource.textContent = source;
    recommendationCache.set(cacheKey, { text, source });
  } catch (error) {
    if (requestId !== recommendationRequestId) {
      return;
    }
    const text = localRecommendationClient(country);
    const source = "Recommandation locale automatique";
    elements.recommendationText.textContent = text;
    elements.recommendationSource.textContent = source;
    recommendationCache.set(cacheKey, { text, source });
  }
}

function scheduleRecommendation(country, delay = 500) {
  if (recommendationTimer) {
    clearTimeout(recommendationTimer);
  }

  elements.recommendationText.textContent = "La recommandation IA va se mettre a jour automatiquement...";
  elements.recommendationSource.textContent = `Analyse automatique pour ${country.name} en ${country.prediction.year}.`;

  recommendationTimer = setTimeout(() => {
    loadRecommendation(country);
  }, delay);
}

function render(options = {}) {
  const country = projectCountryClient(selectedCountry(), selectedYear());
  const cluster = clusterProfiles[country.cluster];

  elements.countryTitle.textContent = country.name;
  elements.levelPill.textContent = country.prediction.level;
  elements.levelPill.className = `status-pill ${levelClass(country.prediction.level)}`;
  elements.currentScore.textContent = fmt(country.profile.score);
  elements.projectionLabel.textContent = `Projection ${country.prediction.year}`;
  elements.positionTitle.textContent = `Position ${country.prediction.year}`;
  elements.predictedScore.textContent = fmt(country.prediction.score);
  elements.variationText.textContent = variationText(country.prediction.variation);
  elements.priorityText.textContent = country.prediction.priority;
  elements.clusterText.textContent = `Cluster ${country.cluster}`;
  elements.clusterDesc.textContent = cluster.label;

  drawPillarChart(country);
  drawGauge(country);
  elements.trajectoryTitle.textContent = `Trajectoire dynamique ${country.name}`;
  drawTrajectoryChart(country);
  drawCoefficientChart();
  drawClusterMap(country);
  scheduleRecommendation(country, options.immediateRecommendation ? 0 : 500);
}

async function initDashboard() {
  await loadDynamicData();
  setupCountrySelect();
  elements.countrySelect.addEventListener("change", () => render({ immediateRecommendation: true }));
  elements.targetYearInput.addEventListener("input", () => render({ immediateRecommendation: false }));
  elements.refreshRecommendation.addEventListener("click", () => loadRecommendation(projectCountryClient(selectedCountry(), selectedYear()), { force: true }));
  elements.printButton.addEventListener("click", () => window.print());
  render({ immediateRecommendation: true });
}

initDashboard();
