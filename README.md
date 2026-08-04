# EcoTrack

EcoTrack is a full-stack sustainability dashboard that helps users track eco-friendly habits, set goals, join challenges, and monitor their environmental impact. The app combines a React frontend with an Express and MongoDB backend to provide a polished experience for personal impact tracking and community engagement.

## 🌐 Live Demo

🚀 **Frontend:** https://eco-track-green.netlify.app/

🔗 **Backend API:** https://ecotrack-vdhs.onrender.com

## Preview

### Home Page

![Home Page](screenshots/homepage.jpeg)

### Dashboard

![Home Page](screenshots/dashboard.jpeg)

## Features

- User authentication with login and registration
- Personalized dashboard with eco-impact stats
- Goal tracking for waste, energy, water, and transportation habits
- Sustainability challenges with points and progress tracking
- Community posts and activity feed
- Analytics overview for progress and impact insights
- Responsive UI for desktop and mobile-friendly browsing

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Recharts
- CSS modules and custom styles

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- CORS and dotenv support

## Project Structure

- frontend/ - React application
- backend/ - Express API and database connection
- backend/models/ - Mongoose schemas
- backend/routes/ - API endpoints
- backend/controllers/ - Request handling logic

## Prerequisites

Make sure you have the following installed:

- Node.js (v18 or newer recommended)
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Installation

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd EcoTrack
   ```

2. Install frontend dependencies
   ```bash
   cd frontend
   npm install
   ```

3. Install backend dependencies
   ```bash
   cd ../backend
   npm install
   ```

## Environment Variables

Create a .env file inside the backend folder with the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Running the Application

### Start the backend
```bash
cd backend
npm run dev
```

The API will run on http://localhost:5000

### Start the frontend
```bash
cd frontend
npm run dev
```

The app will be available at http://localhost:5173

## API Overview

The backend exposes endpoints for:

- Authentication: /api/auth
- Users: /api/users
- Goals: /api/goals
- Challenges: /api/challenges
- Analytics: /api/analytics
- Posts: /api/posts
- Activities: /api/activities

## Usage

- Register a new account or log in
- Create sustainability goals based on your daily habits
- Track activities and watch your carbon-saving progress grow
- Join featured challenges and compete with others
- Explore analytics to better understand your environmental impact

## Future Improvements

- Real-time notifications
- Advanced charts and deeper analytics
- Social features such as comments and sharing
- Mobile app version

## License

This project is open-source and available under the MIT License.
