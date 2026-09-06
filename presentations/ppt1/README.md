Standard Development Server (Recommended)

  Open your terminal and run:

    cd /home/uvraj/Documents/presentations
    npm run dev
    
  • What it does: Starts the Vite development server.
  • How to open: Click or open the URL printed in the terminal (usually http://localhost:5173 or
  http://localhost:3000).
  • To stop: Press Ctrl + C in the terminal.
  ──────
  #### Option 2: Preview Pre-Built Production Files

  We have already generated the compiled production files in the dist folder. To preview them:

    cd /home/uvraj/Documents/presentations
    npm run preview
    
  • What it does: Serves the optimized production build (dist/).
  • How to open: Open the link printed in your terminal.
  ──────
  #### Option 3: Serve the Production Folder (dist/) directly

  You can also run any lightweight web server inside the compiled dist directory:

  Using Python:

    cd /home/uvraj/Documents/presentations/dist
    python3 -m http.server 8000

  Then open http://localhost:8000 in your web browser.

