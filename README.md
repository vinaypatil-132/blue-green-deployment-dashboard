# Blue-Green Deployment Dashboard

A clean, modern technical dashboard designed to demonstrate and monitor zero-downtime Blue-Green deployments. Built with Next.js and TypeScript, optimized for lightweight execution on local machines and mobile environments (e.g., Samsung Galaxy S25 running Termux).

---

## 🌟 Features

- **Dynamic Environment Detection**: Displays active instance as `BLUE` or `GREEN` with corresponding visual theme accents and status beacons.
- **Dedicated Health & Version Endpoints**:
  - `GET /health` — Returns JSON health status, process uptime, and system memory stats.
  - `GET /version` — Returns JSON application version, environment, deployment ID, and release metadata.
- **Lightweight Runtime Telemetry**:
  - Node.js runtime version
  - OS platform and CPU architecture (`linux / arm64`, etc.)
  - Real-time process uptime counter
  - Memory usage breakdown (RSS, Heap Used, Heap Total)
- **Deployment Details & Release Notes**: Displays deployment ID, deployment timestamp, commit messages, and deployment strategy (`Deployment Strategy: Blue-Green`).
- **Visual Architecture Pipeline**: Interactive visualization of the complete DevOps pipeline (`GitHub` → `GitHub Actions` → `Build & Test` → `PM2` → `Blue/Green Instances` → `Health Check` → `Caddy` → `Tailscale`).

---

## ⚙️ Environment Configuration

Configuration is passed via environment variables (see `.env.example`):

| Variable | Description | Default | Example |
| :--- | :--- | :--- | :--- |
| `ACTIVE_ENVIRONMENT` | Active instance environment (`BLUE` or `GREEN`) | `BLUE` | `GREEN` |
| `APP_VERSION` | Semantic application version | `1.0.0` | `1.1.0` |
| `DEPLOYMENT_ID` | Unique deployment identifier or commit SHA | Auto-generated | `dep-green-20260814-01` |
| `DEPLOYED_AT` | Deployment timestamp (ISO 8601 string) | Process start time | `2026-08-14T08:00:00.000Z` |
| `DEPLOY_MESSAGE` | Release notes or commit message | Default description | `Upgraded authentication layer` |
| `PORT` | HTTP server port | `3000` | `3001` or `3002` |

---

## 🚀 Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Run as BLUE Environment (e.g., Port 3001)
```bash
ACTIVE_ENVIRONMENT=BLUE APP_VERSION=1.0.0 PORT=3001 npm run dev
```

### 3. Run as GREEN Environment (e.g., Port 3002)
```bash
ACTIVE_ENVIRONMENT=GREEN APP_VERSION=1.1.0 PORT=3002 npm run dev
```

### 4. Build for Production
```bash
npm run build
```

To run the production build:
```bash
PORT=3001 ACTIVE_ENVIRONMENT=BLUE npm start -- -p 3001
# Or for Green:
PORT=3002 ACTIVE_ENVIRONMENT=GREEN npm start -- -p 3002
```

---

## 📡 API Endpoints

### 1. `GET /health`
Returns JSON health status and system telemetry.

**Sample Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-08-14T08:26:15.846Z",
  "uptime": 21,
  "environment": "BLUE",
  "version": "1.0.0",
  "deploymentId": "dep-blue-001",
  "strategy": "Blue-Green",
  "system": {
    "nodeVersion": "v22.23.2",
    "platform": "linux",
    "arch": "x64",
    "memory": {
      "rss": "109.27 MB",
      "heapUsed": "24.54 MB",
      "heapTotal": "26.27 MB"
    }
  }
}
```

### 2. `GET /version`
Returns JSON version metadata.

**Sample Response:**
```json
{
  "version": "1.0.0",
  "environment": "BLUE",
  "deploymentId": "dep-blue-001",
  "deployedAt": "2026-08-14T08:26:15.843Z",
  "strategy": "Blue-Green",
  "deployMessage": "Initial release on BLUE"
}
```

---

## 📱 Termux / Samsung Galaxy S25 Deployment Notes

- Uses standard Node.js and Next.js, requiring zero native binary compilation dependencies.
- Fast startup and low memory footprint (~25MB heap).
- Responsive UI adapts cleanly to mobile screens and desktop monitors.
