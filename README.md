# TaskFlow – Interactive To-Do List Web Application

> **InternCircle Web Development Internship Project**  
> **Developer:** Kowsalya B  
> **Role:** Computer Science Engineering Student | Aspiring Software Developer  

---

## 📌 Project Overview

**TaskFlow** is an interactive, responsive, and modern productivity dashboard designed to help users organize, track, and complete daily tasks effectively. Built from scratch using **HTML5, CSS3, and Vanilla JavaScript**, the application delivers a seamless user experience powered by **LocalStorage data persistence**, **dynamic DOM manipulation**, and **real-time statistics tracking**.

The UI is designed around an elegant, professional **lavender, crisp white, and deep navy** color palette with smooth CSS transitions, accessible controls, and responsive layouts across mobile, tablet, and desktop devices.

---

## 🌟 Key Features

### 1. Task Creation & Entry
- **Input Field & Add Button:** Add tasks with a clean text input and intuitive `+ Add Task` button.
- **Enter Key Support:** Seamless keyboard workflow allowing users to hit `[Enter]` to submit tasks instantly (`addEventListener('keydown')`).
- **Priority & Category Tags:** Assign custom priorities (*High*, *Medium*, *Low*) and categories (*Work*, *Internship*, *Study*, *Personal*) with dynamic color-coded badges.

### 2. Dynamic DOM Manipulation
- Dynamically generates semantic list items (`<li>`) using pure JavaScript without third-party frameworks.
- Includes timestamping (*e.g., Today, 10:15 AM*) on task creation.

### 3. Task State Management
- **Toggle Active / Completed:** Mark tasks as done or active using an animated custom checkbox. Completed tasks feature a subtle strikethrough and visual resting state.
- **Delete Individual Tasks:** Remove tasks with a smooth slide-out exit animation.

### 4. Smart Filtering
- Filter tasks seamlessly by **All**, **Active**, and **Completed** states.
- Live item counts inside filter tab badges.

### 5. Live Dashboard Statistics & Progress Tracker
- **Total Tasks Counter:** Live total task count.
- **Pending Tasks Counter:** Real-time count of active items requiring attention.
- **Completed Tasks Counter:** Real-time count of successfully finished items.
- **Progress Bar & Completion Rate:** Dynamically calculates completion percentage ($0\% - 100\%$) and animates the progress bar.

### 6. Batch Actions
- **Clear Completed Tasks:** One-click option to purge all completed items. The button automatically disables when no completed tasks exist.

### 7. LocalStorage Persistence
- Saves task data directly in the browser using `JSON.stringify()`.
- Automatically restores all tasks, states, and priorities on page reload using `JSON.parse()`.

### 8. Validation & User Feedback
- **Input Validation:** Prevents submission of empty or whitespace-only inputs, displaying an animated validation alert.
- **Toast Notifications:** Displays non-intrusive floating feedback alerts (*Task added*, *Task completed*, *Task deleted*, *Completed cleared*).

### 9. Context-Aware Empty State
- Displays a vector illustration and friendly guidance message when no tasks match the selected filter.

---

## 🎨 Design System & Color Palette

| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| **Primary Lavender** | `#7c3aed` / `#8b5cf6` | Primary buttons, active tabs, accents, gradients |
| **Soft Lavender** | `#ede9fe` / `#f5f3ff` | Card highlights, badge backgrounds, progress track |
| **Deep Navy** | `#0f172a` / `#080d1a` | Dark text headings, toast notifications, icons |
| **Crisp White** | `#ffffff` | Main dashboard card background, inputs, contrast |
| **Slate Neutrals** | `#f8fafc` / `#e2e8f0` | Body background, input borders, dividers |
| **Status Accents** | Green (`#10b981`), Amber (`#f59e0b`), Red (`#ef4444`) | Priority indicators, completion badges |

---

## 🛠️ Technology Stack

- **HTML5:** Semantic architecture (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`, `<form>`).
- **CSS3:** Modern CSS Grid for metric cards, Flexbox for flexible toolbars, custom keyframes animations, CSS custom properties (variables), and media queries.
- **Vanilla JavaScript (ES6+):** Object-oriented state management, Event Listeners, DOM API manipulation, and Web Storage API (`localStorage`).

---

## 📂 Project Structure

```text
├── index.html        # Semantic HTML5 markup, dashboard layout, and templates
├── style.css         # Custom CSS styling, variables, animations & responsive rules
├── script.js         # Core application logic, DOM rendering & LocalStorage handling
└── README.md         # Project documentation, feature overview & submission guide
```

---

## 🚀 How to Run the Application Locally

### Method 1: Python Built-in Server (Recommended)
1. Open PowerShell or Terminal in the project directory:
   ```powershell
   cd c:\Users\Asus\OneDrive\Desktop\Waynex
   ```
2. Start a local HTTP server:
   ```powershell
   python -m http.server 3000
   ```
3. Open your browser and navigate to:
   ```text
   http://localhost:3000/
   ```

### Method 2: Direct File Open
Double-click `index.html` or open it with any web browser (Chrome, Edge, Firefox, Safari):
```powershell
Start-Process "index.html"
```

### Method 3: VS Code Live Server
1. Open the project folder in **Visual Studio Code**.
2. Right-click `index.html` and click **"Open with Live Server"**.

---

## 🧪 Testing & Verification Checklist

- [x] **Add Task:** Type text in the input field and click **Add Task**.
- [x] **Enter Key:** Type text and hit `[Enter]`. Task is immediately appended.
- [x] **Input Validation:** Attempt adding an empty task. Validation alert and error toast appear.
- [x] **Mark Completed:** Click any task's checkbox. Checkmark animates, text strikes through, and stats update.
- [x] **Delete Task:** Click the trash icon. Task slides out smoothly and metrics update.
- [x] **Filter Switching:** Click **All**, **Active**, and **Completed** tabs. Correct subsets are displayed.
- [x] **Clear Completed:** Click **Clear Completed**. All finished tasks are removed in one click.
- [x] **LocalStorage Persistence:** Refresh the browser (`F5`). All tasks, completion statuses, and priorities remain intact.
- [x] **Responsive Layout:** Tested on desktop, tablet, and mobile viewport sizes.

---

## 📄 License & Attribution

Developed by **Kowsalya B** as part of the **InternCircle Web Development Internship**.
Released under the MIT License.
