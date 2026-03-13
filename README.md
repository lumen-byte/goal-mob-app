# Goal Manager App

A full-stack mobile application built with React Native (Expo) and Node.js for managing personal goals with a modern, clean UI.

## Features

- **Create Goals**: Add new goals with a title and description.
- **View Goals**: A clean list view of all your goals with pull-to-refresh.
- **Update Goals**: Edit existing goals to keep them current.
- **Mark as Completed**: Toggle goal status with visual differentiation for finished tasks.
- **Delete Goals**: Remove goals with a safe confirmation dialog.
- **Modern UI**: Indigo-themed design with rounded cards, soft shadows, and a floating action button.

## Tech Stack

### Frontend
- **React Native** (Expo SDK 55)
- **TypeScript**
- **React Navigation** (Stack)
- **Axios** for API calls
- **Lucide React Native** for iconography

### Backend
- **Node.js** & **Express.js**
- **MongoDB** (Mongoose ODM)
- **CORS** & **Dotenv**

## Project Structure

```text
GoalManager-App/
├── backend/
│   ├── config/db.js            # Database connection
│   ├── controllers/            # CRUD logic
│   ├── models/Goal.js          # MongoDB Schema
│   ├── routes/goalRoutes.js    # API Endpoints
│   ├── server.js               # Entry point
│   └── .env                    # Environment variables
└── frontend/
    ├── src/
    │   ├── components/         # Reusable UI components
    │   ├── navigation/         # App routing logic
    │   ├── screens/            # App screens (Home, Create, Edit)
    │   ├── services/api.ts     # Axios instance
    │   └── types/              # TypeScript interfaces
    └── App.tsx                 # Main entry point
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Expo Go app on your mobile device

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/goalmanager
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure the API URL in `src/services/api.ts` to match your computer's local IP address if testing on a physical device.
4. Start the Expo development server:
   ```bash
   npx expo start
   ```
5. Scan the QR code using the Expo Go app.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/goals` | Fetch all goals |
| POST | `/api/goals` | Create a new goal |
| PUT | `/api/goals/:id` | Update a goal's title/description |
| PATCH | `/api/goals/:id/complete` | Mark a goal as completed |
| DELETE | `/api/goals/:id` | Delete a goal |
