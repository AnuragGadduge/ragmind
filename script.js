// State management
let tasks = [];
let currentFilter = 'all';
let watchId = null;
let userLocation = null;

// DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const toggleFormBtn = document.getElementById('toggleFormBtn');
const expandedForm = document.getElementById('expandedForm');
const saveExpandedBtn = document.getElementById('saveExpandedBtn');
const cancelExpandedBtn = document.getElementById('cancelExpandedBtn');

const taskDate = document.getElementById('taskDate');
const taskTime = document.getElementById('taskTime');
const taskLocation = document.getElementById('taskLocation');
const taskReminder = document.getElementById('taskReminder');

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
    startGeolocation();
    checkTimeReminders();
    setupReminderCheck();
    requestNotificationPermission();
});

// Request notification permission
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// Show notification
function showNotification(title, body, icon = '') {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: icon,
            badge: '/favicon.ico'
        });
    }
    
    // Also show alert as fallback
    alert(`🔔 ${title}\n${body}`);
}

// Toggle expanded form
toggleFormBtn.addEventListener('click', () => {
    if (expandedForm.style.display === 'none') {
        expandedForm.style.display = 'block';
        toggleFormBtn.textContent = '⬆️';
    } else {
        expandedForm.style.display = 'none';
        toggleFormBtn.textContent = '⚙️';
    }
});

// Cancel expanded form
cancelExpandedBtn.addEventListener('click', () => {
    expandedForm.style.display = 'none';
    toggleFormBtn.textContent = '⚙️';
    clearExpandedForm();
});

// Save expanded form
saveExpandedBtn.addEventListener('click', () => {
    addTaskWithDetails();
});

// Clear expanded form
function clearExpandedForm() {
    taskDate.value = '';
    taskTime.value = '';
    taskLocation.value = '';
    taskReminder.value = 'none';
}

// Add task on button click
addBtn.addEventListener('click', () => {
    const isExpanded = expandedForm.style.display !== 'none';
    if (isExpanded) {
        addTaskWithDetails();
    } else {
        addTask();
    }
});

// Add task on Enter key press
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const isExpanded = expandedForm.style.display !== 'none';
        if (isExpanded) {
            addTaskWithDetails();
        } else {
            addTask();
        }
    }
});

// Filter button event listeners
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Clear completed tasks
clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        taskInput.style.animation = 'shake 0.5s';
        setTimeout(() => taskInput.style.animation = '', 500);
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.unshift(newTask);
    taskInput.value = '';
    saveTasks();
    renderTasks();
}

// Function to add task with details
function addTaskWithDetails() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        taskInput.style.animation = 'shake 0.5s';
        setTimeout(() => taskInput.style.animation = '', 500);
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString(),
        date: taskDate.value || null,
        time: taskTime.value || null,
        location: taskLocation.value.trim() || null,
        reminder: taskReminder.value || 'none',
        reminderTriggered: false
    };
    
    tasks.unshift(newTask);
    taskInput.value = '';
    clearExpandedForm();
    expandedForm.style.display = 'none';
    toggleFormBtn.textContent = '⚙️';
    saveTasks();
    renderTasks();
}

// Function to toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Function to delete a task
function deleteTask(id) {
    const taskElement = document.querySelector(`[data-task-id="${id}"]`);
    if (taskElement) {
        taskElement.classList.add('removing');
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }, 300);
    }
}

// Function to edit a task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    const taskItem = document.querySelector(`[data-task-id="${id}"]`);
    const taskText = taskItem.querySelector('.task-text');
    const taskActions = taskItem.querySelector('.task-actions');
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'task-input';
    input.value = task.text;
    
    taskText.style.display = 'none';
    taskText.after(input);
    input.focus();
    input.select();
    
    taskActions.innerHTML = `
        <button class="task-btn save-btn" onclick="saveTask(${id}, this)">✓</button>
        <button class="task-btn cancel-btn" onclick="cancelEdit(${id})">✕</button>
    `;
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveTask(id, taskActions.querySelector('.save-btn'));
        }
    });
}

