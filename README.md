# Project 1: Inventory Management System

## Setup Instructions

### Backend
\`\`\`bash
cd backend
npm install
npm start
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Database
Make sure MySQL is running and the database is created:
\`\`\`bash
mysql -u root -p < ../databases.sql
\`\`\`

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/items
- POST /api/items
- PUT /api/items/:id
- DELETE /api/items/:id
