# 🚀 Quick Start Guide

## **The Error You're Seeing**

If you see `localhost:8080` error, it's because VS Code is trying to launch a server that doesn't exist yet.

## **Solution 1: Start the Server (Recommended)**

Open a terminal in this directory and run:

**Windows:**
```batch
npm start
```
OR double-click `start.bat`

**Mac/Linux:**
```bash
npm start
```
OR run `chmod +x start.sh && ./start.sh`

Then visit: **http://localhost:8080**

## **Solution 2: Open Directly in Browser**

1. Find `index.html` in your file explorer
2. Double-click it to open in your default browser
3. Works instantly! ✅

## **Solution 3: Use VS Code Launch**

1. Press `F5` or go to **Run > Start Debugging**
2. Choose **"Launch App with Server"**
3. VS Code will start the server and open Chrome automatically

## **Which Method to Use?**

- **Solution 1**: Best for development, testing location features
- **Solution 2**: Quickest, simplest
- **Solution 3**: Easiest for debugging

## **Troubleshooting**

**Port 8080 already in use?**
- Change port in `server.js` (line 5) from `8080` to something else like `3000`
- Or run: `PORT=3000 node server.js`

**No Node.js installed?**
- Download from: https://nodejs.org/
- OR just use Solution 2 (direct file opening)

**Location reminders not working?**
- Make sure you allow location permissions when prompted
- Location features work best with HTTPS or localhost

---

**Need help?** Check `README.md` for more details.

