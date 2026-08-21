# NESF — Nigeria Esports Federation

The official national portal for Nigerian esports: player directories, club registries, state associations, national rankings, competitions, and news.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool & dev server)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **React Router 7** (client-side routing)
- **Zustand** (state management)
- **Lucide React** (icons)
- **Motion** (animations)

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Copy the environment template and fill in values:

   ```bash
   cp .env.example .env.local
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

   The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start dev server on port 3000  |
| `npm run build`   | Production build to `dist/`    |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Type-check with TypeScript     |
| `npm run clean`   | Remove build artifacts         |

## Project Structure

```
src/
├── main.tsx            # App entry point
├── App.tsx             # Route definitions
├── index.css           # Global styles (Tailwind)
├── layouts/
│   └── MainLayout.tsx  # Header / nav / footer shell
├── pages/              # Route pages
│   ├── Home, About, Dashboard
│   ├── Players/        # Directory + profile
│   ├── Clubs/          # Registry + profile
│   ├── Competitions/   # Tournaments + detail
│   ├── Matches/        # Match detail
│   ├── Rankings/
│   ├── States/         # State associations
│   ├── News/           # Articles
│   ├── Auth/           # Login / Register
│   └── Admin/          # Admin dashboard
├── lib/                # Store, utils, mock data
└── types/              # Shared TypeScript types
```

## License

SPDX-License-Identifier: Apache-2.0
