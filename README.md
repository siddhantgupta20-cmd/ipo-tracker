# Premium IPO Tracker & Allotment Checker

A production-ready MERN stack application designed to track live IPO data, provide detailed IPO information, and check allotment statuses gracefully. Built with a premium, Apple/Vercel-inspired UI utilizing Tailwind CSS, Glassmorphism, and Framer Motion.

## Features
- **Live Data Fetching**: A custom `DataFetcherService` uses Node-Cron and Cheerio to dynamically fetch the latest IPOs (e.g., SBI Funds Management) from permitted public sources.
- **Premium UI/UX**: Dark mode support, micro-animations, loading skeletons, and fully responsive glassmorphic cards.
- **Abstracted Allotment Service**: Designed for easy integration with future official APIs. Gracefully handles unconfigured states.
- **REST APIs**: Fast, secure backend routes protected by Helmet, CORS, and Express Rate Limiting.

## Folder Structure

```
ipo-tracker/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route logic (ipoController)
│   ├── models/          # Mongoose Schemas (IPO, Registrar)
│   ├── routes/          # Express Routes
│   ├── services/        # Business logic (DataFetcherService, AllotmentService)
│   └── server.js        # Main application entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components (Navbar, Footer, Cards)
    │   ├── pages/       # Route components (Home, IPOList, IPODetails, Calendar, AllotmentChecker)
    │   ├── services/    # Axios API setup
    │   ├── App.jsx      # Main React Router setup
    │   └── index.css    # Tailwind CSS and global design tokens
    ├── tailwind.config.js
    └── vite.config.js
```

## Environment Variables

### Backend (`backend/.env`)
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ipo-tracker
ALLOTMENT_PROVIDER=mock # Options: 'mock', 'official'
```

### Frontend (`frontend/.env`)
Create a `.env` file in the `frontend/` directory (optional, defaults to localhost:5000):
```env
VITE_API_URL=http://localhost:5000/api
```

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/ipos` | Fetch all IPOs |
| `GET` | `/api/ipos/upcoming` | Fetch IPOs with 'Upcoming' status |
| `GET` | `/api/ipos/open` | Fetch IPOs with 'Open' status |
| `GET` | `/api/ipos/listed` | Fetch IPOs with 'Listed' status |
| `GET` | `/api/ipos/:id` | Fetch specific IPO details |
| `POST` | `/api/check-allotment` | Check allotment (requires `ipoId` and `panNumber` in body) |

## Installation & Running Locally

1. **Clone and Install**
   Navigate to the project root and install dependencies for both sides.
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. **Start Backend**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Deployment

**Frontend (Vercel)**
1. Connect your repository to Vercel.
2. Set the root directory to `frontend`.
3. Vercel will automatically detect the Vite framework and build it. Add `VITE_API_URL` to your Vercel Environment Variables.

**Backend (Render / Heroku)**
1. Connect your repository to your hosting provider.
2. Set the root directory to `backend`.
3. Start command: `node server.js`.
4. Add `MONGO_URI` and `PORT` environment variables.

**Database (MongoDB Atlas)**
1. Create a free cluster on MongoDB Atlas.
2. Obtain the connection string and set it as `MONGO_URI` in the backend environment variables.

## Future Improvements
- **Admin Panel**: Add an admin dashboard for manual overriding of IPO details.
- **Push Notifications**: Integrate web push or email notifications for allotment results.
- **Official API Provider**: Write a new provider in `services/providers/` when an official Allotment API becomes available.

## License
Licensed under **SIDDHANT GUPTA**

