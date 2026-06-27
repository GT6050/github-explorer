# Devlens - GitHub Profile Explorer

A clean React app that lets you search any GitHub username and instantly view
their profile stats and top repositories.

**Live demo:** https://splendid-dasik-f0d001.netlify.app/

## Features

- Search any public GitHub profile by username
- Displays avatar, bio, followers, following, and repo count
- Shows location, company, and website when available
- Lists top 6 repositories sorted by stars with language and star count
- Handles errors gracefully — invalid usernames show a clear message
- Fully responsive layout

## Tech stack

- React 19
- Tailwind CSS v4
- Vite
- GitHub REST API (no API key required)

## Run locally

```bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/github-explorer.git
cd github-explorer
npm install
npm run dev
```

Open `http://localhost:5173`

## API

Uses the public [GitHub REST API](https://docs.github.com/en/rest):

- `GET /users/{username}` - profile data
- `GET /users/{username}/repos?sort=stars&per_page=6` - top repositories

