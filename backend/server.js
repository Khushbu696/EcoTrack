const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://eco-track-green.netlify.app/"
  ],
  credentials: true
}));

app.use(express.json());

// Mount routers
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/challenges', require('./routes/challengeRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/activities', require('./routes/activityRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.send('EcoTrack API is running...');
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
