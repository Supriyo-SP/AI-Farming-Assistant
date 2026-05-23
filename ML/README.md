# 🌾 AI-Farming-Assistant

A premium, modern, AI-powered full-stack web application designed for farmers to instantly diagnose crop diseases and get hyper-local weather insights.

## Features
- **AI Crop Disease Detection:** Upload an image of a crop/leaf and let Groq's Vision AI analyze it.
- **Treatment Recommendations:** Receive AI-generated organic and chemical treatments.
- **Weather Insights:** Fetch real-time weather and receive farming recommendations.
- **Multilingual Support:** Switch between English, Hindi, and Tamil.
- **Premium UI:** Smooth animations, glassmorphism, responsive design.

## Tech Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Framer Motion, Axios, SweetAlert2.
- **Backend:** Node.js, Express.js, Multer, Groq API, OpenWeather API.
- **Tooling:** Concurrently, Nodemon.

## Installation & Setup

1. **Clone & Install Dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

2. **Environment Variables**
   Create a `.env` in the `server` directory:
   ```env
   PORT=5000
   GROQ_API_KEY=your_groq_api_key
   OPENWEATHER_API_KEY=your_openweather_api_key
   ```
   Create a `.env.local` in the `client` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

3. **Run Development Server**
   Run the following from the root directory to start both client and server concurrently:
   ```bash
   npm run dev
   ```

4. **Access App**
   Frontend: `http://localhost:3000`
   Backend API: `http://localhost:5000/api`

## Deployment
- **Frontend:** Deploy `client` folder to Vercel or Netlify.
- **Backend:** Deploy `server` folder to Render, Heroku, or Railway. Ensure `.env` vars are configured.
