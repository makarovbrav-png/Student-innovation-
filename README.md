# SmartStudent Platform

A production-ready web application for students combining education, productivity, social interaction, and focus music.

## Features

- **Smart Study Planner**: Adaptive scheduling based on subjects and goals.
- **Notes System**: Organize and tag your study material.
- **Flashcards**: Spaced repetition (SM-2 logic) for active recall.
- **Social & Collaboration**: Study groups and real-time chat.
- **Focus Music Engine**: AI-driven audio optimized for concentration.
- **Progress Tracking**: Dashboard with analytics and streaks.

## Tech Stack

- **Frontend**: ReactJS, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express, JWT, MySQL.
- **Database**: Normalized MySQL schema with indexing for scalability.

## Getting Started

### Prerequisites

- Node.js (v16+)
- MySQL

### Setup

1. **Database**: Run `database/schema.sql` in your MySQL instance.
2. **Backend**:
   ```bash
   cd backend
   npm install
   # Create a .env file with DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET
   npm start
   ```
3. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Architecture

The project follows a modular architecture:
- `backend/controllers`: Business logic.
- `backend/routes`: API endpoints.
- `frontend/src/pages`: Feature-specific views.
- `frontend/src/components`: Reusable UI elements.
- `frontend/src/services`: API communication layer.
