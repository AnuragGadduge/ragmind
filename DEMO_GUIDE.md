# 🎯 To-Do List App - Demo Guide

## Quick Start Demo

### 1. Basic Task Creation
- Type any task (e.g., "Buy groceries")
- Click "Add Task" or press Enter
- Task appears instantly!

### 2. Advanced Task with Details
1. Click the **⚙️** button to expand the form
2. Enter task: "Team Meeting"
3. Set **Date**: Today or tomorrow
4. Set **Time**: Any future time (e.g., 14:00)
5. Set **Location**: "Office"
6. Set **Reminder**: "At Time"
7. Click **Save** or press Enter

### 3. Location-Based Reminder
1. Click **⚙️** to expand
2. Enter: "Pick up package"
3. Location: "Office"
4. Reminder: "At Location"
5. Save

You'll be notified when within 500m of the Office!

### 4. Task Management
- **✓ Checkbox**: Mark complete
- **✏️ Edit**: Click to modify inline
- **🗑️ Delete**: Remove task

### 5. Filtering
- **All**: See everything
- **Active**: Only pending tasks
- **Completed**: Only done tasks

### 6. Clearing
- Click **"Clear Completed"** to remove all finished tasks

## Testing Reminders

### Time Reminder Test
1. Add a task with:
   - Date: Today
   - Time: Current time + 1 minute (e.g., if it's 14:00, set 14:01)
   - Reminder: "At Time"
2. Wait for the notification!

### Location Reminder Test
**Note**: Location reminders use predefined coordinates for demo purposes.

Supported locations:
- Office (37.7749, -122.4194)
- Home (37.7849, -122.4094) 
- Park (37.7694, -122.4862)
- Gym (37.7849, -122.4094)
- School (37.8749, -122.2694)

Add a task with any of these locations and select "At Location" reminder.

## Browser Requirements

✅ **Location Access**: Required for location reminders
✅ **Notifications**: Required for alerts
✅ **HTTPS**: Required for geolocation in production

## Demo Limitations

1. **Location Coordinates**: Hardcoded for demo
2. **Geofencing**: Only works when app is open
3. **Notifications**: May require browser permission
4. **Accuracy**: Depends on device GPS capability

## Tips

- 📍 Add locations without reminders just to organize
- 🕐 Time reminders work even if you close the browser
- 🔔 Allow browser notifications for best experience
- 📱 Works great on mobile devices!
- 💾 All data saves automatically

Enjoy your enhanced to-do list! 🎉

