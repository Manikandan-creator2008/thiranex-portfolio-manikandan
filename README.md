# Manikandan V — Personal Portfolio Website

Full-stack personal portfolio built for **Thiranex Full Stack Development Internship Task 1**.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, Helmet, CORS
- **Database:** MongoDB (via Mongoose) for dynamic project records
- **Contact Form Storage:** Server-side `POST` to a deployed Google Apps Script Web App (`doPost(e)`) saving to Google Sheets with Timestamp, Full Name, Email, Subject, and Message

## Project Structure

```text
├── public/
│   ├── assets/aistudio/         # Uploaded portfolio photos
│   └── resume/                  # Place Manikandan_V_Resume.pdf here later
├── server/
│   ├── config/
│   │   ├── db.ts                # MongoDB Atlas connection & honest status reporting
│   │   └── env.ts               # Server-side environment config
│   ├── data/
│   │   └── seedProjects.ts      # Verified project records (OLYRA OPTIX, TaskFlow)
│   ├── middleware/
│   │   └── errorHandler.ts      # Centralized API error handling
│   ├── models/
│   │   └── Project.ts           # Mongoose schema with validation
│   ├── routes/
│   │   ├── contact.ts           # Validated Google Sheets forwarding route
│   │   ├── health.ts            # Config/connection health status endpoint
│   │   ├── projects.ts          # GET /api/projects & GET /api/projects/:slug
│   │   └── resume.ts            # Safe Resume PDF status & download routes
│   └── scripts/
│       └── seed.ts              # Standalone MongoDB seed script
├── src/
│   ├── components/              # Reusable UI sections & modal components
│   ├── data/portfolioData.ts    # Verified personal details & static sections
│   ├── hooks/                   # Scroll spy & reduced-motion reveal hooks
│   ├── services/api.ts          # Typed frontend API client
│   ├── types/portfolio.ts       # Shared TypeScript interfaces
│   ├── App.tsx
│   ├── index.css                # Minimal Dark Theme (Purple & Pink accents)
│   └── main.tsx
├── .env.example                 # Environment variable template (no secrets)
├── server.ts                    # Express entry point (Vite dev + prod static)
└── package.json
```

## API Endpoints

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| `GET` | `/api/health` | Reports real configuration & MongoDB connection state (no secrets exposed) |
| `GET` | `/api/projects` | Returns projects from MongoDB when connected, or verified local definitions while unconfigured |
| `GET` | `/api/projects/:slug` | Returns a single project record by slug |
| `POST` | `/api/contact` | Validates input, applies rate limit & honeypot check, and forwards JSON with `token` to Google Apps Script |
| `GET` | `/api/resume/status` | Checks whether `public/resume/Manikandan_V_Resume.pdf` exists |
| `GET` | `/api/resume` | Downloads the real Resume PDF once uploaded |

## Environment Variables

Copy `.env.example` to `.env` for local runs, or add these in your hosting dashboard (**never commit `.env` to GitHub**):

- `PORT` — Server port (default `3000`; Render sets this automatically)
- `NODE_ENV` — `development` or `production`
- `ALLOWED_ORIGINS` — Comma-separated frontend URLs allowed by CORS in production (e.g., `https://your-portfolio.vercel.app`)
- `MONGODB_URI` — MongoDB Atlas connection string
- `GOOGLE_APPS_SCRIPT_URL` — Deployed Google Apps Script Web App `/exec` URL
- `GOOGLE_APPS_SCRIPT_SECRET` — Exact same value stored in Apps Script Script Properties as `SECRET_TOKEN`
- `VITE_API_BASE_URL` — Frontend-only variable set on Vercel/Netlify pointing to your Render backend URL (leave empty if frontend and backend run from the same server)

## Google Apps Script Payload Contract

When a visitor submits the Contact Form, `POST /api/contact` sends a server-side `POST` request to `GOOGLE_APPS_SCRIPT_URL` with this JSON body:

```json
{
  "token": "<GOOGLE_APPS_SCRIPT_SECRET>",
  "timestamp": "2026-12-18T10:30:00.000Z",
  "fullName": "Visitor Name",
  "email": "visitor@example.com",
  "subject": "Inquiry Subject",
  "message": "Hello Manikandan..."
}
```

Ensure your `doPost(e)` checks `data.token === PropertiesService.getScriptProperties().getProperty('SECRET_TOKEN')` and reads `data.timestamp`, `data.fullName`, `data.email`, `data.subject`, and `data.message`.

## Running Locally

```bash
npm install
cp .env.example .env
# Fill in MONGODB_URI, GOOGLE_APPS_SCRIPT_URL, and GOOGLE_APPS_SCRIPT_SECRET
npm run seed   # Optional: inserts OLYRA OPTIX and TaskFlow into MongoDB
npm run dev    # Starts Express + Vite on http://localhost:3000
```

For production builds:

```bash
npm run build
npm start
```

## Adding Your Real Resume PDF

1. Rename your final resume PDF to `Manikandan_V_Resume.pdf`.
2. Upload it to `public/resume/Manikandan_V_Resume.pdf`.
3. Rebuild or redeploy. The **Download CV** button in the Hero section will automatically switch to direct PDF download.

## Deployment Overview (Mobile-Friendly Workflow)

### 1. Push to GitHub
- Use the **GitHub** sync button in AI Studio (or Termux/Git CLI) to push the repository to your GitHub account.
- Double-check that `.env` is **not** committed (already excluded in `.gitignore`).

### 2. Configure MongoDB Atlas (Phone Browser)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and note its username and password.
3. Under **Network Access**, allow access from your backend host (`0.0.0.0/0` for Render free tier).
4. Copy the connection string (`mongodb+srv://...`) and replace `<password>` with your database user password.

### 3. Deploy Backend on Render (Phone Browser)
1. Create a new **Web Service** linked to your GitHub repository.
2. Build command: `npm install && npm run build`
3. Start command: `npm start`
4. Add environment variables in Render:
   - `NODE_ENV=production`
   - `MONGODB_URI`
   - `GOOGLE_APPS_SCRIPT_URL`
   - `GOOGLE_APPS_SCRIPT_SECRET`
   - `ALLOWED_ORIGINS` (add your Vercel/Netlify URL after step 4)
5. Optional: run `npm run seed` in Render Shell (or Termux locally with `MONGODB_URI` set) to seed OLYRA OPTIX and TaskFlow into MongoDB.
6. Test `https://your-backend.onrender.com/api/health` in Chrome to confirm `database.connected: true` and `contactIntegration.configured: true`.

### 4. Deploy Frontend on Vercel or Netlify (Phone Browser)
1. Import the same GitHub repository.
2. Build command: `npm run build` (for frontend-only build on Vercel you can also use `vite build`).
3. Output directory: `dist`
4. Add environment variable: `VITE_API_BASE_URL=https://your-backend.onrender.com`
5. Deploy, copy your live frontend URL, and add it to `ALLOWED_ORIGINS` on Render.
6. Submit a test message through your live Contact Form and verify the new row appears in Google Sheets with the timestamp.
