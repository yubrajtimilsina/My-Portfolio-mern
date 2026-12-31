# Yubraj Timilsina - Portfolio

This repository contains a React portfolio in `client/` and an Express server
that serves the built site and handles the contact form.

## Requirements

- Node.js 18 or newer
- npm

## Run the production app

From the repository root:

```powershell
npm install
npm --prefix client install
npm run build
npm start
```

Open <http://localhost:8080>. The server uses port `8080` by default; set
`PORT` in the root `.env` file to change it.

## Run in development

Install dependencies as above. In one terminal, start the Express server:

```powershell
npm start
```

In another terminal, start the React development server:

```powershell
npm run client
```

Open <http://localhost:3000>. The React development server proxies API requests
to Express on port `8080`.

## Contact form email

The contact form sends email through Gmail. Configure `EMAIL_USER` and
`EMAIL_PASS` in the root `.env` file (use a Gmail app password for `EMAIL_PASS`).
The server also accepts the existing `EMAIL` and `EMAIL_PASSWORD` variable
names. Email credentials are only needed to send contact-form messages.

## Tests

Run the client tests from the repository root:

```powershell
npm test
```