// Function to save edited task
function saveTask(id, btn) {
    const taskItem = document.querySelector(`[data-task-id="${id}"]`);
    const input = taskItem.querySelector('.task-input');
    const taskText = taskItem.querySelector('.task-text');
    const newText = input.value.trim();
    
    if (newText === '') {
        deleteTask(id);
        return;
    }
    
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.text = newText;
        saveTasks();
    }
    
    taskText.textContent = newText;
    taskText.style.display = '';
    input.remove();
    
    const taskActions = btn.closest('.task-actions');
    taskActions.innerHTML = `
        <button class="task-btn edit-btn" onclick="editTask(${id})">✏️</button>
        <button class="task-btn delete-btn" onclick="deleteTask(${id})">🗑️</button>
    `;
}

// Function to cancel editing
function cancelEdit(id) {
    const taskItem = document.querySelector(`[data-task-id="${id}"]`);
    const taskText = taskItem.querySelector('.task-text');
    const input = taskItem.querySelector('.task-input');
    const taskActions = taskItem.querySelector('.task-actions');
    
    taskText.style.display = '';
    input.remove();
    
    taskActions.innerHTML = `
        <button class="task-btn edit-btn" onclick="editTask(${id})">✏️</button>
        <button class="task-btn delete-btn" onclick="deleteTask(${id})">🗑️</button>
    `;
}

// Function to render tasks based on current filter
function renderTasks() {
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });
    
    taskList.innerHTML = '';
    
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
        filteredTasks.forEach(task => {
            const taskItem = createTaskElement(task);
            taskList.appendChild(taskItem);
        });
    }
    
    const activeTasks = tasks.filter(t => !t.completed).length;
    taskCount.textContent = `${activeTasks} ${activeTasks === 1 ? 'task' : 'tasks'} remaining`;
}

// Function to create a task element
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-task-id', task.id);
    
    let metaHtml = '';
    const metaItems = [];
    
    if (task.date) {
        const formattedDate = new Date(task.date).toLocaleDateString();
        metaItems.push(`<span class="task-meta-item"><span class="icon">📅</span> ${formattedDate}</span>`);
    }
    
    if (task.time) {
        metaItems.push(`<span class="task-meta-item"><span class="icon">🕐</span> ${task.time}</span>`);
    }
    
    if (task.location) {
        metaItems.push(`<span class="task-meta-item"><span class="icon">📍</span> ${escapeHtml(task.location)}</span>`);
    }
    
    if (task.reminder && task.reminder !== 'none') {
        const reminderText = task.reminder === 'time' ? 'Time' : 'Location';
        metaItems.push(`<span class="task-meta-item"><span class="icon">🔔</span> ${reminderText}</span>`);
    }
    
    if (metaItems.length > 0) {
        metaHtml = `<div class="task-meta">${metaItems.join('')}</div>`;
    }
    
    li.innerHTML = `
        <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''} 
            onchange="toggleTask(${task.id})"
        >
        <div class="task-content">
            <span class="task-text">${escapeHtml(task.text)}</span>
            ${metaHtml}
        </div>
        <div class="task-actions">
            <button class="task-btn edit-btn" onclick="editTask(${task.id})" title="Edit">✏️</button>
            <button class="task-btn delete-btn" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
        </div>
    `;
    
    return li;
}

// Geolocation functions
function startGeolocation() {
    if ('geolocation' in navigator) {
        // Get initial position
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                checkLocationReminders();
            },
            (error) => {
                console.log('Geolocation error:', error.message);
            }
        );
        
        // Watch position
        watchId = navigator.geolocation.watchPosition(
            (position) => {
                userLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                checkLocationReminders();
            },
            (error) => {
                console.log('Geolocation error:', error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 10000
            }
        );
    } else {
        console.log('Geolocation is not supported by your browser');
    }
}

// Location database (real-world implementation would use a proper geocoding API)
const locationDatabase = {
    'office': { latitude: 37.7749, longitude: -122.4194 },
    'home': { latitude: 37.7849, longitude: -122.4094 },
    'park': { latitude: 37.7694, longitude: -122.4862 },
    'gym': { latitude: 37.7849, longitude: -122.4094 },
    'school': { latitude: 37.8749, longitude: -122.2694 }
};

