# StudySnap – AI Notes Summarizer

**Turn any PDF into exam notes in 8 seconds.**

StudySnap is a full-stack MERN application that lets students upload large PDFs (100–500 pages) and instantly generates:

- One-page exam summary
- Important key points and definitions
- Important formulas (if present)
- 10 MCQs with answers and explanations
- 20 flashcards for quick revision
- Full history and favorites support

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Installation](#installation)
5. [Environment Setup](#environment-setup)
6. [MongoDB Configuration](#mongodb-configuration)
7. [Gemini API Setup](#gemini-api-setup)
8. [How to Run](#how-to-run)
9. [Screenshots](#screenshots)
10. [Future Improvements](#future-improvements)

---

## Tech Stack

**Frontend:** React, HTML, CSS, JavaScript
**Backend:** Node.js, Express.js
**Database:** MongoDB
**Libraries:** pdf-parse, multer, axios, dotenv, cors, mongoose, bcrypt, jsonwebtoken
**AI:** Google Gemini API

---

## Features

- JWT Authentication (Register, Login, Logout)
- Password hashing with bcrypt
- PDF upload (max 20MB, drag & drop, progress bar)
- PDF text extraction with pdf-parse
- AI-powered summary, key points, definitions, formulas, MCQs, flashcards
- Beautiful results page with cards, collapsible sections, copy/download/print
- Search summaries, favorites, download/export
- Estimated reading time and word count
- Dark/Light mode toggle
- Fully responsive (mobile, tablet, laptop, desktop)
- History management with delete and view previous summaries
- Glassmorphism, gradient background, smooth animations (CSS only)

---

## Project Structure

```
studysnap/
├── client/              # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/              # Node.js/Express backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## Installation

1. **Clone the repository** (or download the project folder)

2. **Install server dependencies**

```bash
cd server
npm install
```

3. **Install client dependencies**

```bash
cd ../client
npm install
```

---

## Environment Setup

The server needs a `.env` file. A template is provided at `server/.env.example`.

Create a `.env` file inside `server/` with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Important:** Never commit `.env` files to Git. They are already listed in `.gitignore`.

---

## MongoDB Configuration

1. Create a free MongoDB cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist your IP (or use `0.0.0.0/0` for development).
3. Copy the connection string (MongoDB URI) and paste it into `server/.env` as `MONGO_URI`.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/studysnap?retryWrites=true&w=majority
```

---

## Gemini API Setup

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Sign in with your Google account and create a new API key.
3. Copy the API key and paste it into `server/.env` as `GEMINI_API_KEY`.

Example:

```env
GEMINI_API_KEY=AIzaSyA...
```

---

## How to Run

**Run the backend server:**

```bash
cd server
npm start
```

The server will run on `http://localhost:5000`.

**Run the React frontend:**

In a new terminal:

```bash
cd client
npm start
```

The React app will run on `http://localhost:3000`.

Open your browser and visit `http://localhost:3000`.

---

## Screenshots

> Place your screenshots here. Suggested pages to capture:
> - Login / Register
> - Dashboard with drag & drop upload
> - Results page (summary, MCQs, flashcards)
> - History page
> - Dark mode view

---

## Deployment Guide

You can deploy StudySnap for free using the following services:

### 1. MongoDB Atlas (Free)

- Create a free cluster and get the connection string.
- Add it to your deployed backend's environment variables as `MONGO_URI`.

### 2. Backend Deployment (Render / Railway / Cyclic)

- Push your code to GitHub (do not commit `.env` or `node_modules`).
- Create a new Web Service and connect your GitHub repository.
- Set the root directory to `server` (on Render) or deploy the whole repo with the server as the entry point.
- Add environment variables:
  - `PORT` (usually set by platform, but you can set `5000`)
  - `MONGO_URI`
  - `JWT_SECRET`
  - `GEMINI_API_KEY`
  - `NODE_ENV=production`
  - `CLIENT_URL=https://your-frontend-url.com`

### 3. Frontend Deployment (Netlify / Vercel / Render Static)

- Build the React app: `cd client && npm run build`
- Deploy the `build` folder.
- Set environment variable:
  - `REACT_APP_API_URL=https://your-backend-url.com/api`
- Remove or update the `proxy` field in `client/package.json` for production.

### Production Checklist

- [ ] `NODE_ENV=production` in backend
- [ ] `CLIENT_URL` matches your deployed frontend URL
- [ ] `REACT_APP_API_URL` matches your deployed backend URL
- [ ] `.env` and `node_modules` are not committed to Git
- [ ] MongoDB Atlas IP allowlist includes your deployed backend

---

## Future Improvements

- Support for DOCX, TXT, and image uploads
- Collaborative study rooms
- Text-to-speech for summaries
- Spaced repetition for flashcards
- Export to Notion / Anki
- Multi-language PDF support
- Better handling of scanned PDFs with OCR
- Rate limiting and queue-based processing for large documents
- Stripe integration for premium plans

---

## License

This project is open-source and built for educational purposes.
