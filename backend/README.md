# FinCompass Backend

This is the Node.js/Express backend for FinCompass, using PostgreSQL as the primary database.

## Prerequisites
- Node.js installed
- PostgreSQL running locally (or remote update connection details in `.env`)

## Setup

1. **Install Dependencies**
   Run `npm install` inside the `backend` folder.

2. **Configure Database**
   Create/update the `.env` file with your PostgreSQL credentials and JWT secret.
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=postgres
   DB_PASSWORD=password
   DB_PORT=5432
   JWT_SECRET=fincompass_super_secret_key_123
   ```

3. **Initialize Database Tables**
   Run the following to initialize tables and insert mock users and data:
   ```bash
   node init.js
   ```
   **Default Test Accounts:**
   - Admin: `admin@fincompass.com` / `password123`
   - Viewer: `viewer@fincompass.com` / `viewer123`

4. **Start the Server**
   ```bash
   # For development (auto-restarts on code changes)
   npm run dev

   # For production
   npm start
   ```
   The server will run on `http://localhost:5000` by default.

## API Endpoints

- `POST /api/auth/login`: Authenticate and receive a JWT.
- `GET /api/user`: Fetch authenticated user profile.
- `PUT /api/user`: Update authenticated user profile.
- `GET /api/dashboard-summary`: Returns aggregated data based on the user's transactions.
- `GET /api/transactions`: List user transactions.
- `POST /api/transactions`: Create a transaction.
- `DELETE /api/transactions/:id`: Delete a transaction.
- `GET /api/goals`: List bucket list goals.
- `POST /api/goals`: Create a bucket list goal.
- `PUT /api/goals/:id`: Update goal completion status.
- `DELETE /api/goals/:id`: Delete a goal.
- `GET /api/market-trends`: Get dynamic market data and investment suggestions.
- `GET /api/insights`: Heavy logic endpoint returning alerts, triggers, and savings advice.

## Authentication

This API uses JSON Web Tokens (JWT). Most routes are protected and require an `Authorization` header:

```javascript
fetch('http://localhost:5000/api/dashboard-summary', {
  headers: {
    'Authorization': 'Bearer <YOUR_JWT_TOKEN>'
  }
})
.then(res => res.json())
.then(data => console.log(data));
```