// Check location-based reminders
function checkLocationReminders() {
    if (!userLocation) return;
    
    tasks.forEach(task => {
        if (task.completed || task.reminder !== 'location' || !task.location || task.reminderTriggered) {
            return;
        }
        
        const locationName = task.location.toLowerCase();
        const targetLocation = locationDatabase[locationName];
        
        if (targetLocation) {
            const distance = calculateDistance(
                userLocation.latitude,
                userLocation.longitude,
                targetLocation.latitude,
                targetLocation.longitude
            );
            
            // Trigger reminder if within 500 meters
            if (distance <= 0.5) {
                task.reminderTriggered = true;
                showNotification(
                    '📍 Location Reminder',
                    `You're near ${task.location}! Don't forget: ${task.text}`,
                    ''
                );
                saveTasks();
            }
        }
    });
}

// Calculate distance between two coordinates (in km)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

// Check time-based reminders
function checkTimeReminders() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM format
    const currentDate = now.toISOString().split('T')[0]; // YYYY-MM-DD format
    
    tasks.forEach(task => {
        if (task.completed || !task.reminder || task.reminder !== 'time' || !task.date || !task.time || task.reminderTriggered) {
            return;
        }
        
        // Check if it's the right date
        if (task.date === currentDate) {
            // Check if it's the right time (within 1 minute window)
            if (task.time === currentTime) {
                task.reminderTriggered = true;
                showNotification(
                    '⏰ Time Reminder',
                    `It's time for: ${task.text}`,
                    ''
                );
                saveTasks();
            }
        }
    });
}

// Setup reminder check interval
function setupReminderCheck() {
    // Check every minute for time-based reminders
    setInterval(checkTimeReminders, 60000);
    
    // Check location every 30 seconds
    setInterval(checkLocationReminders, 30000);
}

// Function to save tasks to localStorage
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Function to load tasks from localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add shake animation for empty input
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// ========================================
// NEW RAGMIND FEATURES START HERE
// ========================================

// Landing Screen Animation
const landingScreen = document.getElementById('landingScreen');
const mainApp = document.getElementById('mainApp');

if (landingScreen) {
    setTimeout(() => {
        landingScreen.style.opacity = '0';
        setTimeout(() => {
            landingScreen.style.display = 'none';
            mainApp.style.display = 'block';
            mainApp.style.animation = 'fadeIn 0.5s ease-in';
        }, 300);
    }, 2000);
}

// Motivational Quotes
const quotes = [
    "You don't have to be great to start, but you have to start to be great! ✨",
    "The way to get started is to quit talking and begin doing! 💪",
    "Innovation distinguishes between a leader and a follower! 🚀",
    "The only way to do great work is to love what you do! ❤️",
    "Your limitation—it's only your imagination! 🌟"
];

const quoteBanner = document.getElementById('quoteBanner');
const quoteText = document.getElementById('quoteText');
const closeQuote = document.getElementById('closeQuote');

function showRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteText.textContent = randomQuote;
    quoteBanner.style.display = 'flex';
    setTimeout(() => quoteBanner.style.display = 'none', 8000);
}

if (closeQuote) {
    closeQuote.addEventListener('click', () => {
        quoteBanner.style.display = 'none';
    });
}

// Show quote on load
setTimeout(showRandomQuote, 2500);

// Confetti Animation
const confettiCanvas = document.getElementById('confettiCanvas');
if (confettiCanvas) {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    confettiCanvas.style.position = 'fixed';
    confettiCanvas.style.top = 0;
    confettiCanvas.style.left = 0;
    confettiCanvas.style.pointerEvents = 'none';
    confettiCanvas.style.zIndex = 9999;
}

function createConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    const particles = [];
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];
    
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * confettiCanvas.width,
            y: -20,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 5 + 2
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.rect(p.x, p.y, p.size, p.size);
            ctx.fill();
            p.x += p.vx;
            p.y += p.vy;
        }
        if (particles.some(p => p.y < confettiCanvas.height)) {
            requestAnimationFrame(animate);
        }
    }
    animate();
}

