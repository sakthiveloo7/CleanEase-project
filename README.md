# CleanEase

CleanEase is a website for booking home-cleaning services.

## What you can do

- View and search cleaning services.
- Create an account and log in.
- Book a service for a date.
- View, cancel, or remove your bookings.
- Send a message using the contact form.

Contact messages are saved in MongoDB. They are not emailed.

## Tools used

- React for the website
- Node.js and Express for the server
- MongoDB for saving information

## Run on Windows

You need Node.js and a MongoDB Atlas connection string.

1. Double-click `START-WINDOWS.bat`.
2. The first time, Notepad opens `backend\.env`.
3. Replace the `MONGODB_URI` value with your Atlas connection string. Save the file and close Notepad.
4. Double-click `START-WINDOWS.bat` again.
5. Open [http://localhost:5173](http://localhost:5173).

The script starts the website and server. It also adds six sample services to MongoDB if the database has none.

### Run the parts yourself

From the project folder, copy the example settings:

```powershell
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

Open `backend\.env` and replace the example `MONGODB_URI` with your Atlas connection string. Change `JWT_SECRET` to a long random value. Then open two terminals.

In the first terminal:

```powershell
cd backend
npm install
npm run dev
```

In the second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Keep both terminals open while using the site.

## Put it online

The website can be hosted on Netlify and the server on Render.

1. Upload the project to GitHub. Do not upload `.env` files or `node_modules`.
2. On Render, create a Web Service for this repository:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Add `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL` as environment variables.
3. On Netlify, import the same repository. The root `netlify.toml` sets the frontend build.
4. In Netlify, set `VITE_API_URL` to your Render address followed by `/api`, for example `https://your-server.onrender.com/api`.
5. Copy your Netlify site address into Render's `CLIENT_URL`, then redeploy the server.
6. In MongoDB Atlas, allow the Render server to connect to your database.

Keep database passwords and `.env` files private. A free Render server may take a little time to respond after being idle.

## Current limits

- There is no admin page or online payment.
- Contact messages are saved, but no email is sent.
- The login token is stored in the browser.
