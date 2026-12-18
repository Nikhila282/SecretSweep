# SecretSweep 🔐

**SecretSweep** is a web-based security tool designed to detect potentially exposed secrets, such as passwords, API keys, and tokens, in pasted source code before it is shared or committed.

It helps developers identify possible security risks and understand how to fix them.

## Features

- Scan pasted source code for potentially exposed secrets.
- Identify the line number containing a suspicious match.
- Display severity levels for detected findings.
- Mask detected secret values for security.
- Provide suggestions to fix security issues.
- View scan history.
- Mark findings as reviewed.
- Delete previous scans.

## Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Programming Language | JavaScript |
| Testing | Node.js test runner |

## System Architecture

The application follows a client-server architecture.

1. React frontend accepts source code from the user.
2. Express REST API receives scan requests.
3. Detection rules identify potential secrets.
4. MongoDB stores scan information and history.
5. Results are returned to the frontend and displayed to the user.

## Project Structure

```text
SecretSweep/
│
├── client/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── utils/
│   ├── app.js
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 20.6 or later
- npm
- MongoDB (local installation or MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/Nikhila282/SecretSweep.git
cd SecretSweep
```

### 2. Configure the Backend

```bash
cd server
npm install
cp .env.example .env
```

Configure the required environment variables in the `.env` file.

### 3. Start the Backend

```bash
npm start
```

### 4. Start the Frontend

Open another terminal:

```bash
cd SecretSweep/client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser (usually http://localhost:5173).

## Running Tests

To execute the backend detection tests:

```bash
cd server
npm test
```

## Limitations

- Detection is based on predefined pattern-matching rules.
- Some secrets may not be detected.
- Harmless text may sometimes be flagged.
- Only one match per rule per line is reported.
- The application does not currently provide login or repository scanning.
- Automated tests currently cover the detection rules.

## Screenshots

Screenshots of the application interface will be added here.

## AI Development Experience – Code0

Document the actual AI-assisted development experience, including the tools used, development tasks, verification, and outcomes.

### Development Tasks (3–5)

Add the actual tasks completed with AI assistance:

1. **Task:** [Describe the development task]
   - AI assistance: [How Code0 helped]
   - Verification: [How the result was tested]
   - Outcome: [What was achieved]

2. **Task:** [Describe the development task]
   - AI assistance: [How Code0 helped]
   - Verification: [How the result was tested]
   - Outcome: [What was achieved]

3. **Task:** [Describe the development task]
   - AI assistance: [How Code0 helped]
   - Verification: [How the result was tested]
   - Outcome: [What was achieved]

## Repository

GitHub: https://github.com/Nikhila282/SecretSweep

## Conclusion

SecretSweep provides a simple way to identify potentially exposed secrets in source code. It helps developers become more aware of security risks and encourages safer coding practices.
## Screenshots

### Homepage
![SecretSweep Homepage](screenshots/homepage.png)

### Scan Results
![SecretSweep Scan Results](screenshots/scanresults.png)

### Scan History
![SecretSweep Scan History](screenshots/scanhistory.png)