// Override toggleTask to add confetti
const originalToggleTask = toggleTask;
toggleTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task && !task.completed) {
        originalToggleTask(id);
        createConfetti();
        setTimeout(showRandomQuote, 500);
    } else {
        originalToggleTask(id);
    }
};

// Theme Switcher
const themeButtons = document.querySelectorAll('.theme-btn');
if (themeButtons.length > 0) {
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            document.body.className = `theme-${theme}`;
            localStorage.setItem('ragmind-theme', theme);
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('ragmind-theme') || 'gradient';
    document.body.className = `theme-${savedTheme}`;
    themeButtons.forEach(btn => {
        if (btn.dataset.theme === savedTheme) btn.classList.add('active');
    });
}

// Pomodoro Timer
let pomodoroInterval = null;
let pomodoroTime = 25 * 60;
let isPomodoroRunning = false;
let isBreakTime = false;

const pomodoroBtn = document.getElementById('pomodoroBtn');
const pomodoroPanel = document.getElementById('pomodoroPanel');
const pomodoroDisplay = document.getElementById('pomodoroDisplay');
const pomodoroStatus = document.getElementById('pomodoroStatus');
const pomodoroStart = document.getElementById('pomodoroStart');
const pomodoroPause = document.getElementById('pomodoroPause');
const pomodoroReset = document.getElementById('pomodoroReset');

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updatePomodoroDisplay() {
    pomodoroDisplay.textContent = formatTime(pomodoroTime);
}

function startPomodoro() {
    if (!isPomodoroRunning) {
        isPomodoroRunning = true;
        pomodoroInterval = setInterval(() => {
            pomodoroTime--;
            updatePomodoroDisplay();
            if (pomodoroTime <= 0) {
                clearInterval(pomodoroInterval);
                if (!isBreakTime) {
                    pomodoroTime = 5 * 60;
                    isBreakTime = true;
                    pomodoroStatus.textContent = 'Break Time!';
                    showNotification('🍅 Pomodoro', 'Time for a break!', '');
                    setTimeout(() => {
                        isPomodoroRunning = false;
                        startPomodoro();
                    }, 1000);
                } else {
                    pomodoroTime = 25 * 60;
                    isBreakTime = false;
                    isPomodoroRunning = false;
                    pomodoroStatus.textContent = 'Focus Session';
                    showNotification('✅ Pomodoro', 'Session complete!', '');
                }
            }
        }, 1000);
    }
}

function pausePomodoro() {
    isPomodoroRunning = false;
    clearInterval(pomodoroInterval);
}

function resetPomodoro() {
    isPomodoroRunning = false;
    clearInterval(pomodoroInterval);
    pomodoroTime = 25 * 60;
    isBreakTime = false;
    pomodoroStatus.textContent = 'Focus Session';
    updatePomodoroDisplay();
}

if (pomodoroBtn && pomodoroPanel) {
    pomodoroBtn.addEventListener('click', () => {
        pomodoroPanel.style.display = pomodoroPanel.style.display === 'none' ? 'block' : 'none';
        pomodoroBtn.classList.toggle('active');
    });
}

if (pomodoroStart) pomodoroStart.addEventListener('click', startPomodoro);
if (pomodoroPause) pomodoroPause.addEventListener('click', pausePomodoro);
if (pomodoroReset) pomodoroReset.addEventListener('click', resetPomodoro);
updatePomodoroDisplay();

// Voice Input
const voiceBtn = document.getElementById('voiceBtn');
const voiceInputBtn = document.getElementById('voiceInputBtn');
const voiceIndicator = document.getElementById('voiceIndicator');

let recognition = null;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
        if (voiceIndicator) voiceIndicator.style.display = 'flex';
    };
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (taskInput) taskInput.value = transcript;
        if (voiceIndicator) voiceIndicator.style.display = 'none';
    };
    
    recognition.onerror = () => {
        if (voiceIndicator) voiceIndicator.style.display = 'none';
        alert('Voice recognition error. Please try again.');
    };
    
    recognition.onend = () => {
        if (voiceIndicator) voiceIndicator.style.display = 'none';
    };
}

function startVoiceInput() {
    if (recognition) {
        recognition.start();
    } else {
        alert('Speech recognition not supported in this browser.');
    }
}

