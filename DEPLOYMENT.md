# GreenFair Dashboard Deployment

This app is a Node.js web service:

- frontend: `public/`
- API server: `server.js`
- dynamic data: `data/greenfair_data.json`
- health check: `/health`

## 1. Local production check

```powershell
cd C:\Users\ASUS\Documents\Codex\2026-05-11\files-mentioned-by-the-user-greenfair\greenfair-dashboard
npm install
npm start
```

Open:

```text
http://localhost:4173
```

Health check:

```text
http://localhost:4173/health
```

## 2. Environment variables

Create environment variables on the hosting platform:

```text
NODE_ENV=production
PORT=4173
GEMINI_MODEL=gemini-2.5-flash
GEMINI_API_KEY=your_real_key
```

`GEMINI_API_KEY` is optional. If it is missing, the app uses local automatic recommendations.

Never put a real API key inside the source code.

## 3. Deploy on Render

Recommended for this project because the app has a Node API.

1. Put the `greenfair-dashboard` folder in a GitHub repository.
2. Open Render and create a new Web Service.
3. Connect the repository.
4. Use:

```text
Build command: npm install
Start command: npm start
Health check path: /health
```

5. Add environment variables:

```text
NODE_ENV=production
GEMINI_API_KEY=your_real_key
GEMINI_MODEL=gemini-2.5-flash
```

If the repository includes `render.yaml`, Render can detect the service configuration automatically.

## 4. Deploy with Docker

Build:

```powershell
docker build -t greenfair-dashboard .
```

Run:

```powershell
docker run --env-file .env -p 4173:4173 greenfair-dashboard
```

Open:

```text
http://localhost:4173
```

## 5. Updating analyses

To update countries, projections, regression metrics, or clustering results, edit:

```text
data/greenfair_data.json
```

Then redeploy the app.

## 6. Dynamic projection

The app supports dynamic projection years from 2024 to 2050:

```text
/api/analysis?country=Tunisia&year=2040
/api/recommendation?country=Tunisia&year=2040
```

For horizons after 2030, interpret results as exploratory scenarios, not certainty.
