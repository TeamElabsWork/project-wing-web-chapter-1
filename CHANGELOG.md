# Changelog

This file records notable project changes. New entries should be added at the top.

## 2026-10-28

### Documentation — Local environment setup

- Added `docs/local-environment-setup.md` with safe setup instructions for MongoDB, Auth.js, Cloudinary, and the image service.
- Created `web/.env.local` from `web/.env.example` as a local placeholder file. Replace its example values before running the app; it is ignored by Git.

## 2026-10-27

### Added — Issue #6: User Profile Page & Profile Settings

- Added the public `/users/[id]` photographer profile page with profile details, join date, photo count, newest-first portfolio grid, and an empty state.
- Added the `/users/me` redirect to the signed-in photographer's profile.
- Added an owner-only profile editor for display name, bio, and profile image URL, including a 300-character counter and save feedback.
- Added `PATCH /api/users/[id]` with sign-in and ownership checks, input validation, and a response that omits password data.
- Added the shared Mongoose connection helper at `web/lib/mongodb.ts`, which was imported by existing code but missing from the checkout.
- Adjusted `.gitignore` so the repository-root `lib/` ignore rule no longer hides `web/lib/`.

### Setup / verification notes

- Create `web/.env.local` from `web/.env.example` and provide `MONGODB_URI` and `NEXTAUTH_SECRET` before running the app. Cloudinary environment values are needed for image upload features.
- The project uses Auth.js credentials authentication with email and password; Google OAuth is not configured by this feature.
- `npx next build --webpack` completed successfully, including TypeScript checking and static page generation.
- `npm run build` (Turbopack) failed in this environment while starting its CSS-processing subprocess (`globals.css` / PostCSS); the same app built successfully with Webpack.
