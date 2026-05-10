# TechBridge Interns — Internship Portal

A simple internship application portal built with Next.js, Tailwind CSS, MongoDB Atlas, and Mongoose.

## Tech Stack

- **Frontend:** Next.js, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB Atlas, Mongoose

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, about, categories, featured internships |
| Internships | `/internships` | List of all internship programs |
| Internship Details | `/internships/[id]` | Detailed info about a specific internship |
| Apply | `/apply` | Application form for students |
| About | `/about` | About the organization and contact info |

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier works)

## How to Run

### 1. Navigate to the project folder

```bash
cd intern-site
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free cluster
2. Create a database user with a username and password
3. Whitelist your IP address (or allow access from anywhere: `0.0.0.0/0`)
4. Get your connection string from **Connect > Drivers**

### 4. Configure environment variables

Open the `.env.local` file in the project root and replace the placeholder with your actual MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/internship-portal?retryWrites=true&w=majority
```

### 5. Start the development server

```bash
npm run dev
```

### 6. Open in browser

Go to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
intern-site/
├── app/
│   ├── api/apply/route.js      # API route for form submissions
│   ├── about/page.js           # About page
│   ├── apply/page.js           # Application form page
│   ├── internships/
│   │   ├── page.js             # Internships listing page
│   │   └── [id]/page.js        # Internship details page
│   ├── globals.css             # Global styles
│   ├── layout.js               # Root layout (navbar + footer)
│   └── page.js                 # Home page
├── components/
│   ├── Navbar.js               # Navigation bar
│   └── Footer.js               # Footer
├── lib/
│   ├── db.js                   # MongoDB connection utility
│   ├── internships.js          # Internship data
│   └── models/
│       └── Application.js      # Mongoose schema for applications
├── .env.local                  # MongoDB connection string (not committed)
├── package.json
└── README.md
```

## Available Internships

- Web Development (8 Weeks)
- Python Developer (6 Weeks)
- Data Science (10 Weeks)
- AI/ML (10 Weeks)
- UI/UX Design (6 Weeks)
- Cyber Security (8 Weeks)
