# CipherStudio

A browser-based React IDE (minimal prototype) built for the assignment.

## What you get
- Frontend React app that uses Sandpack to edit & preview React projects in the browser.
- Simple backend (Express) with `save` and `load` endpoints that persist projects to local JSON files (projects folder).
- Local save/load using localStorage + optional backend persistence.

## How to run (locally)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

### Backend (optional)
1. `cd backend`
2. `npm install`
3. `npm start`
4. Backend listens on port 4000 by default.

## Notes & next steps
- This is a prototype focusing on integration. To use MongoDB Atlas and AWS S3:
  - Replace file-write operations in `backend/server.js` with MongoDB save/load.
  - Use AWS SDK to upload large project assets to S3 and store references in the DB.
- For user accounts, add authentication (JWT + bcrypt) and associate projects with users.
- Consider adding Monaco Editor instead of SandpackCodeEditor for richer editing features.

## Contents
- frontend/ (React app)
- backend/ (Express API)