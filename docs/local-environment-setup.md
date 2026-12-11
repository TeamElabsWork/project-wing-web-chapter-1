# Local Environment Setup

This guide explains how to configure the web app's local database, authentication, and image-storage settings.

## Where the values go

Put local values in `web/.env.local`. It is created from `web/.env.example` and is ignored by Git. Do not commit it or paste its contents into chat, issues, or pull requests.

```powershell
Copy-Item web\.env.example web\.env.local
```

Replace the example values in `web/.env.local`:

| Variable | What to enter |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection URI for the project database. |
| `NEXTAUTH_URL` | Local app URL, normally `http://localhost:3000`. |
| `NEXTAUTH_SECRET` | A private random secret for Auth.js. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name used for image storage. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. Keep this private. |
| `IMAGE_SERVICE_URL` | Image service URL, normally `http://localhost:8000`. |

Generate an Auth.js secret in PowerShell if OpenSSL is installed:

```powershell
openssl rand -base64 32
```

The app uses Auth.js credentials authentication (email and password). It does not require Google OAuth configuration. A user account must already exist in MongoDB with a bcrypt-hashed password to sign in.

After saving `.env.local`, start the web app from the `web` directory:

```powershell
npm run dev
```

Open `http://localhost:3000`. Restart the development server after changing environment values.
