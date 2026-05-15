# Dharmik Barot Portfolio

Premium static portfolio for Dharmik Barot, AI/ML Engineer and Founder & CEO of Nexora.

## Run Locally

Install Node.js first, then run:

```powershell
npm install
npm run dev
```

If PowerShell blocks `npm`, use the Windows command file:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite, usually:

```text
http://127.0.0.1:5173/
```

## Build

```powershell
npm run build
```

The production files will be generated in `dist/`.

## Free GitHub Pages Deploy

1. Create a new public repository on GitHub.
2. Upload or push the project files to the repository. Do not upload `node_modules`, `dist`, `verification-*.png`, or `dev-server.*`.
3. In the repository, go to `Settings`.
4. Open `Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Select branch `main` and folder `/root`.
7. Save.
8. Wait for the green deployment message.
9. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/`.

You do not need to upload `node_modules` or `dist` for this simple GitHub Pages method.
