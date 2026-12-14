# Three Whisk Bakery

A responsive bakery storefront and staff admin built with React 18, Vite, Express, and MongoDB.

## Requirements

- Node.js 20+
- MongoDB connection string
- Cloudinary account for image uploads (optional until uploads are used)

## Setup

1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and a long, unique `JWT_SECRET`.
2. Install dependencies: `npm install`, `npm --prefix client install`, and `npm --prefix server install`.
3. In PowerShell, create the first staff account using `$env:ADMIN_EMAIL="staff@example.com"; $env:ADMIN_PASSWORD="a-long-password"; npm run seed:staff`.
4. Start the API and website with `npm run dev`. The API listens on port 5000 and Vite proxies `/api`.

The seed command requires both environment variables, hashes the password, and refuses to overwrite an existing staff account.
Inspect the live MongoDB indexes with `npm --prefix server run db:indexes` after setting `server/.env`.
Populate the three homepage bakes and their categories in MongoDB with `npm run seed:menu`. It is safe to rerun and does not overwrite existing menu edits.

## Production

Build the website with `npm run build`; serve `client/dist` through a static host and run the API with `npm start`. Configure `CLIENT_ORIGIN` to the exact storefront origin. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to enable signed image uploads.

## Performance and security notes

- The homepage is built without large client-side UI dependencies, code-splits the staff area, preloads a responsive hero image, and lazy-loads below-the-fold product images. Recent local simulated-mobile Lighthouse runs ranged from 81 to 97; some runs warned that the test CPU was slower than expected. Confirm the score against the deployed URL using PageSpeed's 4G mobile test.
- Admin routes require a short-lived JWT in the `Authorization: Bearer` header and login attempts are rate-limited. The browser currently stores JWTs in `localStorage`, and staff/admin routes do not yet have separate permissions; address both before public deployment.
- Category names and product fields are validated on the server. Product/category database indexes are declared in their Mongoose schemas.
- Upload credentials are never sent to the browser; the API issues time-limited Cloudinary signatures after authentication. Configure Cloudinary keys before uploads can be used.
