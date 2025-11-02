# 📝 Advanced To-Do List App

A modern, user-friendly to-do list application with **date/time tracking**, **location-based reminders**, and **proximity detection**. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Quickly add new tasks with the input field
- ✅ **Delete Tasks** - Remove tasks you no longer need
- ✅ **Complete Tasks** - Mark tasks as done with checkboxes
- ✅ **Edit Tasks** - Modify existing tasks inline
- ✅ **Filter Tasks** - View all, active, or completed tasks
- ✅ **Clear Completed** - Remove all completed tasks at once
- ✅ **Task Counter** - See how many tasks are remaining

### Advanced Features
- 📅 **Date & Time** - Set specific dates and times for your tasks
- 📍 **Location Tracking** - Add location information to tasks
- ⏰ **Time Reminders** - Get notified at specific times
- 🔔 **Location Reminders** - Receive alerts when you reach certain locations
- 🎯 **Proximity Detection** - Automatic geofencing with 500m radius
- 🔐 **Notification System** - Browser notifications + alerts
- 📋 **Smart Metadata** - View all task details at a glance

### User Experience
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- 💾 **Data Persistence** - Tasks are saved in localStorage
- ⚡ **Smooth Animations** - Slide-in, fade, and shake effects
- 🎯 **Interactive Feedback** - Visual cues for all actions
- 🔍 **Empty State** - Helpful message when no tasks exist
- ⚙️ **Expandable Form** - Add detailed information with one click

## 🚀 Getting Started

### Option 1: Direct File Opening
1. Simply open `index.html` in any modern web browser
2. Allow location permissions when prompted for location-based reminders
3. Allow notifications for reminder alerts
4. No installation or dependencies required!

### Option 2: Using Local Server (Recommended for Testing)
1. Install Node.js (if not already installed)
2. Open terminal in the project directory
3. Run `npm start` or `node server.js`
4. Open browser to `http://localhost:8080`
5. Allow location and notification permissions

## 📋 How to Use

### Adding Basic Tasks
- Type your task in the input field and click "Add Task" or press Enter
- Empty submissions will show a shake animation

### Adding Detailed Tasks
1. Click the **⚙️** button to expand the detailed form
2. Fill in optional fields:
   - **📅 Date** - Select a specific date
   - **🕐 Time** - Set a specific time
   - **📍 Location** - Enter a location name (e.g., Office, Home, Park, Gym)
   - **🔔 Reminder** - Choose reminder type:
     - **None** - No reminders
     - **At Time** - Get notified at the specified date/time
     - **At Location** - Get notified when you're near the location
3. Click **Save** to add the task
4. Click **Cancel** to close without adding

### Managing Tasks
- **Complete**: Click the checkbox to mark a task as done
- **Edit**: Click the ✏️ button to edit a task inline
- **Delete**: Click the 🗑️ button to remove a task
- **Clear All Completed**: Click "Clear Completed" to remove all done tasks

### Filtering
- **All**: View all tasks
- **Active**: Show only incomplete tasks
- **Completed**: Show only finished tasks

### Reminders

#### Time Reminders
- Set a date and time for your task
- Select "At Time" from the reminder dropdown
- You'll receive a notification when it's time!

#### Location Reminders
- Add a location name to your task
- Select "At Location" from the reminder dropdown
- You'll be notified when you're within 500 meters of the location

**Supported Locations:**
- Office
- Home
- Park
- Gym
- School

> 💡 **Note:** Location reminders use predefined coordinates. In production, this could integrate with Google Maps API for real address conversion.

## 🎨 Design Highlights

- Beautiful purple gradient background
- Clean white card design with rounded corners
- Smooth hover effects and transitions
- Intuitive icon-based action buttons
- Responsive layout that adapts to screen size
- Professional typography and spacing
- Expandable form with smooth animations
- Rich metadata display for all task details

## 💻 Technical Details

- **Pure JavaScript** - No frameworks or libraries
- **Geolocation API** - Real-time location tracking
- **Notification API** - Browser notifications
- **LocalStorage** - Data persists between sessions
- **CSS Animations** - Smooth visual transitions
- **Mobile-First** - Fully responsive design
- **Geofencing** - Proximity detection algorithm
- **Lightweight** - Fast loading and minimal code

## 🔒 Privacy & Permissions

This app requires the following browser permissions:

1. **Location Access** - Required for location-based reminders
   - Used to track your current position
   - Only active when the app is open
   - No data is sent to external servers

2. **Notifications** - Required for reminder alerts
   - Used to show time and location reminders
   - Can be disabled in browser settings

## 🌐 Browser Support

Works on all modern browsers:
- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari (iOS 10+)
- ✅ Edge
- ✅ Opera

**Note:** Location and notification features require HTTPS in production (or localhost for development).

## 🚧 Future Enhancements

Potential features for future versions:
- 🔗 Google Maps integration for real address conversion
- 📱 Progressive Web App (PWA) support
- 🔄 Cloud sync across devices
- 📊 Task analytics and statistics
- 🏷️ Tags and categories
- 👥 Sharing and collaboration
- 📂 Task lists and projects

## 🐛 Known Limitations

1. **Location Coordinates** - Currently uses a hardcoded location database
2. **Geofencing** - Proximity detection only works when app is open
3. **Notifications** - Browser notifications may not work on all mobile browsers
4. **Data Storage** - localStorage has size limitations (5-10MB)

## 📝 License

Free to use and modify for personal or commercial projects.

---

**Enjoy staying organized! 🎉**
