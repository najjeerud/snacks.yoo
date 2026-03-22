# snacks.yoo - Premium Snacks Landing Page

A premium, high-energy landing page for a snack brand, built with React, Vite, and Tailwind CSS.

## Deployment to Vercel

To deploy this project to Vercel, follow these steps:

1.  **Push your code to GitHub/GitLab/Bitbucket.**
2.  **Import the project into Vercel.**
3.  **Configure Environment Variables:**
    In the Vercel project settings, add the following environment variables if needed:
    - `VITE_RAZORPAY_KEY_ID`: Your Razorpay API Key ID (if using payments).
    - `GEMINI_API_KEY`: Your Google Gemini API Key (if using AI features).
4.  **Build Settings:**
    - Framework Preset: `Vite`
    - Build Command: `npm run build`
    - Output Directory: `dist`
5.  **Click Deploy.**

The `vercel.json` file is already included to handle Single Page Application (SPA) routing.

## Local Development

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000) in your browser.
