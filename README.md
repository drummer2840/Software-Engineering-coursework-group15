# Houdini Chat

The frontend uses Create React App. Run the Express backend from the
`Backend` branch in a separate checkout so both branches are available at once.

## Backend

Open a terminal in the backend checkout and run:

```sh
cd "backend development"
npm install --no-save express cors
node server.js
```

Express listens on port 3000.

## Frontend

Open a second terminal in the `Frontend` checkout and run:

```sh
npm ci
npm start
```

Open http://localhost:3001. Send a question, then use the header links to
open About and Gallery. To connect to a different backend, set
`REACT_APP_BACKEND_URL` in `.env.development.local` and restart the frontend.

Run `npm test -- --watchAll=false` to check the chat screen and navigation
links. Run `npm run build` to create the production files.

## Gallery photos

The branch includes the curtain and stamp. Copy the original gallery JPGs
into `public/gallery/` using these filenames:

`showposter.jpg`, `upsidedown.jpg`, `cuffs.jpg`, `portrait.jpg`,
`chained.jpg`, `trapped.jpg`, `tied.jpg`, and `water.jpg`.

The gallery shows the stamp and any of those files that are available.
