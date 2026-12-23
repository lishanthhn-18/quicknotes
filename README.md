# 📝 QuickNotes — MERN Stack Application
[![SpectreDoc](http://localhost:5000/api/badges/repo/lishanthhn-18%2Fquicknotes)](https://github.com/lishanthhn-18/quicknotes)
A full-stack note-taking app built with MongoDB, Express, React, and Node.js.
hi there today is mt project review 
## Features
- User registration & login with JWT authentication
- Create, edit, delete, and pin notes
- Filter notes by tag (Personal, Work, Study, Ideas)
- Search notes by title or content
- Fully responsive design

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Testing | Jest + Supertest |

## How to Run

### Step 1 — Start MongoDB
```
net start MongoDB
```

### Step 2 — Start Backend (Terminal 1)
```
cd backend
npm install
npm run dev
```
You should see: ✅ Server running on port 5000 and ✅ MongoDB Connected

### Step 3 — Start Frontend (Terminal 2)
```
cd frontend
npm install
npm start
```
Opens at: http://localhost:3000

## API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |

### Notes
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/notes | Get all notes |
| POST | /api/notes | Create note |
| PUT | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |

## Run Tests
```
cd backend
npm test
```

## Git Commands Used
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/quicknotes.git
git push -u origin main
```
