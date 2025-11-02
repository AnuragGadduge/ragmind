# 🧠 RAGmind - Your Intelligent Task Companion

**An advanced, intelligent task management app with AI-powered suggestions, Pomodoro timer, voice input, location tracking, and beautiful theming.**

![RAGmind](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

### 🎯 Intelligent Features
- 🧠 **Smart Task Suggestions** - AI analyzes completed tasks to recommend similar ones
- 🎤 **Voice Input** - Add tasks using Web Speech API
- 🍅 **Pomodoro Timer** - 25-min focus + 5-min break cycles
- 🗺️ **Map View** - Visualize all location-based tasks with interactive map
- 📊 **Smart Priority Visualization** - Pulsing glow for urgent tasks
- 🎭 **Mood Filter** - Filter tasks by energy level (Low, Focused, Creative)

### 📋 Core Functionality
- ✅ **Add Tasks** - Quick text input or detailed form
- ✅ **Custom Categories** - Work, Study, Personal, Health (color-coded)
- ✅ **Priority Levels** - Low, Medium, High with visual indicators
- ✅ **Edit & Delete** - Inline editing and deletion
- ✅ **Filter Views** - All, Active, Completed
- ✅ **Smart Search** - Find tasks quickly

### 🔔 Advanced Reminders
- 📅 **Date & Time** - Set specific dates and times
- 📍 **Location Tracking** - Add location to any task
- ⏰ **Time Reminders** - Browser notifications at specified times
- 🎯 **Location Reminders** - Alerts when you reach certain locations
- 🔐 **Notification System** - Desktop notifications + alerts

### 🎨 Beautiful UI/UX
- 🌈 **3 Themes** - Light, Dark, and Gradient modes
- 💾 **Theme Persistence** - Your preference saved in localStorage
- ✨ **Smooth Animations** - Slide-in, fade, pulse effects
- 📱 **Fully Responsive** - Works on all devices
- 🎊 **Confetti Celebrations** - Confetti on task completion
- 💬 **Motivational Quotes** - Inspirational messages
- 🚀 **Landing Screen** - Beautiful animated intro

## 🚀 Quick Start

### Option 1: Direct Browser (Simplest!)
```bash
# Just open index.html in your browser!
```

### Option 2: Local Server (Recommended)
```bash
npm start
# or
node server.js
# Then visit: http://localhost:8080
```

### Option 3: GitHub Pages
Visit: https://AnuragGadduge.github.io/ragmind/

## 📖 Usage Guide

### Basic Task Creation
1. Type task in input field
2. Press Enter or click "Add"
3. Done! ✨

### Advanced Task Setup
1. Click **⚙️** to expand form
2. Add Date, Time, Location
3. Select Category (Work/Study/Personal/Health)
4. Set Priority (Low/Medium/High)
5. Choose Mood (Low Energy/Focused/Creative)
6. Set Reminder (None/Time/Location)
7. Save! 🎉

### Smart Features
- **🍅 Pomodoro**: Click 🍅 button for focus timer
- **🎤 Voice**: Click 🎤 to add tasks with voice
- **💡 Suggestions**: Click 💡 for AI-powered suggestions
- **🗺️ Map**: Click 🗺️ to see all task locations
- **🌈 Themes**: Click ☀️/🌈/🌙 to switch themes

### Mood-Based Filtering
- **😴 Low Energy** - Filter easy, quick tasks
- **🎯 Focused** - Tasks requiring concentration
- **✨ Creative** - Tasks for creative work

## 🎯 Feature Highlights

### 🧠 Smart Suggestions
```javascript
// AI analyzes your completed tasks
// Finds patterns and word frequencies
// Recommends tasks with similar context
```

### 🍅 Pomodoro Timer
- 25-minute focused work sessions
- 5-minute breaks
- Auto-notifications
- Progress tracking

### 🗺️ Location Intelligence
- Interactive map with Leaflet.js
- OpenStreetMap integration
- Visual task pins
- Click to see details

### 🎨 Theme System
- **Light** ☀️ - Clean and bright
- **Gradient** 🌈 - Vibrant colors
- **Dark** 🌙 - Easy on eyes
- Auto-saves your preference

### 🎤 Voice Recognition
- Web Speech API
- One-click activation
- Real-time transcription
- Works in Chrome/Edge

## 💻 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Animations, themes, responsive
- **JavaScript ES6+** - Pure vanilla JS
- **Leaflet.js** - Map integration
- **Web Speech API** - Voice input
- **Canvas API** - Confetti animation
- **Geolocation API** - Location tracking
- **Notification API** - Alerts
- **localStorage** - Data persistence

## 🗂️ Project Structure

```
ragmind/
├── index.html           # Main app interface
├── script.js           # All functionality (1034+ lines)
├── styles.css          # Beautiful styling (900+ lines)
├── server.js           # Local development server
├── package.json        # Project metadata
├── README.md           # This file
├── RAGMIND_FEATURES.md # Complete feature list
├── START_HERE.txt      # Quick upload guide
└── .gitignore          # Git ignore rules
```

## 🌐 Browser Compatibility

| Browser      | Support | Notes                          |
|--------------|---------|--------------------------------|
| Chrome/Edge  | ✅ Full | All features work perfectly     |
| Firefox      | ✅ Full | All features work              |
| Safari       | ⚠️ Partial | Voice input limited           |
| Opera        | ✅ Full | All features work              |
| Mobile       | ✅ Full | Fully responsive               |

## 🔒 Permissions Required

1. **Location** - For location-based reminders
2. **Notifications** - For task alerts
3. **Microphone** - For voice input (optional)

## 📊 Project Stats

- **Lines of Code**: 2,000+
- **Features**: 11+ major features
- **File Size**: ~100KB (lightweight!)
- **Dependencies**: Minimal
- **Performance**: Fast & responsive

## 🎨 Screenshots

*Beautiful landing screen with animated logo*  
*Smart suggestions panel*  
*Interactive map view*  
*Pomodoro timer interface*  
*Theme switcher*  
*Task list with categories*

## 🚀 Deployment

### GitHub Pages
1. Push to GitHub
2. Enable Pages in Settings
3. Select `main` branch
4. Done!

### Netlify/Vercel
1. Connect repository
2. Auto-deploy
3. SSL included

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit PRs

## 📝 License

MIT License - Feel free to use for personal or commercial projects!

## 🙏 Acknowledgments

- Leaflet.js for map functionality
- OpenStreetMap for tiles
- Web Speech API for voice recognition

---

**Made with ❤️ by Anurag Gadduge**

**Visit**: https://github.com/AnuragGadduge/ragmind

---

**Start your productive journey with RAGmind! 🧠✨**
