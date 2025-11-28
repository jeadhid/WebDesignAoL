# Selamatkan Bumi Sekarang - SDG 13 Climate Action App

A gamified, interactive web application to promote SDG 13 (Climate Action), built with Next.js 14, Tailwind CSS, and Firebase.

## Features
- 🌍 **Real-time Participation:** Live counter of global users.
- 🌱 **Action Logging:** Track daily eco-friendly habits and earn points.
- 🏆 **Leaderboard:** Compete with others to become a "Forest" level guardian.
- 🧠 **Edu Climate Lab:** Learn facts and take quizzes.
- 🚀 **Missions:** Complete weekly challenges.

## Getting Started

### Prerequisites
- Node.js 18+ installed.
- A Firebase project with Authentication (Google) and Firestore enabled.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env.local` file in the root directory and add your Firebase credentials:
    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

To create a production build:

```bash
npm run build
npm start
```

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Backend:** Firebase (Auth, Firestore)
- **Animation:** Framer Motion
- **Charts:** Chart.js
