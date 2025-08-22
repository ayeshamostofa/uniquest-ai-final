## Backend (Node.js + Express + CORS + MongoDB Native)

### Setup
1. Create a `.env` file (see keys below) or rely on defaults.
2. Install dependencies:
   - `npm install`
3. Run the server:
   - `npm start`

### Environment variables
Create `.env` with:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017
DB_NAME=testdb
```

### Endpoints
- `GET /` → returns `server is running`
- `GET /health` → checks MongoDB connectivity


