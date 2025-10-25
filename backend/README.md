Backend: Express mock API

Run:

  cd backend
  npm install
  npm run dev

API routes:
- POST /api/users/register { email, name }
- POST /api/users/login { email }
- GET /api/users/:id
- GET /api/posts
- POST /api/posts { authorId, content }
- POST /api/posts/:id/like
- POST /api/creator/upgrade { userId }

Notes: Uses a JSON file at `backend/data/db.json` by default for quick local work.
