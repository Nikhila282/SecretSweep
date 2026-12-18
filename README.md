# SecretSweep
Flags likely passwords and keys in pasted code before you push it.

## Features
Scan code, see line, severity and fix, view history, mark findings, delete scans. Secrets are masked.

## Technologies
MongoDB, Express, React (Vite), Node.js 20.6+

## Architecture
React -> REST API (`server/routes`) -> detection rules (`server/utils/detect.js`) -> MongoDB.

## Setup and run
Start MongoDB locally, or put an Atlas URI in `.env`.

    cd server && npm install && cp .env.example .env && npm start
    cd client && npm install && npm run dev   # second terminal

Open http://localhost:5173. Run tests with `cd server && npm test`.

## Known limitations
Pattern matching misses some secrets and can flag harmless text. It reports one match per rule per line. No login or repository scanning. Only the detection rules have automated tests.

## Screenshots
TODO

## AI development experience with Code0
TODO: how you used it

### Tasks (3–5)
TODO: for each, the task, how Code0 helped, what you verified, the outcome
