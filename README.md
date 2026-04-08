# CanBanz - Vanilla JS Kanban Board

A sleek, modern Kanban board built with Vanilla JavaScript, HTML5, and CSS3. CanBanz helps you organize your tasks with a simple drag-and-drop interface and persistent storage.

## ✨ Features

- **Drag & Drop Workspace**: Intuitively move tasks between "To Do", "In Progress", and "Done" columns.
- **Task Management**: Easily add new tasks with titles and descriptions using a modern modal interface.
- **Persistent Data**: Your tasks are saved automatically to `localStorage`, so they stay there even if you refresh or close the browser.
- **Live Task Counter**: Each column displays a real-time count of tasks.
- **Visual Feedback**: 
  - Interactive glow animations when dragging tasks over columns.
  - Celebration confetti effect when completing a task (moving it to "Done").
- **Premium Dark Mode**: A modern, dark-themed UI with glassmorphism effects and consistent spacing.

## 🚀 How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. Start managing your tasks!

## 🛠️ Technical Details

### Architecture
- **HTML5**: Uses semantic HTML for structure and accessibility.
- **CSS3**: Utilizes CSS Variables (Custom Properties) for a centralized design system, Flexbox for responsive layouts, and Keyframe Animations for interactive effects.
- **Vanilla JavaScript**: Handles all logic without any external frameworks (like React or Vue), making it lightweight and fast.

### Core Logic
- **Drag & Drop API**: Implemented using native browser events (`dragstart`, `dragover`, `drop`, etc.) to provide a smooth user experience.
- **State Management**: A global `tasksData` object tracks the state of all tasks across columns, which is then synced with `localStorage`.
- **Dynamic DOM**: Tasks are created and injected into the DOM dynamically, with individual event listeners attached for deletion and dragging.
- **External Libraries**: Uses `canvas-confetti` via CDN for the "Done" celebration effect.

## 📝 How I Coded This

1. **The Foundation (HTML/CSS)**: I started by defining a solid design system in `style.css` using variables for colors and padding. The layout uses a `main` flex container with a `nav` bar and a `board` section containing three columns.
2. **Interactive UI (Modal)**: Created a hidden modal that toggles the `active` class to show/hide. Used `backdrop-filter: blur()` for a premium glass effect.
3. **The Logic (JavaScript)**:
   - **Initialization**: On load, the script checks `localStorage` for existing data and rebuilds the board.
   - **Adding Tasks**: The "Add Task" button gathers input, creates a new `task` element, attaches necessary listeners, and appends it to the "To Do" column.
   - **Drag & Drop**: I implemented `addDragEventsOnColumn` to handle the interaction logic for each column, ensuring the state (and `localStorage`) updates every time a task is moved.
   - **Refinement**: Added visual cues like the `hover-over` glow and the confetti trigger to make the app feel alive and rewarding to use.

## 📸 Preview

*Managed tasks stay organized and beautiful.*

---
Crafted by Paul with ❤️ using Vanilla JavaScript.