if (voiceBtn) voiceBtn.addEventListener('click', startVoiceInput);
if (voiceInputBtn) voiceInputBtn.addEventListener('click', startVoiceInput);

// Smart Suggestions
const suggestionsBtn = document.getElementById('suggestionsBtn');
const suggestionsPanel = document.getElementById('suggestionsPanel');
const suggestionsList = document.getElementById('suggestionsList');

function generateSuggestions() {
    if (!suggestionsList) return;
    
    const completedTasks = tasks.filter(t => t.completed);
    if (completedTasks.length === 0) {
        suggestionsList.innerHTML = '<p style="text-align:center;color:#999;">Complete some tasks to see suggestions!</p>';
        return;
    }
    
    // Analyze completed tasks and suggest similar patterns
    const commonWords = {};
    completedTasks.forEach(task => {
        const words = task.text.toLowerCase().split(/\s+/);
        words.forEach(word => {
            if (word.length > 3) {
                commonWords[word] = (commonWords[word] || 0) + 1;
            }
        });
    });
    
    const suggestions = [];
    tasks.forEach(task => {
        if (!task.completed) {
            const words = task.text.toLowerCase().split(/\s+/);
            const score = words.reduce((sum, word) => sum + (commonWords[word] || 0), 0);
            if (score > 0) {
                suggestions.push({ task, score });
            }
        }
    });
    
    suggestions.sort((a, b) => b.score - a.score);
    
    suggestionsList.innerHTML = '';
    suggestions.slice(0, 5).forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = item.task.text;
        div.onclick = () => {
            taskInput.value = item.task.text;
            suggestionsPanel.style.display = 'none';
        };
        suggestionsList.appendChild(div);
    });
}

if (suggestionsBtn && suggestionsPanel) {
    suggestionsBtn.addEventListener('click', () => {
        generateSuggestions();
        suggestionsPanel.style.display = suggestionsPanel.style.display === 'none' ? 'block' : 'none';
        suggestionsBtn.classList.toggle('active');
    });
}

// Map View
const mapBtn = document.getElementById('mapBtn');
const mapPanel = document.getElementById('mapPanel');
const mapContainer = document.getElementById('mapContainer');

let map = null;

if (mapBtn && mapPanel && mapContainer && typeof L !== 'undefined') {
    mapBtn.addEventListener('click', () => {
        if (mapPanel.style.display === 'none') {
            mapPanel.style.display = 'block';
            mapBtn.classList.add('active');
            
            if (!map) {
                map = L.map(mapContainer).setView([37.7749, -122.4194], 10);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
            }
            
            // Add markers for tasks with locations
            map.eachLayer(layer => {
                if (layer instanceof L.Marker) map.removeLayer(layer);
            });
            
            tasks.forEach(task => {
                if (task.location && !task.completed) {
                    const locationName = task.location.toLowerCase();
                    const locationCoords = {
                        'office': [37.7749, -122.4194],
                        'home': [37.7849, -122.4094],
                        'park': [37.7694, -122.4862],
                        'gym': [37.7849, -122.4094],
                        'school': [37.8749, -122.2694]
                    };
                    
                    const coords = locationCoords[locationName];
                    if (coords) {
                        L.marker(coords).addTo(map).bindPopup(`<b>${task.text}</b><br>${task.location}`);
                    }
                }
            });
        } else {
            mapPanel.style.display = 'none';
            mapBtn.classList.remove('active');
        }
    });
} else if (mapBtn && mapPanel) {
    mapBtn.addEventListener('click', () => {
        mapPanel.style.display = mapPanel.style.display === 'none' ? 'block' : 'none';
        mapBtn.classList.toggle('active');
        if (mapPanel.style.display === 'block') {
            mapContainer.innerHTML = '<p style="text-align:center;color:#999;padding:20px;">Map feature requires Leaflet.js to be loaded.</p>';
        }
    });
}

// Mood Filter
const moodFilterButtons = document.querySelectorAll('.mood-filter-btn');
let currentMoodFilter = 'any';

moodFilterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentMoodFilter = btn.dataset.mood;
        moodFilterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks();
    });
});

// Update renderTasks to include mood filter
const originalRenderTasks = renderTasks;
renderTasks = function() {
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') if (task.completed) return false;
        if (currentFilter === 'completed') if (!task.completed) return false;
        if (currentMoodFilter !== 'any') {
            if (!task.mood || task.mood !== currentMoodFilter) return false;
        }
        return true;
    });
    
    taskList.innerHTML = '';
    
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
        filteredTasks.forEach(task => {
            const taskItem = createTaskElement(task);
            taskList.appendChild(taskItem);
        });
    }
    
    const activeTasks = tasks.filter(t => !t.completed).length;
    taskCount.textContent = `${activeTasks} ${activeTasks === 1 ? 'task' : 'tasks'} remaining`;
};

// Update createTaskElement to show category and priority
const originalCreateTaskElement = createTaskElement;
createTaskElement = function(task) {
    const li = document.createElement('li');
    const isHighPriority = task.priority === 'high';
    const classes = ['task-item', task.completed ? 'completed' : '', isHighPriority ? 'priority-high' : ''].filter(Boolean).join(' ');
    li.className = classes;
    li.setAttribute('data-task-id', task.id);
    
    let metaHtml = '';
    const metaItems = [];
    
    if (task.category) {
        metaItems.push(`<span class="category-badge category-${task.category}">${task.category}</span>`);
    }
    
    if (task.priority) {
        metaItems.push(`<span class="priority-badge priority-${task.priority}">${task.priority}</span>`);
    }
    
    if (task.date) {
        const formattedDate = new Date(task.date).toLocaleDateString();
        metaItems.push(`<span class="task-meta-item"><span class="icon">📅</span> ${formattedDate}</span>`);
    }
    
    if (task.time) {
        metaItems.push(`<span class="task-meta-item"><span class="icon">🕐</span> ${task.time}</span>`);
    }
    
    if (task.location) {
        metaItems.push(`<span class="task-meta-item"><span class="icon">📍</span> ${escapeHtml(task.location)}</span>`);
    }
    
    if (metaItems.length > 0) {
        metaHtml = `<div class="task-meta">${metaItems.join('')}</div>`;
    }
    
    li.innerHTML = `
        <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''} 
            onchange="toggleTask(${task.id})"
        >
        <div class="task-content">
            <span class="task-text">${escapeHtml(task.text)}</span>
            ${metaHtml}
        </div>
        <div class="task-actions">
            <button class="task-btn edit-btn" onclick="editTask(${task.id})" title="Edit">✏️</button>
            <button class="task-btn delete-btn" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
        </div>
    `;
    
    return li;
};

// Update addTaskWithDetails to include new fields
const originalAddTaskWithDetails = addTaskWithDetails;
addTaskWithDetails = function() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        taskInput.style.animation = 'shake 0.5s';
        setTimeout(() => taskInput.style.animation = '', 500);
        return;
    }
    
    const taskCategory = document.getElementById('taskCategory');
    const taskPriority = document.getElementById('taskPriority');
    const taskMood = document.getElementById('taskMood');
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString(),
        date: taskDate.value || null,
        time: taskTime.value || null,
        location: taskLocation.value.trim() || null,
        reminder: taskReminder.value || 'none',
        reminderTriggered: false,
        category: taskCategory ? taskCategory.value : null,
        priority: taskPriority ? taskPriority.value : 'medium',
        mood: taskMood ? taskMood.value : 'any'
    };
    
    tasks.unshift(newTask);
    taskInput.value = '';
    clearExpandedForm();
    expandedForm.style.display = 'none';
    toggleFormBtn.textContent = '⚙️';
    saveTasks();
    renderTasks();
};

// Update clearExpandedForm
const originalClearExpandedForm = clearExpandedForm;
clearExpandedForm = function() {
    taskDate.value = '';
    taskTime.value = '';
    taskLocation.value = '';
    taskReminder.value = 'none';
    const taskCategory = document.getElementById('taskCategory');
    const taskPriority = document.getElementById('taskPriority');
    const taskMood = document.getElementById('taskMood');
    if (taskCategory) taskCategory.value = 'work';
    if (taskPriority) taskPriority.value = 'low';
    if (taskMood) taskMood.value = 'any';
};
